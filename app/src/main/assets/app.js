const KEY='pocket-tasks-v1';
let tasks=JSON.parse(localStorage.getItem(KEY)||'[]'), filter='all', editingId=null;
const $=id=>document.getElementById(id);
const today=new Date(); $('today').textContent=today.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'});
function save(){localStorage.setItem(KEY,JSON.stringify(tasks));render()}
function render(){
 const total=tasks.length,done=tasks.filter(t=>t.done).length,pct=total?Math.round(done/total*100):0;
 $('percent').textContent=pct+'%';$('progressBar').style.width=pct+'%';$('progressText').textContent=`${done} of ${total} completed`;
 $('taskCount').textContent=tasks.filter(t=>filter==='all'||(filter==='open'&&!t.done)||(filter==='done'&&t.done)).length;
 $('listTitle').textContent=filter==='all'?'Your tasks':filter==='open'?'To do':'Completed';
 let shown=tasks.filter(t=>filter==='all'||(filter==='open'&&!t.done)||(filter==='done'&&t.done));
 const sort=$('sortSelect').value;
 shown.sort((a,b)=>sort==='priority'?({high:0,medium:1,low:2}[a.priority]-{high:0,medium:1,low:2}[b.priority]):sort==='due'?((a.due||'9999').localeCompare(b.due||'9999')):b.created-a.created);
 $('taskList').innerHTML='';
 shown.forEach(t=>{
  const el=document.createElement('article');el.className='task'+(t.done?' done':'');
  const check=document.createElement('button');check.className='check';check.setAttribute('aria-label',t.done?'Mark incomplete':'Mark complete');check.textContent=t.done?'✓':'';
  check.onclick=()=>{t.done=!t.done;save()};
  const main=document.createElement('div');main.className='task-main';
  const title=document.createElement('div');title.className='task-title';title.textContent=t.title;
  const meta=document.createElement('div');meta.className='meta';
  const dot=document.createElement('i');dot.className='dot '+t.priority;meta.append(dot,document.createTextNode(t.priority[0].toUpperCase()+t.priority.slice(1)));
  if(t.due){const d=document.createElement('span');d.textContent='· '+new Date(t.due+'T12:00:00').toLocaleDateString(undefined,{month:'short',day:'numeric'});if(!t.done&&t.due<new Date().toISOString().slice(0,10))d.className='due-late';meta.append(d)}
  main.append(title,meta);
  const more=document.createElement('button');more.className='more';more.textContent='···';more.setAttribute('aria-label','Edit task');more.onclick=()=>openEdit(t.id);
  el.append(check,main,more);$('taskList').append(el);
 });
 $('emptyState').classList.toggle('hidden',shown.length!==0);
}
$('taskForm').addEventListener('submit',e=>{e.preventDefault();const title=$('taskInput').value.trim();if(!title)return;tasks.push({id:crypto.randomUUID(),title,done:false,priority:'medium',due:'',created:Date.now()});$('taskInput').value='';save();$('taskInput').focus()});
document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));render()});
$('sortSelect').onchange=render;
function openEdit(id){const t=tasks.find(x=>x.id===id);if(!t)return;editingId=id;$('editTitle').value=t.title;$('editPriority').value=t.priority;$('editDue').value=t.due||'';$('editDialog').showModal()}
$('editForm').addEventListener('submit',e=>{if(e.submitter?.id==='saveEdit'){e.preventDefault();const t=tasks.find(x=>x.id===editingId);if(t){t.title=$('editTitle').value.trim();t.priority=$('editPriority').value;t.due=$('editDue').value;save()}$('editDialog').close()}});
$('deleteBtn').onclick=()=>{tasks=tasks.filter(t=>t.id!==editingId);$('editDialog').close();save()};
$('themeBtn').onclick=()=>{document.body.classList.toggle('dark');localStorage.setItem('pocket-dark',document.body.classList.contains('dark'))};
if(localStorage.getItem('pocket-dark')==='true')document.body.classList.add('dark');
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
render();
