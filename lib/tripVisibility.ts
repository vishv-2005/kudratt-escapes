import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { createHash, randomUUID } from 'node:crypto'
import path from 'node:path'
import { tripDirectory } from './agencyTrips'

const directory = path.join(tripDirectory, 'visibility')
const filename = (slug: string) => path.join(directory, createHash('sha256').update(slug).digest('hex')+'.json')
export function indiaMonth(date = new Date()) {
  return Number(new Intl.DateTimeFormat('en', {timeZone:'Asia/Kolkata',month:'numeric'}).format(date))
}
export async function readMonths(slug: string): Promise<number[]> {
  try { return JSON.parse(await readFile(filename(slug),'utf8')) }
  catch(error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return Array.from({length:12},(_,i)=>i+1)
    throw error
  }
}
export async function saveMonths(slug:string, months:number[]) {
  await mkdir(directory,{recursive:true})
  const target=filename(slug)
  const temp=target+'.'+randomUUID()
  await writeFile(temp,JSON.stringify(months))
  await rename(temp,target)
}
