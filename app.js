const KEY="karazhar_school_v1";
const defaults={
 schoolName:"Қаражар орта мектебі",heroTitle:"Қаражар орта мектебі",
 heroText:"Білімді ұрпақ — жарқын болашақ кепілі. Тарихымызды құрметтеп, болашаққа бірге қадам басамыз.",
 students:"612",teachers:"48",rooms:"25",awards:"120+",
 historyIntro:"Мектептің қалыптасу жолы мен маңызды кезеңдері.",
 history:[
  {year:"1985",title:"Мектептің негізі қаланды",text:"Қаражар елді мекенінде білім ордасының тарихы басталды."},
  {year:"2005",title:"Жаңару кезеңі",text:"Мектептің материалдық-техникалық базасы жаңарып, жаңа кабинеттер ашылды."},
  {year:"2020",title:"Цифрлық білім",text:"Заманауи цифрлық технологиялар оқу үдерісіне кеңінен енгізілді."},
  {year:"2026",title:"VR және ЖИ дәуірі",text:"Мектептің жаңа цифрлық жобалары мен виртуалды гиді іске қосылды."}
 ],
 students:[
  {name:"Мектеп мақтанышы",role:"Оқушы",text:"Республикалық және облыстық байқаулардың жүлдегері.",icon:"🏆"},
  {name:"Жас зерттеуші",role:"Оқушы",text:"Ғылыми жобалар мен олимпиадалардың белсенді қатысушысы.",icon:"🔬"},
  {name:"Үздік ұстаз",role:"Мұғалім",text:"Білім мен тәрбиеге үлес қосып жүрген тәжірибелі ұстаз.",icon:"👩‍🏫"}
 ],
 grads:[
  {name:"Үздік түлек №1",role:"Түлек",text:"Жоғары оқу орнын үздік аяқтап, өз саласында еңбек етуде.",icon:"🎓"},
  {name:"Үздік түлек №2",role:"Түлек",text:"Қоғамдық және кәсіби жобаларға белсенді атсалысады.",icon:"⭐"},
  {name:"Үздік түлек №3",role:"Түлек",text:"Ел дамуына үлес қосып жүрген мектеп түлегі.",icon:"🌟"}
 ],
 staff:[
  {name:"Мектеп директоры",role:"Директор",text:"Мектеп ұжымының басшысы.",icon:"👨‍💼"},
  {name:"Ұстаз",role:"Пән мұғалімі",text:"Оқушыларға сапалы білім мен тәрбие береді.",icon:"👩‍🏫"},
  {name:"Педагог",role:"Педагог",text:"Оқушылардың дамуына бағыт-бағдар береді.",icon:"🧑‍🏫"}
 ],
 ai:[
  {name:"AI жоба №1",role:"ЖИ жұмысы",text:"Жасанды интеллект көмегімен жасалған шығармашылық жоба.",icon:"🤖"},
  {name:"AI жоба №2",role:"ЖИ жұмысы",text:"Оқушылардың цифрлық және мультимедиялық жұмысы.",icon:"🧠"},
  {name:"AI жоба №3",role:"ЖИ жұмысы",text:"Мектеп тарихын жаңа технологиямен таныстыру жобасы.",icon:"✨"}
 ],
 vrTitle:"Мектепке виртуалды саяхат",vrText:"Мектеп ғимаратымен, кабинеттермен және негізгі орындармен танысыңыз.",
 vrPlaces:["Кітапхана","Спортзал","Акт залы","Информатика кабинеті"]
};
let data=load();

function load(){
  try{
    const saved=JSON.parse(localStorage.getItem(KEY)||"{}");
    const d=structuredClone(defaults);
    Object.assign(d,saved);
    if(!Array.isArray(d.students)) d.students=structuredClone(defaults.students);
    if(!Array.isArray(d.grads)) d.grads=structuredClone(defaults.grads);
    if(!Array.isArray(d.staff)) d.staff=structuredClone(defaults.staff);
    if(!Array.isArray(d.ai)) d.ai=structuredClone(defaults.ai);
    if(!Array.isArray(d.history)) d.history=structuredClone(defaults.history);
    if(!Array.isArray(d.vrPlaces)) d.vrPlaces=structuredClone(defaults.vrPlaces);
    if(!Array.isArray(d.customSections)) d.customSections=[];
    if(typeof d.studentCount==="undefined"){
      d.studentCount=(typeof saved.students==="string" || typeof saved.students==="number") ? saved.students : defaults.students.length;
    }
    if(typeof d.teacherCount==="undefined"){
      d.teacherCount=(typeof saved.teachers==="string" || typeof saved.teachers==="number") ? saved.teachers : defaults.teachers;
    }
    return d;
  }catch(e){return structuredClone(defaults)}
}
function save(){localStorage.setItem(KEY,JSON.stringify(data));render()}
function el(id){return document.getElementById(id)}
function render(){
 el("schoolNameNav").textContent=data.schoolName.toUpperCase();el("schoolNameFooter").textContent=data.schoolName;
 el("heroTitle").textContent=data.heroTitle;el("heroText").textContent=data.heroText;
 el("statStudents").textContent=Array.isArray(data.students)?data.studentCount||data.students.length:data.students;el("statTeachers").textContent=data.teacherCount||data.teachers;el("statRooms").textContent=data.rooms;el("statAwards").textContent=data.awards;
 el("historyIntro").textContent=data.historyIntro;el("vrTitle").textContent=data.vrTitle;el("vrText").textContent=data.vrText;
 el("year").textContent=new Date().getFullYear();
 renderHistory();renderCustomSections();renderCards("studentsGrid",data.students);renderCards("graduatesGrid",data.grads);renderCards("staffGrid",data.staff);renderCards("aiGrid",data.ai);
 el("vrPlaces").innerHTML=data.vrPlaces.map(x=>`<span class="chip">${esc(x)}</span>`).join("");
 if(data.vrVideoKey){getMedia(data.vrVideoKey).then(blob=>{if(blob){const url=URL.createObjectURL(blob);el("pano").innerHTML=`<video src="${url}" controls playsinline preload="metadata"></video>`}})}else{el("pano").innerHTML=`<div class="pano-placeholder">🎥<br><span>VR гид видеосы</span><small>Басқару панелінен видео жүктеңіз</small></div>`}
}
function esc(s){return String(s??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
function renderHistory(){el("historyList").innerHTML=data.history.map((x,i)=>`<div class="timeline-item"><div class="timeline-dot"></div><div class="timeline-card"><strong>${esc(x.year)}</strong><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div></div>`).join("")}
async function renderCards(id,arr){
  const box=el(id);
  if(!arr.length){box.innerHTML='<div class="empty">Әзірге ақпарат енгізілмеген.</div>';return}
  box.innerHTML=arr.map((x,i)=>`<article class="card"><div class="card-media" id="${id}-media-${i}">${esc(x.icon||"📚")}</div><div class="card-body"><span class="tag">${esc(x.role||"Мектеп")}</span><h3>${esc(x.name)}</h3><p>${esc(x.text)}</p></div></article>`).join("");
  for(let i=0;i<arr.length;i++){
    if(arr[i].mediaKey){
      const blob=await getMedia(arr[i].mediaKey);
      if(blob){
        const url=URL.createObjectURL(blob);
        const holder=el(`${id}-media-${i}`);
        if(holder) holder.innerHTML=`<img src="${url}" alt="">`;
      }
    }
  }
}

function openAdmin(){el("adminModal").classList.add("open");fillForms()}
function closeAdmin(){el("adminModal").classList.remove("open")}
function loginAdmin(){if(el("adminPass").value==="1234"){el("loginBox").classList.add("hidden");el("adminContent").classList.remove("hidden");fillForms()}else alert("Пароль қате. Демо пароль: 1234")}
function fillForms(){
 ["SchoolName","HeroTitle","HeroText","Students","Teachers","Rooms","Awards","HistoryIntro","VrTitle","VrText"].forEach(k=>{let key=k[0].toLowerCase()+k.slice(1);let node=el("f"+k);if(node)node.value=data[key]||""});
 el("fVrPlaces").value=data.vrPlaces.join(", ");
 renderHistoryAdmin();renderPeopleAdmin();renderAIAdmin();renderCustomSectionsAdmin();
}
function showTab(id,b){document.querySelectorAll(".tab").forEach(x=>x.classList.add("hidden"));el(id).classList.remove("hidden");document.querySelectorAll(".tabs button").forEach(x=>x.classList.remove("active"));b.classList.add("active")}
function saveGeneral(){data.schoolName=el("fSchoolName").value;data.heroTitle=el("fHeroTitle").value;data.heroText=el("fHeroText").value;data.students=el("fStudents").value;data.teachers=el("fTeachers").value;data.rooms=el("fRooms").value;data.awards=el("fAwards").value;save();alert("Сақталды!")}
function renderHistoryAdmin(){el("historyAdmin").innerHTML=data.history.map((x,i)=>`<div class="admin-item"><div class="row"><label>Жыл<input data-h="year" data-i="${i}" value="${esc(x.year)}"></label><label>Атауы<input data-h="title" data-i="${i}" value="${esc(x.title)}"></label></div><label>Мәтін<textarea data-h="text" data-i="${i}">${esc(x.text)}</textarea></label><button class="btn danger remove" onclick="removeHistory(${i})">Өшіру</button></div>`).join("")}
function addHistory(){data.history.push({year:"2026",title:"Жаңа кезең",text:"Мәтінді осы жерден өзгертіңіз."});renderHistoryAdmin()}
function removeHistory(i){data.history.splice(i,1);renderHistoryAdmin()}
function saveHistory(){document.querySelectorAll("[data-h]").forEach(n=>data.history[+n.dataset.i][n.dataset.h]=n.value);data.historyIntro=el("fHistoryIntro").value;save();alert("Тарих сақталды!")}
function personHTML(arr,type){
  return arr.map((x,i)=>`<div class="admin-item">
    <div class="row">
      <label>Аты-жөні<input data-p="${type}" data-k="name" data-i="${i}" value="${esc(x.name)}"></label>
      <label>Рөлі / сыныбы<input data-p="${type}" data-k="role" data-i="${i}" value="${esc(x.role)}"></label>
    </div>
    <label>Сипаттама<textarea data-p="${type}" data-k="text" data-i="${i}">${esc(x.text)}</textarea></label>
    <label class="upload-box"><span class="upload-btn">📷 Фото таңдау</span>
      <input type="file" accept="image/*" onchange="readPersonMedia(this,'${type}',${i})" hidden>
      <span id="status-${type}-${i}">${x.mediaKey?'Фото сақталған':'Фото таңдалмаған'}</span>
    </label>
    <div id="thumb-${type}-${i}"></div>
    <button class="btn danger remove" onclick="removePerson('${type}',${i})">Өшіру</button>
  </div>`).join("");
}
function renderPeopleAdmin(){
  el("studentsAdmin").innerHTML=personHTML(data.students,"students");
  el("gradAdmin").innerHTML=personHTML(data.grads,"grad");
  el("staffAdmin").innerHTML=personHTML(data.staff,"staff");
}
function addPerson(type){
  if(!Array.isArray(data.students)) data.students=[];
  if(!Array.isArray(data.grads)) data.grads=[];
  if(!Array.isArray(data.staff)) data.staff=[];
  if(type==="staff") data.staff.push({name:"Жаңа мұғалім",role:"Пән мұғалімі",text:"Ақпарат енгізіңіз.",icon:"👩‍🏫"});
  else if(type==="students") data.students.push({name:"Жаңа оқушы",role:"Оқушы",text:"Ақпарат енгізіңіз.",icon:"👨‍🎓"});
  else data.grads.push({name:"Жаңа түлек",role:"Үздік түлек",text:"Ақпарат енгізіңіз.",icon:"🎓"});
  data.studentCount=data.students.length;
  localStorage.setItem(KEY,JSON.stringify(data));
  renderPeopleAdmin();
}
function removePerson(type,i){
  const arr=type==="students"?data.students:type==="grad"?data.grads:data.staff;
  const item=arr[i]; if(item?.mediaKey) deleteMedia(item.mediaKey);
  arr.splice(i,1); renderPeopleAdmin();
}
async function readPersonMedia(input,type,i){
  const file=input.files[0]; if(!file)return;
  const arr=type==="students"?data.students:type==="grad"?data.grads:data.staff;
  if(arr[i].mediaKey) await deleteMedia(arr[i].mediaKey);
  const key=`${type}-${i}-${Date.now()}`;
  await putMedia(key,file);
  arr[i].mediaKey=key;
  const status=el(`status-${type}-${i}`); if(status) status.textContent=`Фото таңдалды: ${file.name}`;
  const thumb=el(`thumb-${type}-${i}`);
  if(thumb) thumb.innerHTML=`<img class="media-thumb" src="${URL.createObjectURL(file)}" alt="">`;
}
function savePeople(){
  document.querySelectorAll("[data-p]").forEach(n=>{
    const arr=n.dataset.p==="students"?data.students:n.dataset.p==="grad"?data.grads:data.staff;
    arr[+n.dataset.i][n.dataset.k]=n.value;
  });
  data.studentCount=data.students.length; save(); renderPeopleAdmin(); alert("Оқушылар, түлектер және мұғалімдер туралы мәліметтер сақталды!");
}

function renderAIAdmin(){
  el("aiAdmin").innerHTML=data.ai.map((x,i)=>`<div class="admin-item">
    <div class="row"><label>Атауы<input data-ai="name" data-i="${i}" value="${esc(x.name)}"></label>
    <label>Түрі<input data-ai="role" data-i="${i}" value="${esc(x.role)}"></label></div>
    <label>Сипаттама<textarea data-ai="text" data-i="${i}">${esc(x.text)}</textarea></label>
    <label class="upload-box"><span class="upload-btn">📷 Фото таңдау</span><input type="file" accept="image/*" onchange="readAIMedia(this,${i})" hidden><span id="ai-status-${i}">${x.mediaKey?'Фото сақталған':'Фото таңдалмаған'}</span></label>
    <button class="btn danger remove" onclick="data.ai.splice(${i},1);renderAIAdmin()">Өшіру</button>
  </div>`).join("")
}
function addAI(){data.ai.push({name:"Жаңа ЖИ жұмысы",role:"ЖИ жұмысы",text:"Сипаттамасын енгізіңіз.",icon:"🤖"});renderAIAdmin()}
async function readAIMedia(input,i){
  const file=input.files[0]; if(!file)return;
  if(data.ai[i].mediaKey) await deleteMedia(data.ai[i].mediaKey);
  const key=`ai-${i}-${Date.now()}`; await putMedia(key,file); data.ai[i].mediaKey=key;
  const s=el(`ai-status-${i}`); if(s)s.textContent=`Фото таңдалды: ${file.name}`;
}
function saveAI(){document.querySelectorAll("[data-ai]").forEach(n=>data.ai[+n.dataset.i][n.dataset.ai]=n.value);save();alert("ЖИ жұмыстары сақталды!")}
async function saveVR(){
 data.vrTitle=el("fVrTitle").value; data.vrText=el("fVrText").value;
 data.vrPlaces=el("fVrPlaces").value.split(",").map(x=>x.trim()).filter(Boolean);
 const f=el("vrVideo").files[0];
 if(f){
   if(f.size>500*1024*1024){alert("Видео 500 МБ-тан үлкен. Кішірек MP4 таңдаңыз.");return}
   if(data.vrVideoKey) await deleteMedia(data.vrVideoKey);
   const key=`vr-video-${Date.now()}`;
   await putMedia(key,f); data.vrVideoKey=key;
 }
 save(); await render(); alert(f?"VR видео сақталды!":"VR мәтіні сақталды!");
}

function youtubeEmbed(url){
  const s=String(url||"").trim();
  if(!s) return "";
  let id="";
  try{
    const u=new URL(s);
    if(u.hostname.includes("youtu.be")) id=u.pathname.slice(1).split("/")[0];
    else if(u.hostname.includes("youtube.com")){
      id=u.searchParams.get("v")||u.pathname.match(/\/(?:embed|shorts|live)\/([^/?]+)/)?.[1]||"";
    }
  }catch(e){}
  return id ? `https://www.youtube.com/embed/${id}` : "";
}
function renderCustomSections(){
  const box=el("customSections"); if(!box)return;
  const nav=el("customNav"); if(nav) nav.innerHTML=(data.customSections||[]).map(s=>`<a href="#${esc(s.id)}">${esc(s.title)}</a>`).join("");
  box.innerHTML=(data.customSections||[]).map((s,si)=>`
    <section id="${esc(s.id)}" class="section ${si%2?'alt':''}">
      <div class="container">
        <div class="section-head"><div><span class="eyebrow">Қосымша бөлім</span><h2>${esc(s.title)}</h2></div><p>${esc(s.subtitle||"")}</p></div>
        <div class="cards custom-cards">
          ${(s.items||[]).length ? s.items.map((x,i)=>`
            <article class="card custom-card">
              <div class="card-media" id="custom-media-${si}-${i}">${esc(x.icon||"📌")}</div>
              <div class="card-body"><span class="tag">${esc(x.type||"Материал")}</span><h3>${esc(x.title||"")}</h3><p>${esc(x.text||"")}</p>
              ${youtubeEmbed(x.youtube)?`<div class="youtube-wrap"><iframe src="${youtubeEmbed(x.youtube)}" title="${esc(x.title||"YouTube")}" allowfullscreen loading="lazy"></iframe></div>`:""}
              </div>
            </article>`).join("") : '<div class="empty">Бұл бөлімде әзірге материал жоқ.</div>'}
        </div>
      </div>
    </section>`).join("");
  (data.customSections||[]).forEach((s,si)=>(s.items||[]).forEach(async(x,i)=>{
    if(x.imageKey){
      const blob=await getMedia(x.imageKey); if(blob){
        const holder=el(`custom-media-${si}-${i}`);
        if(holder) holder.innerHTML=`<img src="${URL.createObjectURL(blob)}" alt="">`;
      }
    } else if(x.videoKey){
      const blob=await getMedia(x.videoKey); if(blob){
        const holder=el(`custom-media-${si}-${i}`);
        if(holder) holder.innerHTML=`<video src="${URL.createObjectURL(blob)}" controls playsinline preload="metadata"></video>`;
      }
    }
  }));
}
function customItemHTML(s,si,x,i){
 return `<div class="admin-item custom-admin-item">
   <div class="row">
    <label>Материал атауы<input data-cs="title" data-si="${si}" data-i="${i}" value="${esc(x.title||"")}"></label>
    <label>Түрі<input data-cs="type" data-si="${si}" data-i="${i}" value="${esc(x.type||"Материал")}"></label>
   </div>
   <label>Мәтін<textarea data-cs="text" data-si="${si}" data-i="${i}">${esc(x.text||"")}</textarea></label>
   <label>YouTube сілтемесі<input data-cs="youtube" data-si="${si}" data-i="${i}" placeholder="https://www.youtube.com/watch?v=..." value="${esc(x.youtube||"")}"></label>
   <div class="row">
    <label class="upload-box"><span class="upload-btn">🖼️ Сурет таңдау</span><input type="file" accept="image/*" onchange="readCustomImage(this,${si},${i})" hidden><span>${x.imageKey?'Сурет сақталған':'Сурет жоқ'}</span></label>
    <label class="upload-box"><span class="upload-btn">🎥 Видео таңдау</span><input type="file" accept="video/*" onchange="readCustomVideo(this,${si},${i})" hidden><span>${x.videoKey?'Видео сақталған':'Видео жоқ'}</span></label>
   </div>
   <button class="btn danger remove" onclick="removeCustomItem(${si},${i})">Материалды өшіру</button>
 </div>`;
}
function renderCustomSectionsAdmin(){
 const box=el("customSectionsAdmin"); if(!box)return;
 box.innerHTML=(data.customSections||[]).map((s,si)=>`
 <div class="admin-item custom-section-admin">
   <div class="row">
    <label>Бөлім атауы<input data-sec="title" data-si="${si}" value="${esc(s.title||"")}"></label>
    <label>Қысқаша сипаттама<input data-sec="subtitle" data-si="${si}" value="${esc(s.subtitle||"")}"></label>
   </div>
   <div class="section-admin-actions">
    <button class="btn secondary" onclick="addCustomItem(${si})">+ Материал қосу</button>
    <button class="btn danger" onclick="removeCustomSection(${si})">🗑️ Бөлімді өшіру</button>
   </div>
   <div>${(s.items||[]).map((x,i)=>customItemHTML(s,si,x,i)).join("")}</div>
 </div>`).join("");
}
function addCustomSection(){
 const id="custom-"+Date.now();
 data.customSections.push({id:id,title:"Жаңа бөлім",subtitle:"Бөлім сипаттамасын енгізіңіз.",items:[]});
 localStorage.setItem(KEY,JSON.stringify(data));
 renderCustomSectionsAdmin();
 renderCustomSections();
 alert("Жаңа бөлім қосылды. Атауын жазып, «Барлық бөлімдерді сақтау» батырмасын басыңыз.");
}
function removeCustomSection(si){
 if(!confirm("Бұл бөлім және оның материалдары өшіріледі. Жалғастырасыз ба?"))return;
 const s=data.customSections[si];
 (s.items||[]).forEach(async x=>{if(x.imageKey)await deleteMedia(x.imageKey);if(x.videoKey)await deleteMedia(x.videoKey)});
 data.customSections.splice(si,1);save();renderCustomSectionsAdmin();renderCustomSections();
}
function addCustomItem(si){
 data.customSections[si].items.push({title:"Жаңа материал",type:"Материал",text:"Мәтінді енгізіңіз.",icon:"📌",youtube:""});
 localStorage.setItem(KEY,JSON.stringify(data));
 renderCustomSectionsAdmin();
 renderCustomSections();
 alert("Жаңа материал қосылды.");
}
async function removeCustomItem(si,i){
 const x=data.customSections[si].items[i];
 if(x?.imageKey)await deleteMedia(x.imageKey); if(x?.videoKey)await deleteMedia(x.videoKey);
 data.customSections[si].items.splice(i,1);save();renderCustomSectionsAdmin();renderCustomSections();
}
async function readCustomImage(input,si,i){
 const f=input.files[0];if(!f)return;
 const x=data.customSections[si].items[i];
 if(x.imageKey)await deleteMedia(x.imageKey);
 if(x.videoKey){await deleteMedia(x.videoKey);delete x.videoKey}
 const key=`custom-image-${Date.now()}-${si}-${i}`;
 await putMedia(key,f);x.imageKey=key;x.videoKey="";localStorage.setItem(KEY,JSON.stringify(data));renderCustomSectionsAdmin();renderCustomSections();
}
async function readCustomVideo(input,si,i){
 const f=input.files[0];if(!f)return;
 if(f.size>500*1024*1024){alert("Видео 500 МБ-тан үлкен. Кішірек видео таңдаңыз.");return}
 const x=data.customSections[si].items[i];
 if(x.videoKey)await deleteMedia(x.videoKey);
 if(x.imageKey){await deleteMedia(x.imageKey);delete x.imageKey}
 const key=`custom-video-${Date.now()}-${si}-${i}`;
 await putMedia(key,f);x.videoKey=key;x.imageKey="";localStorage.setItem(KEY,JSON.stringify(data));renderCustomSectionsAdmin();renderCustomSections();
}
function saveCustomSections(){
 document.querySelectorAll("[data-sec]").forEach(n=>{
   data.customSections[+n.dataset.si][n.dataset.sec]=n.value;
 });
 document.querySelectorAll("[data-cs]").forEach(n=>{
   data.customSections[+n.dataset.si].items[+n.dataset.i][n.dataset.cs]=n.value;
 });
 save();renderCustomSectionsAdmin();renderCustomSections();alert("Өз бөлімдеріңіз сақталды!");
}
async function clearMedia(){
  if(data.vrVideoKey) await deleteMedia(data.vrVideoKey);
  for(const arr of [data.students,data.grads,data.staff,data.ai]){
    for(const x of arr) if(x.mediaKey) await deleteMedia(x.mediaKey);
  }
  for(const s of (data.customSections||[])) for(const x of (s.items||[])){
    if(x.imageKey) await deleteMedia(x.imageKey);
    if(x.videoKey) await deleteMedia(x.videoKey);
  }
  delete data.vrVideoKey;
  data.students.forEach(x=>delete x.mediaKey);data.grads.forEach(x=>delete x.mediaKey);data.staff.forEach(x=>delete x.mediaKey);data.ai.forEach(x=>delete x.mediaKey);
  save();alert("Медиа файлдар тазаланды.");
}
function resetSite(){if(confirm("Барлық енгізілген өзгерістер өшіріледі. Жалғастыру керек пе?")){localStorage.removeItem(KEY);data=structuredClone(defaults);data.customSections=[];render();fillForms();renderPeopleAdmin();renderCustomSectionsAdmin();alert("Демо деректер қалпына келтірілді.")}}

const DB_NAME="karazhar_media_db", DB_STORE="media";
function openMediaDB(){
 return new Promise((resolve,reject)=>{
  const r=indexedDB.open(DB_NAME,1);
  r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(DB_STORE))r.result.createObjectStore(DB_STORE)};
  r.onsuccess=()=>resolve(r.result); r.onerror=()=>reject(r.error);
 });
}
async function putMedia(key,blob){const db=await openMediaDB();return new Promise((res,rej)=>{const t=db.transaction(DB_STORE,"readwrite");t.objectStore(DB_STORE).put(blob,key);t.oncomplete=res;t.onerror=()=>rej(t.error)})}
async function getMedia(key){const db=await openMediaDB();return new Promise((res,rej)=>{const t=db.transaction(DB_STORE,"readonly");const r=t.objectStore(DB_STORE).get(key);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function deleteMedia(key){const db=await openMediaDB();return new Promise((res,rej)=>{const t=db.transaction(DB_STORE,"readwrite");t.objectStore(DB_STORE).delete(key);t.oncomplete=res;t.onerror=()=>rej(t.error)})}

function toggleMenu(){el("mainNav").classList.toggle("show")}
render();

document.addEventListener("DOMContentLoaded",()=>{const v=el("vrVideo");if(v){v.addEventListener("change",()=>{const f=v.files[0];el("vrFileName").textContent=f?`${f.name} — ${(f.size/1024/1024).toFixed(1)} МБ`:"Видео таңдалмаған";el("vrAdminPreview").innerHTML=f?`<video src="${URL.createObjectURL(f)}" controls></video>`:""})}});

(async function restoreMedia(){
  if(data.vrVideoKey){
    const blob=await getMedia(data.vrVideoKey);
    if(blob){ const url=URL.createObjectURL(blob); el("pano").innerHTML=`<video src="${url}" controls playsinline preload="metadata"></video>`; }
  }
})();

window.addEventListener("error", function(e){ console.error(e.error || e.message); });
