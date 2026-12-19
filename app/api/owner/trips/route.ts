import { allAgencyTours } from '@/lib/publishedTours'
import { readMonths } from '@/lib/tripVisibility'
import { requireOwner } from '@/lib/ownerAccess'
import { randomUUID } from 'node:crypto'
import { mkdir, writeFile, rename, rm } from 'node:fs/promises'
import path from 'node:path'
import { z } from 'zod'
import { tripDirectory } from '@/lib/agencyTrips'
import type { TourPackage } from '@/lib/tourData'

const fail = (error: string, status: number) => Response.json({error}, {status})
const details = z.object({
  name:z.string().trim().min(2).max(140), destination:z.string().trim().min(2).max(100),
  type:z.enum(['adventure','pilgrimage','leisure','cultural']), description:z.string().trim().min(5).max(10000),
  duration:z.string().trim().max(100), price:z.union([z.literal(''),z.coerce.number().positive().finite()]),
  itinerary:z.string().max(20000), inclusions:z.string().max(5000), exclusions:z.string().max(5000),
})
const lines = (text:string) => text.split(/\r?\n/).map(s=>s.trim()).filter(Boolean)
function fileType(bytes:Buffer) {
  if(bytes.subarray(0,3).equals(Buffer.from([255,216,255]))) return 'jpg'
  if(bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return 'png'
  if(bytes.toString('ascii',0,4)==='RIFF' && bytes.toString('ascii',8,12)==='WEBP') return 'webp'
}

export async function GET(request:Request) {
  const denied = requireOwner(request)
  if (denied) return denied
  const tours = await allAgencyTours()
  return Response.json(await Promise.all(tours.map(async tour => ({...tour, months:await readMonths(tour.slug)}))),{headers:{'Cache-Control':'no-store'}})
}

export function POST(request:Request) { return saveTrip(request,false) }
export function PUT(request:Request) { return saveTrip(request,true) }

async function saveTrip(request:Request, editing:boolean) {
  const denied = requireOwner(request)
  if (denied) return denied
  const limit = 24 * 1024 * 1024
  const length = Number(request.headers.get('content-length'))
  if(!Number.isSafeInteger(length) || length<=0 || length>limit) return fail('Choose files totaling less than 24 MB.',413)
  let form:FormData
  try { form=await request.formData() } catch { return fail('Could not read the upload.',400) }
  const result=details.safeParse(Object.fromEntries(form))
  if(!result.success) return fail('Check the trip details and enter a positive price or leave it blank.',400)
  const previous = editing ? (await allAgencyTours()).find(t => t.slug === form.get('slug')) : undefined
  if (editing && !previous) return fail('This trip could not be found.',404)
  const dayFields = form.get('days')
  let days = previous?.itinerary
  if (typeof dayFields === 'string') {
    try {
      days = z.array(z.object({ day:z.number().int().positive(), title:z.string().min(1).max(2000), description:z.string().max(5000) })).max(180).parse(JSON.parse(dayFields))
    } catch {return fail('Check the day-by-day itinerary.',400)}
  }
  const other = z.object({
    summary:z.string().max(1200),seats:z.union([z.literal(''),z.coerce.number().int().nonnegative()]),
    departure:z.union([z.literal(''),z.iso.date()])
  }).safeParse({summary:form.get('summary') ?? previous?.shortDescription ?? '',
    seats:form.get('seats') ?? previous?.seatsAvailable ?? '',departure:form.get('departure') ?? previous?.departureDate ?? ''})
  if (!other.success) return fail('Check the summary, seat count or departure date.',400)
  const photos=form.getAll('photos').filter((file):file is File => file instanceof File && !!file.name)
  if(photos.length>8) return fail('Choose up to eight photos.',400)
  const assets: {name:string;content:Buffer}[]=[]
  for(const photo of photos){
    const content=Buffer.from(await photo.arrayBuffer())
    const ext=fileType(content)
    if(!ext || content.length>5*1024*1024) return fail('Each photo must be a JPEG, PNG or WebP up to 5 MB.',400)
    assets.push({name:'photo-'+assets.length+'.'+ext,content})
  }
  const id=randomUUID()
  const urls=assets.map(a=>'/media/'+id+'/'+a.name)
  const pdf=form.get('pdf')
  let itineraryUrl=previous?.itineraryUrl
  if(pdf instanceof File && pdf.name){
    const content=Buffer.from(await pdf.arrayBuffer())
    if(content.toString('ascii',0,5)!=='%PDF-' || content.length>5*1024*1024) return fail('Choose an itinerary PDF up to 5 MB.',400)
    assets.push({name:'itinerary.pdf',content})
    itineraryUrl='/media/'+id+'/itinerary.pdf'
  }
  const v=result.data
  const slug=previous?.slug ?? ((v.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'') || 'trip')+'-'+id)
  const trip:TourPackage={...previous,slug,name:v.name,destination:v.destination,type:v.type,duration:v.duration,price:v.price || null,
    heroImage:urls[0] || previous?.heroImage || '',gallery:urls.length?urls:previous?.gallery || [],shortDescription:other.data.summary || v.description.slice(0,220),fullDescription:v.description,
    itinerary:days ?? lines(v.itinerary).map((title,i)=>({day:i+1,title,description:''})),itineraryUrl,
    inclusions:lines(v.inclusions),exclusions:lines(v.exclusions),seatsAvailable:other.data.seats === '' ? null : other.data.seats,departureDate:other.data.departure || null,
    isFeatured:form.has('featured'),isPilgrimage:previous?.type===v.type ? previous.isPilgrimage : v.type==='pilgrimage'}
  const stage=path.join(tripDirectory,'.pending-'+id)
  try{
    await mkdir(stage,{recursive:true,mode:0o700})
    for(const asset of assets) await writeFile(path.join(stage,asset.name),asset.content)
    await writeFile(path.join(stage,'trip.json'),JSON.stringify({...trip,createdAt:new Date().toISOString()}))
    await rename(stage,path.join(tripDirectory,id))
    return Response.json({slug},{status:editing ? 200 : 201})
  }catch{
    await rm(stage,{recursive:true,force:true}).catch(()=>{})
    return fail('Could not save this trip. Check server storage and retry.',503)
  }
}
