import {pages,tipos,invalid} from '../src/data/solicitudes.mjs'
const origin='https://arquenex-systems.vercel.app'
const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Cache-Control':'no-store'}
const reply=(obj,status=200)=>Response.json(obj,{status,headers})
async function hash(s){
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))
 return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')
}
export default {
 async fetch(req,env){
  const path=new URL(req.url).pathname
  if(req.method==='OPTIONS')return new Response(null,{headers})
  if(req.method!=='POST')return reply({},405)
  if(!req.headers.get('Content-Type')?.startsWith('application/json'))return reply({},415)
  if(!Number(req.headers.get('Content-Length'))||Number(req.headers.get('Content-Length'))>30000)return reply({},413)
  const now=Math.floor(Date.now()/1000)
  const sql=(query,...args)=>env.DB.prepare(query).bind(...args)
  try{
   if(path==='/recoger'){
    if(!env.READER_HASH||await hash(req.headers.get('Authorization')||'')!==env.READER_HASH)return reply({},403)
    const {ids=[]}=await req.json()
    if(!Array.isArray(ids)||ids.length>15)return reply({},400)
    if(ids.length)await env.DB.batch(ids.map(id=>sql("UPDATE solicitudes_web SET contenido='' WHERE id=?",id)))
    await sql('DELETE FROM solicitudes_web WHERE fecha<?',now-2592000).run()
    const {results}=await sql("SELECT id,fecha,contenido FROM solicitudes_web WHERE contenido<>'' AND fecha>=? ORDER BY fecha LIMIT 15",now-2592000).all()
    return reply({results})
   }
   if(path!=='/solicitar'||req.headers.get('Origin')!==origin)return reply({},403)
   const {tipo,datos,consentimiento,website}=await req.json()
   if(website||!Object.hasOwn(tipos,tipo)||!datos||consentimiento!==true)return reply({},400)
   const answers={}
   for(const f of pages(tipo,datos).flatMap(p=>p.fields)){
    const value=datos[f.id]
    if(invalid(f,value))return reply({field:f.id},400)
    if(value)answers[f.label]=Array.isArray(value)?value.join(', '):value.trim()
   }
   const contenido=JSON.stringify({tipo:tipos[tipo],telefono:datos.telefono.replace(/\D/g,''),nombre:datos.nombre.trim(),answers,consentimiento:true})
   const fingerprint=await hash(contenido)
   const ip=await hash(Math.floor(now/86400)+':'+req.headers.get('CF-Connecting-IP'))
   const id='SOL-'+(await hash(fingerprint+':'+Math.floor(now/86400))).slice(0,16).toUpperCase()
   const existing=await sql('SELECT id FROM solicitudes_web WHERE huella=? AND fecha>? LIMIT 1',fingerprint,now-86400).first()
   if(existing)return reply({id:existing.id})
   const saved=await sql('INSERT OR IGNORE INTO solicitudes_web SELECT ?,?,?,?,? WHERE (SELECT count(*) FROM solicitudes_web WHERE origen=? AND fecha>?)<12',id,now,contenido,fingerprint,ip,ip,now-3600).run()
   if(!saved.meta.changes)return reply({},429)
   return reply({id},201)
  }catch{return reply({},400)}
 }
}
