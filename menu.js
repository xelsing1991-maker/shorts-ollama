const $=id=>document.getElementById(id)
const tell=(text,error=false)=>{$('note').textContent=text;$('note').className=error?'error':''}
const msg=action=>chrome.runtime.sendMessage({action})
let saved={},seq=0,base,ollama
async function load(){
 const n=++seq,source=$('source').value
 $('url').hidden=source!=='custom'
 $('start').disabled=true
 $('model').replaceChildren()
 tell('Ищу модели…')
 try{
  ollama=source==='11434'
  const u=new URL(source==='custom'?$('url').value:'http://127.0.0.1:'+source+(ollama?'/api':'/v1'))
  if(u.protocol!=='http:'||!['localhost','127.0.0.1'].includes(u.hostname)||u.username||u.password||u.search||u.hash)throw Error('Введите локальный HTTP-адрес с портом и /v1')
  base=u.href.replace(/\/+$/,'')
  const get=async path=>{
   const r=await fetch(base+path,{signal:AbortSignal.timeout(4000),redirect:'error'})
   if(!r.ok)throw Error('HTTP '+r.status)
   return r.json()
  }
  const list=await get(ollama?'/tags':'/models')
  if(n!==seq)return
  const names=ollama?list.models.filter(m=>!m.remote_model&&!m.remote_host&&!m.name.endsWith(':cloud')).map(m=>m.name):list.data.map(m=>m.id)
  if(!names.length)throw Error('Нет доступных моделей')
  for(const name of names)$('model').add(new Option(name,name))
  const preferred=(saved.base===base||ollama&&saved.ollama)?saved.model:'qwen3.5:9b'
  if(names.includes(preferred))$('model').value=preferred
  $('start').disabled=false
  tell('Моделей: '+names.length+' · Публикация от текущего канала YouTube')
 }catch(e){if(n===seq)tell('Проверьте локальный сервер и нажмите ↻. '+e.message,true)}
}
$('source').onchange=$('refresh').onclick=load
$('url').oninput=()=>{seq++;$('start').disabled=true;tell('Нажмите ↻ для загрузки моделей')}
$('forever').onchange=()=>{$('count').disabled=$('forever').checked}
$('stop').onclick=async()=>{await msg('stop');window.close()}
$('settings').onsubmit=async e=>{
 e.preventDefault()
 if($('start').disabled)return
 $('start').disabled=true
 try{
  const [tab]=await chrome.tabs.query({active:true,currentWindow:true})
  if(!tab.url?.startsWith('https://www.youtube.com/shorts/'))throw Error('Сначала откройте ролик YouTube Shorts')
  const opts={base,ollama}
  for(const id of ['source','url','model','count','forever','tone','vision','delay']){
   const el=$(id);opts[id]=el.type==='checkbox'?el.checked:el.value
  }
  if(!opts.forever&&!Number.isSafeInteger(+opts.count))throw Error('Проверьте количество')
  if(ollama){
   const res=await fetch(base+'/show',{method:'POST',redirect:'error',body:JSON.stringify({model:opts.model}),signal:AbortSignal.timeout(5000)})
   if(!res.ok)throw Error('Не удалось проверить модель')
   const info=await res.json()
   if(info.remote_model||info.remote_host)throw Error('Выберите локальную модель')
   if(info.capabilities&&!info.capabilities.includes('completion'))throw Error('Модель не генерирует текст')
   if(opts.vision&&info.capabilities&&!info.capabilities.includes('vision'))throw Error('Модель без зрения. Отключите кадр или выберите другую модель.')
  }
  await chrome.storage.local.set({settings:opts})
  const result=await chrome.runtime.sendMessage({action:'start',id:tab.id,opts})
  if(result.error)throw Error(result.error)
  window.close()
 }catch(err){tell(err.message,true);$('start').disabled=false}
}
async function init(){
 const state=await msg('state')
 if(state.running){
  for(const el of $('settings').elements)el.disabled=el.id!=='stop'
  $('stop').hidden=false;$('start').hidden=true
  tell(state.model+' · Опубликовано '+state.count)
  return
 }
 saved=(await chrome.storage.local.get('settings')).settings||{}
 for(const [id,value] of Object.entries(saved)){
  const el=$(id);if(el)el[el.type==='checkbox'?'checked':'value']=value
 }
 $('forever').onchange()
 await load()
}
init().catch(e=>tell(e.message,true))
