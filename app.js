const $ = (id) => document.getElementById(id);
const STORAGE_KEY = "zentrax_demo_v1";
let state = loadState();
let activeId = state.activeId;
let contextTarget = null;
let pressTimer = null;

function loadState(){
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {conversations:[], scripts:[], activeId:null}; }
  catch { return {conversations:[], scripts:[], activeId:null}; }
}
function persist(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function id(){ return Date.now().toString(36)+Math.random().toString(36).slice(2,7); }
function toast(message){ const el=$("toast"); el.textContent=message; el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),2300); }
function current(){ return state.conversations.find(c=>c.id===activeId); }
function createConversation(){
  const c={id:id(),title:"Nova conversa",messages:[],updated:Date.now()};
  state.conversations.unshift(c); activeId=c.id; state.activeId=activeId; persist(); renderConversations(); renderMessages(); showView("chat");
}
function renderConversations(){
  const list=$("conversationList"); list.innerHTML="";
  state.conversations.forEach(c=>{
    const el=document.createElement("div"); el.className="conversation-item"+(c.id===activeId?" active":""); el.textContent=c.title; el.dataset.id=c.id; el.title="Clique para abrir · Segure para opções";
    el.addEventListener("click",()=>{activeId=c.id;state.activeId=activeId;persist();renderConversations();renderMessages();showView("chat");});
    el.addEventListener("contextmenu",e=>{e.preventDefault();openContext(c.id,e.clientX,e.clientY);});
    el.addEventListener("touchstart",()=>{pressTimer=setTimeout(()=>openContext(c.id,30,window.innerHeight-160),650);},{passive:true});
    ["touchend","touchmove","touchcancel"].forEach(ev=>el.addEventListener(ev,()=>clearTimeout(pressTimer),{passive:true}));
    list.appendChild(el);
  });
}
function renderMessages(){
  const wrap=$("messages"); wrap.innerHTML="";
  const c=current();
  if(!c || !c.messages.length){
    const welcome=document.createElement("div");welcome.className="welcome";welcome.innerHTML='<div class="welcome-orb">Z</div><h2>O que vamos criar hoje?</h2><p>Descreva sua ideia. O ZENTRAX está preparado para ajudar a planejar seus projetos e códigos.</p><div class="suggestions"><button class="suggestion" data-prompt="Crie uma interface moderna com tema verde neon.">✦ Criar uma interface</button><button class="suggestion" data-prompt="Ajude-me a organizar um projeto de programação.">⌘ Planejar um projeto</button><button class="suggestion" data-prompt="Explique como estruturar um script no Roblox Studio.">▣ Aprender Roblox Studio</button></div>';
    wrap.appendChild(welcome); bindSuggestions(welcome); return;
  }
  c.messages.forEach(m=>{
    const row=document.createElement("div");row.className="message "+m.role;
    const avatar=document.createElement("div");avatar.className="avatar";avatar.textContent=m.role==="user"?"U":"Z";
    const bubble=document.createElement("div");bubble.className="bubble";bubble.textContent=m.text;
    row.append(avatar,bubble);wrap.appendChild(row);
  });
  wrap.scrollTop=wrap.scrollHeight;
}
function bindSuggestions(root=document){root.querySelectorAll("[data-prompt]").forEach(b=>b.addEventListener("click",()=>{$("prompt").value=b.dataset.prompt;$("prompt").focus();}));}
function showView(name){
  document.querySelectorAll(".view").forEach(v=>v.classList.remove("active-view"));
  $(name+"View").classList.add("active-view");
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
  $("sidebar").classList.remove("open");$("contextMenu").classList.remove("show");
}
function openContext(cid,x,y){contextTarget=cid;const menu=$("contextMenu");menu.style.left=Math.min(x,window.innerWidth-205)+"px";menu.style.top=Math.min(y,window.innerHeight-110)+"px";menu.classList.add("show");}
$("newChat").addEventListener("click",createConversation);
$("openSidebar").addEventListener("click",()=>$("sidebar").classList.add("open"));
$("closeSidebar").addEventListener("click",()=>$("sidebar").classList.remove("open"));
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.addEventListener("click",e=>{if(!$("contextMenu").contains(e.target))$("contextMenu").classList.remove("show");});
$("renameConversation").addEventListener("click",()=>{const c=state.conversations.find(x=>x.id===contextTarget);if(!c)return;const name=prompt("Novo nome da conversa:",c.title);if(name&&name.trim()){c.title=name.trim();persist();renderConversations();} $("contextMenu").classList.remove("show");});
$("deleteConversation").addEventListener("click",()=>{if(!confirm("Apagar esta conversa?"))return;state.conversations=state.conversations.filter(c=>c.id!==contextTarget);if(activeId===contextTarget)activeId=state.conversations[0]?.id||null;state.activeId=activeId;persist();renderConversations();renderMessages();$("contextMenu").classList.remove("show");toast("Conversa apagada.");});
$("chatForm").addEventListener("submit",e=>{
  e.preventDefault();const text=$("prompt").value.trim();if(!text)return;
  if(!current())createConversation();const c=current();c.messages.push({role:"user",text});if(c.title==="Nova conversa")c.title=text.slice(0, 32);c.updated=Date.now();$("prompt").value="";
  // This is an honest demo response until a secure AI backend is connected.
  c.messages.push({role:"assistant",text:"Recebi sua ideia! Esta é a interface demonstrativa do ZENTRAX. Para gerar respostas reais e códigos personalizados, falta conectar o motor de IA por um servidor seguro. Seu pedido e esta conversa ficam salvos neste navegador."});
  persist();renderConversations();renderMessages();
});
function renderScripts(){
  const grid=$("scriptGrid");grid.innerHTML="";
  const q=$("scriptSearch").value.toLowerCase();
  const scripts=state.scripts.filter(s=>s.title.toLowerCase().includes(q));
  $("libraryEmpty").style.display=scripts.length?"none":"block";
  scripts.forEach(s=>{const card=document.createElement("article");card.className="script-card";const h=document.createElement("h3");h.textContent=s.title;const p=document.createElement("p");p.textContent=(s.visibility==="public"?"Público":"Privado")+" · Salvo neste navegador";const pre=document.createElement("pre");pre.textContent=s.code;const copy=document.createElement("button");copy.textContent="Copiar código";copy.onclick=()=>navigator.clipboard?.writeText(s.code).then(()=>toast("Código copiado."));card.append(h,p,pre,copy);grid.appendChild(card);});
}
$("scriptSearch").addEventListener("input",renderScripts);
$("addExampleScript").addEventListener("click",()=>{state.scripts.unshift({id:id(),title:"Meu primeiro exemplo",visibility:"private",code:"-- Exemplo de projeto ZENTRAX\\nprint('Olá, ZENTRAX!')"});persist();renderScripts();toast("Exemplo adicionado à biblioteca.");});
function updatePreview(){
  $("demoTitle").textContent=$("titleInput").value;$("demoButton").textContent=$("buttonInput").value;
  $("demoButton").style.background=$("accentInput").value;$("demoButton").style.color=contrast($("accentInput").value);
  $("demoWindow").style.background=$("backgroundInput").value;$("demoWindow").style.borderColor=$("accentInput").value;
  $("demoWindow").style.borderRadius=$("radiusInput").value+"px";
}
function contrast(hex){const c=hex.replace("#","");const r=parseInt(c.slice(0,2),16),g=parseInt(c.slice(2,4),16),b=parseInt(c.slice(4,6),16);return (r*299+g*587+b*114)/1000>145?"#071007":"#ffffff";}
["titleInput","buttonInput","accentInput","backgroundInput","radiusInput"].forEach(k=>$(k).addEventListener("input",updatePreview));
$("saveDesign").addEventListener("click",()=>{localStorage.setItem("zentrax_visual_draft",JSON.stringify({title:$("titleInput").value,button:$("buttonInput").value,accent:$("accentInput").value,background:$("backgroundInput").value,radius:$("radiusInput").value}));toast("Visual salvo neste navegador.");});
function init(){if(!state.conversations.length)createConversation();else{activeId=state.activeId||state.conversations[0].id;renderConversations();renderMessages();}renderScripts();bindSuggestions();updatePreview();}
init();
