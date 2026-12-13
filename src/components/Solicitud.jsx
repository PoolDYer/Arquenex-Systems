import React, {useState,useEffect,useRef} from 'react'
import {Globe, Smartphone, Receipt, Bot, Boxes, Workflow, ArrowRight, ArrowLeft, Check, CheckCircle2, Pencil} from 'lucide-react'
import ArquenexLogo from './ArquenexLogo'
import {tipos, pages, invalid, exclusive} from '../data/solicitudes.mjs'
import './Solicitud.css'

const icons=[Globe,Smartphone,Receipt,Bot,Boxes,Workflow]
const hints=['Sitios, tiendas y plataformas','Aplicaciones para celulares y tablets','Comprobantes y puntos de venta','Agentes, atención y documentos','Ventas, inventario y procesos','Tareas repetitivas y flujos de datos']
const category=new URLSearchParams(location.search).get('tipo')
const initial=Object.hasOwn(tipos,category)?category:''
const key='arq:solicitud:2:'+initial
function restore(){
  try{
    const current=JSON.parse(sessionStorage.getItem(key))
    if(current && Object.hasOwn(tipos,current.tipo) && current.datos && Date.now()-current.time<86400000)return current
  }catch{}
  return {tipo:initial,datos:{},step:initial?1:0}
}
export default function Solicitud(){
  const [draft,set]=useState(restore)
  const {tipo,datos,step}=draft
  const sections=tipo?pages(tipo,datos):[]
  const review=step===6
  const [error,fail]=useState('')
  const [consent,accept]=useState(false)
  const [busy,wait]=useState(false)
  const [id,done]=useState('')
  const trap=useRef(null)
  const title=useRef(null)
  useEffect(()=>{
    try{if(!id)sessionStorage.setItem(key,JSON.stringify({...draft,time:Date.now()}))}catch{}
  },[draft,id])
  useEffect(()=>{title.current?.focus({preventScroll:true});window.scrollTo(0,0)},[step,id])
  function go(next){
    fail(''); accept(false)
    set({...draft,step:next})
  }
  function change(f,value){
    const values=datos[f.id]||[]
    let answer=value
    if(f.many)answer=values.includes(value)?values.filter(v=>v!==value):exclusive.includes(value)?[value]:[...values.filter(v=>!exclusive.includes(v)),value]
    const updated={...datos,[f.id]:answer}
    if(f.id==='rubro' && tipo==='gestion' && value!==datos.rubro)delete updated.modulos
    const visible=pages(tipo,updated).flatMap(p=>p.fields.map(x=>x.id))
    for(const k in updated)if(!visible.includes(k))delete updated[k]
    fail('');accept(false);set({...draft,datos:updated})
  }
  async function submit(event){
    event.preventDefault()
    if(busy||!step)return
    for(let i=0;i<Math.min(step,5);i++){
      const field=sections[i].fields.find(f=>invalid(f,datos[f.id]))
      if(field){
        go(i+1)
        fail(field.id)
        requestAnimationFrame(()=>document.getElementById('q-'+field.id)?.scrollIntoView({block:'center'}))
        return
      }
    }
    if(!review)return go(step+1)
    if(!consent)return fail('consent')
    wait(true)
    const controller=new AbortController()
    const timer=setTimeout(()=>controller.abort(),18000)
    try{
      const response=await fetch('https://arquenex-solicitudes.jean-palomino-27.workers.dev/solicitar',{
        method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,
        body:JSON.stringify({tipo,datos,consentimiento:consent,website:trap.current.value})
      })
      const result=await response.json()
      if(!response.ok||!result.id)return fail(response.status===429?'limit':'network')
      done(result.id)
      try{sessionStorage.removeItem(key)}catch{}
    }catch{fail('network')}finally{clearTimeout(timer);wait(false)}
  }
  return <div className="sol">
    <header><a href="/" aria-label="Arquenex Systems"><ArquenexLogo/></a><a href="/">Volver al inicio</a></header>
    <main>
    {id?<section className="success"><CheckCircle2 size={52}/><h1>Solicitud recibida</h1><p>Guarda este código para consultar tu proyecto de {tipos[tipo]}.</p><strong>{id}</strong><p>Si llegaste desde el asistente de WhatsApp, envía el código en ese chat. Mantenlo en privado. Permite consultar la solicitud y descargar el PDF con tus datos durante 30 días.</p><a href="/cotizar">Crear otra solicitud →</a></section>:
    <form onSubmit={submit} noValidate>
      <div className="eyebrow">{step?tipos[tipo]:'Cotización personalizada'} {step>0&&<span>Paso {step} de 6</span>}</div>
      {step>0&&<div className="meter">{[1,2,3,4,5,6].map(n=><i key={n} className={n<=step?'lit':''}/>)}</div>}
      <h1 ref={title} tabIndex={-1}>{!step?'¿Qué necesitas desarrollar?':review?'Revisa tu solicitud':sections[step-1].title}</h1>
      {!step?<><p>Elige el área que mejor describe tu idea. Podrás agregar detalles antes de enviarla.</p>
        <div className="areas">{Object.entries(tipos).map(([k,name],i)=>{
          const Icon=icons[i]
          return <button type="button" key={k} onClick={()=>{fail('');set({tipo:k,datos:tipo===k?datos:{},step:1})}}>
            <Icon size={28}/><ArrowRight className="float-right" size={18}/><b>{name}</b><span>{hints[i]}</span></button>
        })}</div></>:<>
        {!review?<><p>{step===1?'Describe tu proyecto sin incluir contraseñas ni datos privados de otras personas.':'Completa los campos o marca «Por definir» cuando corresponda.'}</p>
        {sections[step-1].fields.map(f=>{
          const val=datos[f.id]
          return <fieldset key={f.id} id={'q-'+f.id}>
          <legend>{f.label} <small>{!f.required?'Opcional':f.many?'Selección múltiple':''}</small></legend>
          {f.options?<div className="choices">{f.options.map(v=>{
            const selected=f.many?val?.includes(v):val===v
            return <button type="button" key={v} aria-pressed={!!selected} onClick={()=>change(f,v)}>{selected&&<Check size={16}/>}{v}</button>
          })}</div>:React.createElement(f.type==='textarea'?'textarea':'input',{
            type:f.type==='textarea'?undefined:f.type,'aria-label':f.label,placeholder:f.type==='tel'?'+51 999 999 999':f.type==='url'?'https://…':'',
            maxLength:f.type==='textarea'?1200:150, value:val??'',onChange:e=>change(f,e.target.value)
          })}
          {error===f.id&&<p role="alert">Completa este campo con un valor válido.</p>}
          </fieldset>
        })}</>:<>
        <p>Confirma los datos que usaremos para preparar tu cotización.</p>
        {sections.map((p,i)=><section className="review" key={p.title}>
          <button type="button" disabled={busy} onClick={()=>go(i+1)}><Pencil size={15}/> Editar</button>
          <h2>{p.title}</h2>{p.fields.filter(f=>datos[f.id]?.length).map(f=><div key={f.id}><small>{f.label}</small><div>{f.many?datos[f.id].join(', '):datos[f.id]}</div></div>)}
        </section>)}
        <p className="mb-5">Guarda tu código en privado. Quien lo tenga podrá consultar la solicitud y descargar la proforma con tus datos de contacto y respuestas desde el asistente durante 30 días.</p>
        <label><input type="checkbox" checked={consent} disabled={busy} onChange={e=>{accept(e.target.checked);fail('')}}/>
        <span>Acepto la <a href="/privacidad-whatsapp" target="_blank" rel="noreferrer">política de privacidad</a> y autorizo el uso de estos datos para preparar mi cotización y contactarme por WhatsApp.</span></label>
        <input type="text" hidden ref={trap} autoComplete="off" tabIndex={-1}/>
        {error&&<p role="alert">{error==='limit'?'Se alcanzó el límite de solicitudes. Inténtalo más tarde.':error==='consent'?'Confirma tu autorización para enviar.':'No pudimos confirmar el envío. Conservamos tus respuestas. Inténtalo de nuevo.'}</p>}
        </>}
        <footer><button type="button" disabled={busy} onClick={()=>go(step-1)}><ArrowLeft size={16}/> Atrás</button>
        <button className="next" type="submit" disabled={busy}>{busy?'Enviando…':review?'Enviar solicitud':step===5?'Revisar':'Continuar'}<ArrowRight size={18}/></button></footer>
        <button type="button" disabled={busy} className="clear" onClick={()=>{if(confirm('¿Borrar las respuestas de este formulario?')){accept(false);fail('');set({tipo:'',step:0,datos:{}})}}}>Borrar borrador</button>
      </>}
    </form>}
    </main>
  </div>
}

