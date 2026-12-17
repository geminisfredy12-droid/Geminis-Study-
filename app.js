const titles={home:"Bonjour ! 👋",courses:"Mes cours",summary:"Résumés IA",quiz:"Quiz & examens",cards:"Flashcards",assistant:"Assistant IA"};
const views=[...document.querySelectorAll(".view")];
function showView(name){views.forEach(v=>v.classList.toggle("active-view",v.id==="view-"+name));document.getElementById("pageTitle").textContent=titles[name]||titles.home;document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===name));document.getElementById("sidebar").classList.remove("open");window.scrollTo(0,0)}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.go)));
document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
const input=document.getElementById("fileInput"), list=document.getElementById("fileList");
let docs=[];try{docs=JSON.parse(localStorage.getItem("geminisDocs")||"[]")}catch(e){}
function renderDocs(){document.getElementById("courseCount").textContent=docs.length;document.getElementById("fileCount").textContent=docs.length+" document(s)";if(!docs.length){list.innerHTML='<div class="empty-state">📚<b>Ta bibliothèque est vide</b><span>Les documents que tu ajoutes apparaîtront ici.</span></div>';return}list.innerHTML=docs.map((d,i)=>`<div class="file-row"><span>📄 &nbsp; <b>${escapeHtml(d.name)}</b><br><small>${escapeHtml(d.size)} • ajouté sur cet appareil</small></span><button data-remove="${i}" aria-label="Supprimer">✕</button></div>`).join("");list.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{docs.splice(+b.dataset.remove,1);saveDocs()}))}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function saveDocs(){localStorage.setItem("geminisDocs",JSON.stringify(docs));renderDocs()}
input.addEventListener("change",()=>{[...input.files].forEach(f=>docs.push({name:f.name,size:f.size<1024*1024?Math.max(1,Math.round(f.size/1024))+" Ko":(f.size/1024/1024).toFixed(1)+" Mo"}));saveDocs();input.value=""});
renderDocs();
if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(()=>{});
let deferredPrompt;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;});
