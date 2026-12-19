import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { tripDirectory, tripIdPattern } from '@/lib/agencyTrips'

export async function GET(_:Request,{params}:{params:Promise<{trip:string;file:string}>}){
  const {trip,file}=await params
  if(!tripIdPattern.test(trip) || !/^(photo-[0-7]\.(jpg|png|webp)|itinerary\.pdf)$/.test(file)) return new Response(null,{status:404})
  try{
    const bytes=await readFile(path.join(tripDirectory,trip,file))
    const ext=file.split('.').pop()
    return new Response(new Uint8Array(bytes),{headers:{'Content-Type':ext==='pdf'?'application/pdf':ext==='jpg'?'image/jpeg':'image/'+ext,
      'X-Content-Type-Options':'nosniff','Cache-Control':'public, max-age=31536000, immutable',
      ...(ext==='pdf'?{'Content-Disposition':'attachment; filename="itinerary.pdf"'}:{})}})
  }catch{return new Response(null,{status:404})}
}
