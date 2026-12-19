import { requireOwner } from '@/lib/ownerAccess'
import { allAgencyTours } from '@/lib/publishedTours'
import { readMonths, saveMonths } from '@/lib/tripVisibility'
import { z } from 'zod'

export async function GET(request:Request) {
  const denied=requireOwner(request)
  if(denied) return denied
  const trips=await allAgencyTours()
  return Response.json(await Promise.all(trips.map(async ({slug,name})=>({slug,name,months:await readMonths(slug)}))),{headers:{'Cache-Control':'no-store'}})
}

export async function PUT(request:Request) {
  const denied=requireOwner(request)
  if(denied) return denied
  const result=z.object({slug:z.string().min(1),months:z.array(z.number().int().min(1).max(12)).max(12)}).safeParse(await request.json().catch(()=>null))
  if(!result.success) return Response.json({error:'Invalid schedule.'},{status:400})
  const {slug,months}=result.data
  if(!(await allAgencyTours()).some(t=>t.slug===slug)) return Response.json({error:'Unknown trip.'},{status:404})
  await saveMonths(slug,[...new Set(months)].sort((a,b)=>a-b))
  return Response.json({ok:true})
}
