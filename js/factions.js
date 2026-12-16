async function read(path){const response=await fetch(path);if(!response.ok)throw new Error(`Could not load ${path}`);return response.json()}
export async function loadFactions(){const ids=await read('data/factions-index.json');return Promise.all(ids.map(id=>read(`data/factions/${encodeURIComponent(id)}.json`)))}
export function element(tag,text,cls){const el=document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el}
export function artwork(f){const box=element('div',null,'art');const placeholder=()=>{box.replaceChildren(element('span','✧'),element('div','ARTWORK PENDING'))};placeholder();if(f.artwork){const img=new Image();img.alt=f.name;img.onload=()=>box.replaceChildren(img);img.src=f.artwork}return box}
export function rating(f){return element('div',f.primaryRating??'Primary rating pending','rating')}
