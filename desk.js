// Local drafts stay in this browser. Export a backup regularly.
const $=s=>document.querySelector(s), title=$('#draft-title'), body=$('#draft-body'), state=$('#save-state'), list=$('#draft-list');
const key='wtwk-drafts-v2'; let drafts=load(), active=null, timer;
function load(){try{return JSON.parse(localStorage.getItem(key))||[]}catch{return[]}}
function persist(){try{localStorage.setItem(key,JSON.stringify(drafts));state.textContent='Saved in this browser · '+new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}catch{state.textContent='Storage full or unavailable. Export your drafts.'}}
function render(){list.replaceChildren();if(!drafts.length){list.innerHTML='<p class="small-note">No saved drafts yet.</p>';return}drafts.slice().sort((a,b)=>b.updated.localeCompare(a.updated)).forEach(d=>{const b=document.createElement('button');b.type='button';b.className='draft-item'+(d.id===active?' selected':'');b.textContent=(d.title||'Untitled')+' · '+new Date(d.updated).toLocaleDateString();b.onclick=()=>open(d.id);list.append(b)})}
function open(id){active=id;const d=drafts.find(x=>x.id===id);title.value=d?.title||'';body.value=d?.body||'';words();render()}
function save(){if(!active)active=(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2));let d=drafts.find(x=>x.id===active);if(!d){d={id:active,created:new Date().toISOString()};drafts.push(d)}d.title=title.value;d.body=body.value;d.updated=new Date().toISOString();persist();render()}
function words(){const n=(body.value.trim().match(/\S+/g)||[]).length;$('#word-count').textContent=`${n} ${n===1?'word':'words'}`}
$('#new-draft').onclick=()=>{active=null;title.value='';body.value='';words();title.focus();render()};
for(const el of [title,body])el.addEventListener('input',()=>{words();state.textContent='Saving…';clearTimeout(timer);timer=setTimeout(save,300)});
$('#save-draft').onclick=save;
$('#download-draft').onclick=()=>{save();const d=drafts.find(x=>x.id===active);const md=`# ${d.title||'Untitled'}\n\n_Started ${d.created.slice(0,10)} · Updated ${d.updated.slice(0,10)}_\n\n${d.body}\n`;download(md,(d.title||'untitled')+'.md','text/markdown')};
$('#export-all').onclick=()=>download(JSON.stringify(drafts,null,2),'what-the-woods-keep-drafts.json','application/json');
$('#import-all').onchange=async e=>{try{const incoming=JSON.parse(await e.target.files[0].text());if(Array.isArray(incoming)){drafts=[...drafts,...incoming.filter(x=>!drafts.some(d=>d.id===x.id))];persist();render();state.textContent='Drafts imported.'}}catch{state.textContent='That file could not be read as an archive.'}};
$('#delete-draft').onclick=()=>{if(!active)return;drafts=drafts.filter(d=>d.id!==active);active=null;title.value='';body.value='';words();persist();render()};
function download(data,name,type){const u=URL.createObjectURL(new Blob([data],{type}));const a=document.createElement('a');a.href=u;a.download=name.replace(/[^\w.-]+/g,'-');a.click();setTimeout(()=>URL.revokeObjectURL(u),500)}
if(drafts.length)open(drafts[0].id);else{active=null;words();render()}

