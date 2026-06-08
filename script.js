
function drawBars(canvas, data, colorA, colorB){
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0,0,canvas.width,canvas.height);
  const entries = Object.entries(data);
  if(!entries.length){
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--muted");
    ctx.font = "18px Arial";
    ctx.fillText("No data", 20, 40);
    return;
  }
  const max = Math.max(...entries.map(x=>x[1]));
  const gap = 16;
  const barW = (canvas.width - 70) / entries.length - gap;
  entries.forEach(([label,value], index)=>{
    const h = (value / max) * (canvas.height - 85);
    const x = 42 + index * (barW + gap);
    const y = canvas.height - 42 - h;
    const gradient = ctx.createLinearGradient(0,y,0,canvas.height-42);
    gradient.addColorStop(0,colorA);
    gradient.addColorStop(1,colorB);
    ctx.fillStyle = gradient;
    ctx.fillRect(x,y,barW,h);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--muted");
    ctx.font = "12px Arial";
    ctx.fillText(label.slice(0,14), x, canvas.height-17);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--text");
    ctx.fillText(String(value), x + barW/2 - 4, y - 8);
  });
}
function countBy(items,key){
  return items.reduce((acc,item)=>{
    acc[item[key]] = (acc[item[key]] || 0) + 1;
    return acc;
  }, {});
}
function downloadFile(fileName, content, type){
  const blob = new Blob([content], {type});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

const KEY='moderate_sentinel_v2';const SET='moderate_settings_v2';const PROF='moderate_profile_v2';const $=id=>document.getElementById(id);
const txt={en:{title:'ModerateAI Sentinel',subtitle:'AI content moderation, risk scoring and safety review.',dashboard:'Dashboard',review:'Review',queue:'Queue',analytics:'Analytics',settings:'Settings',reviews:'Reviews',approved:'Approved',flagged:'Flagged',avgRisk:'Avg Risk',recent:'Recent Reviews',decisionChart:'Decision Chart',reviewContent:'Review Content',contentPlaceholder:'Paste content...',category:'Category',decision:'Decision',risk:'Risk',notes:'Notes',notesPlaceholder:'Moderator notes...',autoAnalyze:'Auto Analyze',saveReview:'Save Review',categoryChart:'Category Chart',language:'Language',theme:'Theme',profile:'User Profile',name:'Name',role:'Role',saveProfile:'Save Profile',exportJson:'Export JSON',clearData:'Clear Data',categories:['Safe','Spam','Toxicity','Harassment','Misinformation','Adult','Violence'],decisions:['Approve','Flag','Escalate','Remove']},pt:{title:'ModerateAI Sentinel',subtitle:'Moderação de conteúdo com IA, risco e revisão de segurança.',dashboard:'Painel',review:'Revisão',queue:'Fila',analytics:'Análises',settings:'Configurações',reviews:'Revisões',approved:'Aprovados',flagged:'Sinalizados',avgRisk:'Risco Médio',recent:'Revisões Recentes',decisionChart:'Gráfico de Decisões',reviewContent:'Revisar Conteúdo',contentPlaceholder:'Cole o conteúdo...',category:'Categoria',decision:'Decisão',risk:'Risco',notes:'Observações',notesPlaceholder:'Observações do moderador...',autoAnalyze:'Analisar Automaticamente',saveReview:'Salvar Revisão',categoryChart:'Gráfico de Categorias',language:'Idioma',theme:'Tema',profile:'Perfil do Usuário',name:'Nome',role:'Função',saveProfile:'Salvar Perfil',exportJson:'Exportar JSON',clearData:'Limpar Dados',categories:['Seguro','Spam','Toxicidade','Assédio','Desinformação','Adulto','Violência'],decisions:['Aprovar','Sinalizar','Escalar','Remover']}};
function settings(){return JSON.parse(localStorage.getItem(SET)||'{"language":"en","theme":"dark"}')}function saveSettings(s){localStorage.setItem(SET,JSON.stringify(s))}function lang(){return settings().language}function t(k){return txt[lang()][k]||k}function data(){return JSON.parse(localStorage.getItem(KEY)||'[]')}function save(d){localStorage.setItem(KEY,JSON.stringify(d))}function profile(){return JSON.parse(localStorage.getItem(PROF)||'{"name":"Marcos Vinicius","role":"Content Safety Reviewer"}')}function saveProf(p){localStorage.setItem(PROF,JSON.stringify(p))}function id(){return Date.now().toString(36)+Math.random().toString(36).slice(2)}
function apply(){document.documentElement.dataset.theme=settings().theme;document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));document.querySelectorAll('[data-i18n-placeholder]').forEach(e=>e.placeholder=t(e.dataset.i18nPlaceholder));$('languageSelect').value=lang();$('themeSelect').value=settings().theme;$('category').innerHTML=txt[lang()].categories.map((x,i)=>`<option value="${txt.en.categories[i]}">${x}</option>`).join('');$('decision').innerHTML=txt[lang()].decisions.map((x,i)=>`<option value="${txt.en.decisions[i]}">${x}</option>`).join('');const p=profile();$('profileName').textContent=p.name;$('profileRole').textContent=p.role;$('settingsName').value=p.name;$('settingsRole').value=p.role;render()}
document.querySelectorAll('.menu button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.menu button').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));$(b.dataset.view).classList.add('active');render()});
function auto(){const text=$('contentText').value.toLowerCase();let category='Safe',risk=10,decision='Approve';const rules=[['buy now','Spam',55,'Flag'],['idiot','Toxicity',65,'Flag'],['hate','Harassment',80,'Escalate'],['fake cure','Misinformation',72,'Escalate'],['kill','Violence',90,'Remove']];for(const r of rules){if(text.includes(r[0])){category=r[1];risk=r[2];decision=r[3];break}}$('category').value=category;$('decision').value=decision;$('risk').value=risk;$('notes').value=`Heuristic analysis: ${category}, risk ${risk}, decision ${decision}.`}$('autoAnalyze').onclick=auto;
$('saveReview').onclick=()=>{if(!$('contentText').value.trim())return alert('Required');let d=data();d.unshift({id:id(),text:$('contentText').value,category:$('category').value,decision:$('decision').value,risk:Number($('risk').value)||0,notes:$('notes').value,createdAt:new Date().toLocaleString()});save(d);$('contentText').value='';$('notes').value='';render()}
function card(x){return `<article class="item"><h4>${x.category} • ${x.decision} • ${x.risk}</h4><p>${x.text}<br>${x.notes||''}</p><small>${x.createdAt}</small></article>`}
$('languageSelect').onchange=e=>{let s=settings();s.language=e.target.value;saveSettings(s);apply()};$('themeSelect').onchange=e=>{let s=settings();s.theme=e.target.value;saveSettings(s);apply()};$('saveProfile').onclick=()=>{saveProf({name:$('settingsName').value,role:$('settingsRole').value});apply()};$('exportJson').onclick=()=>downloadFile('moderate-ai-data.json',JSON.stringify(data(),null,2),'application/json');$('clearData').onclick=()=>{if(confirm('Clear?')){localStorage.removeItem(KEY);render()}}
function render(){let d=data();$('total').textContent=d.length;$('approved').textContent=d.filter(x=>x.decision==='Approve').length;$('flagged').textContent=d.filter(x=>x.decision!=='Approve').length;$('avgRisk').textContent=d.length?Math.round(d.reduce((s,x)=>s+x.risk,0)/d.length):0;$('recentList').innerHTML=d.slice(0,5).map(card).join('')||'<p>No reviews</p>';$('queueList').innerHTML=d.map(card).join('')||'<p>No reviews</p>';drawBars($('decisionChart'),countBy(d,'decision'),'#10b981','#22d3ee');drawBars($('decisionChart2'),countBy(d,'decision'),'#10b981','#22d3ee');drawBars($('categoryChart'),countBy(d,'category'),'#10b981','#22d3ee')}apply();
