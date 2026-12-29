<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Scanned Assets & PBR Textures Library</title>
<style>
:root{color-scheme:dark;--bg:#101210;--panel:#191d19;--line:#303830;--muted:#aab4a7;--accent:#b4d58b;--text:#f1f3ed}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:14px/1.5 Arial,Helvetica,sans-serif}
main{max-width:1440px;margin:auto;padding:24px 20px 34px}
.hero{text-align:center;padding:26px 10px 24px}.eyebrow{font-size:11px;letter-spacing:3px;color:var(--accent);text-transform:uppercase}.hero h1{font-size:clamp(23px,4vw,38px);letter-spacing:1.5px;margin:9px 0 7px}.hero p{margin:0;color:var(--muted);font-size:13px}
.tabs{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:8px 0 16px}.tabs button,.tools select,.search{font:inherit;color:var(--text);background:var(--panel);border:1px solid var(--line);border-radius:7px;padding:11px 15px}.tabs button{cursor:pointer;min-width:170px;font-weight:700;letter-spacing:.5px}.tabs button[aria-selected=true]{background:var(--accent);border-color:var(--accent);color:#182014}
.tools{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:0 auto 13px}.tools select{min-width:210px}.search{width:min(100%,300px)}.count{text-align:center;color:var(--muted);font-size:12px;margin:12px 0}
.gallery{height:clamp(360px,68vh,720px);overflow-y:auto;overscroll-behavior:contain;scrollbar-color:#71875d #202520;scrollbar-width:thin;padding:5px;border:1px solid #252c25;border-radius:10px;background:#141714}
.tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;align-items:start}.tile{display:block;width:100%;padding:0;overflow:hidden;background:#1a1e1a;border:1px solid #303830;border-radius:7px;text-align:left;color:var(--text);cursor:pointer}.tile:hover{border-color:var(--accent);transform:translateY(-1px)}.tile img{display:block;width:100%;height:auto;aspect-ratio:1/1;object-fit:contain;background:#222722}.tile span{display:block;padding:9px 10px;font-size:11px;color:#c5cec0;overflow-wrap:anywhere}.hint{text-align:center;color:#8f998b;font-size:11px;margin:14px 0 0}
dialog{border:1px solid #596454;background:#171b17;color:white;padding:13px;max-width:95vw;max-height:95vh;border-radius:10px}dialog::backdrop{background:#000d}dialog img{display:block;max-width:88vw;max-height:78vh;object-fit:contain;margin:auto}dialog header{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:10px}dialog button{background:#293128;border:1px solid #4b5947;color:white;border-radius:6px;padding:8px 12px;cursor:pointer}
@media(max-width:850px){.tiles{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:560px){main{padding:12px 9px}.tiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.tabs button{min-width:145px;font-size:11px}.gallery{height:68vh}.hero{padding:18px 5px}}
</style>
<script src="data.js"></script>
</head>
<body><main>
<section class="hero"><div class="eyebrow">3D OBJECT LIBRARY</div><h1>SCANNED ASSETS &amp; PBR TEXTURES</h1><p>Explore the collection · Scroll to browse · Click any preview to enlarge</p></section>
<nav class="tabs" aria-label="Library sections"><button type="button" data-section="assets" aria-selected="true">SCANNED 3D ASSETS</button><button type="button" data-section="textures" aria-selected="false">PBR TEXTURES</button></nav>
<div class="tools"><select id="category" aria-label="Filter by category"><option value="">All categories</option></select><input id="search" class="search" type="search" placeholder="Search the library…" aria-label="Search the library"></div>
<div class="count" aria-live="polite"></div><section class="gallery" aria-label="Asset previews" tabindex="0"><div class="tiles"></div></section><p class="hint">Scroll to explore the library · Select an image to view it larger</p>
</main><dialog id="preview"><header><span id="label"></span><button id="close" type="button">Close ×</button></header><img id="large" alt="Enlarged asset preview"></dialog>
<script>
const tabs=[...document.querySelectorAll('.tabs button')], grid=document.querySelector('.tiles'), scroller=document.querySelector('.gallery'), category=document.querySelector('#category'), search=document.querySelector('#search'), count=document.querySelector('.count'), dialog=document.querySelector('#preview');
let active='assets';
function categories(){const values=[...new Set(GALLERY_ITEMS.filter(x=>x.section===active).map(x=>x.category))].sort((a,b)=>a.localeCompare(b));category.replaceChildren(new Option('All categories',''));for(const value of values)category.add(new Option(value,value));}
function render(){for(const b of tabs)b.setAttribute('aria-selected',String(b.dataset.section===active));const term=search.value.trim().toLowerCase();const list=GALLERY_ITEMS.filter(x=>x.section===active&&(!category.value||x.category===category.value)&&(!term||(x.category+' '+x.label+' '+x.src).toLowerCase().includes(term)));count.textContent=`${list.length} previews`;grid.replaceChildren();scroller.scrollTop=0;const frag=document.createDocumentFragment();for(const item of list){const b=document.createElement('button');b.type='button';b.className='tile';const img=document.createElement('img');img.src=item.src;img.alt=item.label;img.loading='lazy';img.decoding='async';const label=document.createElement('span');label.textContent=item.label;b.append(img,label);b.addEventListener('click',()=>{document.querySelector('#label').textContent=item.label;document.querySelector('#large').src=item.src;document.querySelector('#large').alt=item.label;dialog.showModal()});frag.append(b)}if(!list.length){const p=document.createElement('p');p.textContent='No matching previews found.';p.style.padding='18px';frag.append(p)}grid.append(frag)}
tabs.forEach(b=>b.addEventListener('click',()=>{active=b.dataset.section;category.value='';search.value='';categories();render()}));category.addEventListener('change',render);search.addEventListener('input',render);document.querySelector('#close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});categories();render();
</script></body></html>
