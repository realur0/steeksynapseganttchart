
/* ============================================================
   DATA — defaults + localStorage-backed mutable copy
   ============================================================ */
const DEFAULT_CATEGORIES = [
  { name:"Robot Game", color:"var(--game)", tasks:[
    { name:"Define Goals", owner:"Full Team", pct:100, start:"2026-08-09", end:"2026-08-10" },
    { name:"Review mission to inform strategy", owner:"Full Team", pct:90, start:"2026-08-10", end:"2026-08-12" },
    { name:"Finalize mission strategy", owner:"Full Team", pct:70, start:"2026-08-10", end:"2026-08-28" },
    { name:"Make Chassis 2 and 3", owner:"Rayansh", pct:50, start:"2026-08-10", end:"2026-08-25" },
    { name:"Add gear switching mechanism", owner:"Adi and Rayansh", pct:70, start:"2026-08-10", end:"2026-08-25" },
    { name:"Design arms to add to the Robot", owner:"Full Team", pct:70, start:"2026-08-11", end:"2026-08-18" },
    { name:"Test all arms and improve on design", owner:"Full Team", pct:30, start:"2026-08-13", end:"2026-08-24" },
    { name:"Add all arms to the Robot", owner:"Build Team", pct:10, start:"2026-08-14", end:"2026-08-23" },
    { name:"Test wheels for straight/turn correction", owner:"Both Code Teams", pct:33, start:"2026-08-24", end:"2026-08-28" },
    { name:"Make a final Init and UI", owner:"Both Code Teams", pct:100, start:"2026-08-28", end:"2026-08-29" },
    { name:"Make Run 1", owner:"Benny", pct:0, start:"2026-08-30", end:"2026-09-14" },
    { name:"Review Run 1", owner:"Siddh", pct:0, start:"2026-09-14", end:"2026-09-15" },
    { name:"Make Run 2", owner:"tarun", pct:0, start:"2026-09-15", end:"2026-09-30" },
    { name:"Review Run 2", owner:"Siddh", pct:0, start:"2026-09-30", end:"2026-10-01" },
    { name:"Make Run 3", owner:"Adi", pct:0, start:"2026-10-01", end:"2026-10-16" },
    { name:"Review Run 3", owner:"Rayansh", pct:0, start:"2026-10-16", end:"2026-10-17" },
    { name:"Make Run 4", owner:"Tarun", pct:0, start:"2026-10-17", end:"2026-11-01" },
    { name:"Review Run 4", owner:"Rayansh", pct:0, start:"2026-11-01", end:"2026-11-02" },
    { name:"Make Run 5", owner:"Porter", pct:0, start:"2026-08-30", end:"2026-09-14" },
    { name:"Review Run 5", owner:"Siddh", pct:0, start:"2026-09-14", end:"2026-09-15" },
    { name:"Make Run 6", owner:"Ayan", pct:0, start:"2026-09-15", end:"2026-09-30" },
    { name:"Review Run 6", owner:"Siddh", pct:0, start:"2026-09-30", end:"2026-10-01" },
    { name:"Make Run 7", owner:"Rayansh", pct:0, start:"2026-10-01", end:"2026-10-16" },
    { name:"Near-100% accuracy on every run", owner:"Full Team", pct:0, start:"2026-08-11", end:"2026-08-13" },
    { name:"All materials prepared, printed, memorized", owner:"Full Team", pct:0, start:"2026-08-16", end:"2026-08-19" },
  ]},
  { name:"Robot Design", color:"var(--design)", tasks:[
    { name:"Define Goals", owner:"Full Team", pct:100, start:"2026-08-09", end:"2026-08-10" },
    { name:"(untitled task)", owner:"—", pct:0, start:"2026-08-11", end:"2026-08-16", untitled:true },
    { name:"(untitled task)", owner:"—", pct:0, start:"2026-08-16", end:"2026-08-19", untitled:true },
    { name:"(untitled task)", owner:"—", pct:0, start:"2026-08-16", end:"2026-08-18", untitled:true },
    { name:"All materials prepared, printed, memorized", owner:"Full Team", pct:0, start:"2026-08-16", end:"2026-08-19" },
  ]},
  { name:"Innovation", color:"var(--innov)", tasks:[
    { name:"Define Goals", owner:"Full Team", pct:100, start:"2026-08-09", end:"2026-08-10" },
    { name:"(untitled task)", owner:"—", pct:0, start:"2026-08-11", end:"2026-08-15", untitled:true },
    { name:"(untitled task)", owner:"—", pct:0, start:"2026-08-16", end:"2026-08-21", untitled:true },
    { name:"(untitled task)", owner:"—", pct:0, start:"2026-08-22", end:"2026-08-26", untitled:true },
    { name:"All materials prepared, printed, memorized", owner:"Full Team", pct:0, start:"2026-08-16", end:"2026-08-20" },
  ]},
  { name:"Core Values", color:"var(--core)", tasks:[
    { name:"Define Goals", owner:"Full Team", pct:100, start:"2026-08-09", end:"2026-08-10" },
    { name:"(untitled task)", owner:"—", pct:0, start:"2026-08-10", end:"2026-08-14", untitled:true },
    { name:"(untitled task)", owner:"—", pct:0, start:"2026-08-15", end:"2026-08-18", untitled:true },
    { name:"(untitled task)", owner:"—", pct:0, start:"2026-08-14", end:"2026-08-17", untitled:true },
    { name:"Document all outreach events for presentation", owner:"Full Team", pct:0, start:"2026-08-16", end:"2026-08-21" },
  ]},
];

const STORAGE_KEY = 'steelSynapse_categories_v1';

function loadCategories(){
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if(raw){
      const parsed = JSON.parse(raw);
      if(Array.isArray(parsed) && parsed.length === DEFAULT_CATEGORIES.length
         && parsed.every((c,i)=> c.name === DEFAULT_CATEGORIES[i].name && c.color === DEFAULT_CATEGORIES[i].color)){
        return parsed;
      }
    }
  } catch(e){ /* fall through */ }
  return JSON.parse(JSON.stringify(DEFAULT_CATEGORIES));
}
function persist(){
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(categories)); } catch(e){}
}

let categories = loadCategories();

const roles = [
  { name:"Adi", color:"var(--game)", num:"01", tags:["Project Overseer", "Red Base Coder 2", "Build Team", "Marketing Team"] },
  { name:"Ayan", color:"var(--design)", num:"02", tags:["Blue Base Coder 1"] },
  { name:"Benny", color:"var(--innov)", num:"03", tags:["Red Base Coder 1","Build Team"] },
  { name:"Tarun", color:"var(--core)", num:"04", tags:["Both Base Code Helper","Build Team"] },
  { name:"Siddh", color:"var(--game)", num:"05", tags:["Tech/CAD Team","Innovation Team"] },
  { name:"Porter", color:"var(--design)", num:"06", tags:["Blue Base Coder 2","Marketing Team"] },
  { name:"Rayansh", color:"var(--innov)", num:"07", tags:["Tech/CAD Team","Innovation Team","Marketing Team"] },
];

/* ============================================================
   TIMELINE  —  dynamically extends to fit any task end + 7d buffer
   ============================================================ */
const DEFAULT_TIMELINE_START = new Date(Date.UTC(2026, 7, 3));
const DEFAULT_TIMELINE_END   = new Date(Date.UTC(2027, 0, 1));
const DAY_WIDTH = 34;

let TIMELINE_START = new Date(DEFAULT_TIMELINE_START);
let TIMELINE_END   = new Date(DEFAULT_TIMELINE_END);
let TODAY = new Date();
let totalDays = 0, chartWidth = 0, todayIdx = 0;

function recomputeTimeline(){
  TIMELINE_START = new Date(DEFAULT_TIMELINE_START);
  let maxEnd = new Date(DEFAULT_TIMELINE_END);
  categories.forEach(c => c.tasks.forEach(t => {
    const d = new Date(t.end);
    if(!isNaN(d.getTime()) && d > maxEnd) maxEnd = d;
  }));
  // 7-day buffer so newly added tasks aren't flush against the right edge
  TIMELINE_END = new Date(maxEnd.getTime() + 7*86400000);

  const _now = new Date();
  // Keep the marker position and its displayed label on the same calendar day.
  // The label is formatted in UTC below, so derive TODAY from UTC as well;
  // using local getters can place the line one day early near midnight.
  TODAY = new Date(Date.UTC(_now.getUTCFullYear(), _now.getUTCMonth(), _now.getUTCDate()));

  totalDays = Math.round((TIMELINE_END - TIMELINE_START) / 86400000) + 1;
  chartWidth = totalDays * DAY_WIDTH;
  todayIdx = Math.round((TODAY - TIMELINE_START) / 86400000);
}
recomputeTimeline();

function dayIndex(d){ return Math.round((d - TIMELINE_START) / 86400000); }

/* Normalise any date string (handles "2026-8-30" -> "2026-08-30") */
function normalizeDate(s){
  const d = new Date(s);
  if(isNaN(d.getTime())) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth()+1).padStart(2,'0');
  const day = String(d.getDate()).padStart(2,'0');
  return `${y}-${m}-${day}`;
}

function addBgGrid(container, heightPx){
  for(let i=0;i<totalDays;i++){
    const d = new Date(TIMELINE_START.getTime() + i*86400000);
    const isWeekend = d.getDay()===0 || d.getDay()===6;
    const col = document.createElement("div");
    col.className = "day-col" + (isWeekend ? " weekend" : "");
    col.style.left=(i*DAY_WIDTH)+"px"; col.style.width=DAY_WIDTH+"px"; col.style.height=heightPx+"px";
    container.appendChild(col);
  }
}

function buildChartHead(){
  const head = document.createElement("div");
  head.className = "chart-head";
  head.style.width = chartWidth + "px";
  for(let i=0;i<totalDays;i++){
    const d = new Date(TIMELINE_START.getTime() + i*86400000);
    const isWeekend = d.getDay()===0 || d.getDay()===6;
    const col = document.createElement("div");
    col.className = "day-col" + (isWeekend ? " weekend" : "");
    col.style.left = (i*DAY_WIDTH)+"px";
    col.style.width = DAY_WIDTH+"px";
    head.appendChild(col);
    if(i===0 || d.getDay()===1){
      const lbl = document.createElement("div");
      lbl.className = "week-label";
      lbl.style.left = (i*DAY_WIDTH)+"px";
      lbl.style.width = (DAY_WIDTH*7)+"px";
      lbl.textContent = d.toLocaleDateString('en-US',{month:'short', day:'numeric'});
      head.appendChild(lbl);
    }
    const tick = document.createElement("div");
    tick.className = "day-tick";
    tick.style.left = (i*DAY_WIDTH)+"px";
    tick.style.width = DAY_WIDTH+"px";
    tick.textContent = d.getDate();
    head.appendChild(tick);
  }
  return head;
}

/* ============================================================
   GANTT BUILDER  —  rows and bars now open the edit modal
   ============================================================ */
function buildCategoryGantt(state){
  const cat = categories[state.idx];
  recomputeTimeline();

  const wrap = document.createElement("div");
  wrap.className = "gantt-row-wrap";

  // ---- data column (fixed, never scrolls) ----
  const dataCol = document.createElement("div");
  dataCol.className = "data-col";
  dataCol.style.setProperty("--cat-color", cat.color);
  const dataHead = document.createElement("div");
  dataHead.className = "data-head";
  dataHead.innerHTML = `<span>Task</span><span style="text-align:right;">Owner</span><span style="text-align:right;">%</span>`;
  dataCol.appendChild(dataHead);

  cat.tasks.forEach((t, i) => {
    const row = document.createElement("div");
    row.className = "data-row";
    row.title = "Click to edit";
    row.innerHTML = `
      <span class="task-name ${t.untitled ? 'untitled':''}" title="${escapeAttr(t.name)}">${escapeHtml(t.name)}</span>
      <span class="assignee">${escapeHtml(t.owner)}</span>
      <span class="pct ${t.pct===0 ? 'zero':''}" style="${t.pct>0 ? 'color:'+cat.color+';':''}">${t.pct}%</span>`;
    row.addEventListener("click", () => openModal("edit", state.idx, i));
    dataCol.appendChild(row);
  });
  wrap.appendChild(dataCol);

  // ---- scrollable chart area ----
  const scroll = document.createElement("div");
  scroll.className = "gantt-scroll";
  scroll.appendChild(buildChartHead());

  const chartBody = document.createElement("div");
  chartBody.className = "chart-body";
  chartBody.style.width = chartWidth+"px";

  cat.tasks.forEach((t, i) => {
    const row = document.createElement("div");
    row.className = "chart-row";
    row.style.width = chartWidth+"px";
    addBgGrid(row, 52);

    const s = dayIndex(new Date(t.start));
    const e = dayIndex(new Date(t.end)) + 1;
    const left = s*DAY_WIDTH;
    const width = Math.max((e-s)*DAY_WIDTH - 4, 20);

    const bar = document.createElement("div");
    bar.className = "bar";
    bar.style.setProperty("--bar-color", cat.color);
    bar.style.left = left+"px";
    bar.style.width = width+"px";
    bar.title = `${t.name} · ${t.owner} · ${t.pct}%`;
    const labelInside = width > 40;
    bar.innerHTML = `<div class="fill" style="width:${Math.max(t.pct,0)}%"></div><span class="bar-label ${labelInside ? '' : 'outside'}">${t.pct}%</span>`;
    bar.addEventListener("click", (ev) => { ev.stopPropagation(); openModal("edit", state.idx, i); });
    row.appendChild(bar);
    chartBody.appendChild(row);
  });

  if(todayIdx >= 0 && todayIdx < totalDays){
    const rowsHeight = cat.tasks.length * 52;
    const todayLine = document.createElement("div");
    todayLine.className = "today-line";
    todayLine.style.left = (todayIdx*DAY_WIDTH)+"px";
    todayLine.style.height = rowsHeight+"px";
    todayLine.innerHTML = `<span class="today-tag">Today · ${TODAY.toLocaleDateString('en-US',{timeZone:'UTC', month:'short', day:'numeric'})}</span><span class="today-flag"></span>`;
    chartBody.appendChild(todayLine);
  }

  scroll.appendChild(chartBody);
  wrap.appendChild(scroll);

  // ---- footer with Add Task button ----
  const footer = document.createElement("div");
  footer.className = "gantt-footer";
  const addBtn = document.createElement("button");
  addBtn.className = "add-task-btn";
  addBtn.innerHTML = `<span class="plus">+</span> Add Task`;
  addBtn.addEventListener("click", () => openModal("add", state.idx));
  const hint = document.createElement("span");
  hint.className = "footer-hint";
  hint.textContent = "Click any row or bar to edit · Changes saved locally";
  footer.appendChild(addBtn);
  footer.appendChild(hint);

  const container = document.createElement("div");
  container.className = "gantt-container";
  container.appendChild(wrap);
  container.appendChild(footer);
  return container;
}

/* small HTML escapers so user-typed task names can't break the layout */
function escapeHtml(s){
  if(s == null) return '';
  return String(s)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}
function escapeAttr(s){ return escapeHtml(s); }

/* ============================================================
   ACCORDION  —  track per-category state so we can rebuild on edit
   ============================================================ */
const accordion = document.getElementById("accordion");
const catState = categories.map((cat, i) => ({
  idx: i,
  section: null, toggle: null, drawer: null, inner: null,
  built: false
}));

categories.forEach((cat, i) => {
  const state = catState[i];
  const avgPct = cat.tasks.length
    ? Math.round(cat.tasks.reduce((s,t)=>s+t.pct,0) / cat.tasks.length)
    : 0;

  const section = document.createElement("div");
  section.className = "cat-section";

  const toggle = document.createElement("button");
  toggle.className = "cat-toggle";
  toggle.style.setProperty("--cat-color", cat.color);
  toggle.setAttribute("aria-expanded", "false");
  toggle.innerHTML = `
    <span class="swatch"></span>
    <span>${escapeHtml(cat.name)}</span>
    <span class="hint">${cat.tasks.length} task${cat.tasks.length===1?'':'s'} · avg ${avgPct}%</span>
    <svg class="chev" viewBox="0 0 16 16" fill="none"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  const drawer = document.createElement("div");
  drawer.className = "cat-drawer";
  const inner = document.createElement("div");
  inner.className = "cat-drawer-inner";
  drawer.appendChild(inner);

  toggle.addEventListener("click", () => {
    if(!state.built){
      inner.appendChild(buildCategoryGantt(state));
      state.built = true;
    }
    const opening = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", opening ? "true" : "false");
    drawer.classList.toggle("open", opening);
  });

  state.section = section;
  state.toggle = toggle;
  state.drawer = drawer;
  state.inner = inner;

  section.appendChild(toggle);
  section.appendChild(drawer);
  accordion.appendChild(section);
});

function updateToggleHint(state){
  const cat = categories[state.idx];
  const avg = cat.tasks.length
    ? Math.round(cat.tasks.reduce((s,t)=>s+t.pct,0) / cat.tasks.length)
    : 0;
  const hint = state.toggle.querySelector('.hint');
  if(hint) hint.textContent = `${cat.tasks.length} task${cat.tasks.length===1?'':'s'} · avg ${avg}%`;
}
function rebuildIfBuilt(state){
  if(!state) return;
  if(state.built){
    state.inner.innerHTML = '';
    state.inner.appendChild(buildCategoryGantt(state));
  }
  updateToggleHint(state);
}

/* ============================================================
   ROLES DRAWER
   ============================================================ */
const rolesGrid = document.getElementById("rolesGrid");
roles.forEach(r => {
  const card = document.createElement("div");
  card.className = "role-card";
  card.style.setProperty("--role-color", r.color);
  card.innerHTML = `<span class="num">${r.num}</span>
    <div class="name">${escapeHtml(r.name)}</div>
    ${r.tags.map(t=>`<span class="role-tag">${escapeHtml(t)}</span>`).join("")}`;
  rolesGrid.appendChild(card);
});

const rolesToggle = document.getElementById("rolesToggle");
const rolesDrawer = document.getElementById("rolesDrawer");
rolesToggle.addEventListener("click", () => {
  const opening = rolesToggle.getAttribute("aria-expanded") !== "true";
  rolesToggle.setAttribute("aria-expanded", opening ? "true" : "false");
  rolesDrawer.classList.toggle("open", opening);
});

/* ============================================================
   TASK MODAL  —  add / edit / delete
   ============================================================ */
const modalOverlay   = document.getElementById('modalOverlay');
const modalTitleText = document.getElementById('modalTitleText');
const modalCatDot   = document.getElementById('modalCatDot');
const fName  = document.getElementById('f-name');
const fOwner = document.getElementById('f-owner');
const fStart = document.getElementById('f-start');
const fEnd   = document.getElementById('f-end');
const fPct   = document.getElementById('f-pct');
const fCat   = document.getElementById('f-cat');
const fError = document.getElementById('f-error');
const modalDelete = document.getElementById('modalDelete');

let modalMode = null;       // 'add' | 'edit'
let modalEditCatIdx = -1;   // source category index (edit mode)
let modalEditTaskIdx = -1;  // source task index   (edit mode)

function populateCatSelect(){
  fCat.innerHTML = categories.map((c,i)=>
    `<option value="${i}">${escapeHtml(c.name)}</option>`).join('');
}
populateCatSelect();

function catColorOf(idx){
  // strip "var(--game)" -> actual CSS var (preserved as-is)
  return categories[idx].color;
}

function openModal(mode, catIdx, taskIdx){
  modalMode = mode;
  populateCatSelect();
  fError.textContent = '';
  const cat = categories[catIdx];
  modalCatDot.style.background = cat.color;

  if(mode === 'add'){
    modalTitleText.textContent = `Add Task · ${cat.name}`;
    fName.value = '';
    fOwner.value = '';
    fPct.value = 0;
    // default dates: today .. today+7d, normalised
    const now = new Date();
    const todayStr = normalizeDate(now);
    const wk = new Date(now.getTime() + 7*86400000);
    fStart.value = todayStr;
    fEnd.value   = normalizeDate(wk);
    fCat.value = String(catIdx);
    fCat.disabled = false;
    modalDelete.style.display = 'none';
    modalEditCatIdx = -1;
    modalEditTaskIdx = -1;
  } else {
    const task = cat.tasks[taskIdx];
    modalEditCatIdx = catIdx;
    modalEditTaskIdx = taskIdx;
    modalTitleText.textContent = `Edit Task · ${cat.name}`;
    fName.value  = task.untitled ? '' : task.name;
    fOwner.value = (task.owner === '—') ? '' : task.owner;
    fPct.value   = task.pct;
    fStart.value = normalizeDate(task.start);
    fEnd.value   = normalizeDate(task.end);
    fCat.value = String(catIdx);
    fCat.disabled = false;
    modalDelete.style.display = '';
  }
  modalOverlay.classList.add('open');
  modalOverlay.setAttribute('aria-hidden','false');
  setTimeout(()=> fName.focus(), 60);
}
function closeModal(){
  modalOverlay.classList.remove('open');
  modalOverlay.setAttribute('aria-hidden','true');
}

function saveModal(){
  const name  = fName.value.trim();
  const owner = fOwner.value.trim() || '—';
  const pctRaw = parseInt(fPct.value, 10);
  const pct   = isNaN(pctRaw) ? 0 : Math.max(0, Math.min(100, pctRaw));
  const start = fStart.value;
  const end   = fEnd.value;
  const newCatIdx = parseInt(fCat.value, 10);

  // ---- validation ----
  const errs = [];
  if(!name) errs.push('Task name is required.');
  if(!start) errs.push('Start date is required.');
  if(!end)   errs.push('End date is required.');
  if(start && end && new Date(start) > new Date(end)) errs.push('End date must be on or after start date.');
  if(isNaN(newCatIdx) || newCatIdx < 0 || newCatIdx >= categories.length) errs.push('Pick a valid category.');
  if(errs.length){
    fError.textContent = errs.join(' ');
    return;
  }

  const task = {
    name: name,
    owner: owner,
    pct: pct,
    start: start,
    end: end
  };

  if(modalMode === 'add'){
    categories[newCatIdx].tasks.push(task);
    persist();
    rebuildIfBuilt(catState[newCatIdx]);
  } else {
    const sameCat = (newCatIdx === modalEditCatIdx);
    if(sameCat){
      categories[modalEditCatIdx].tasks[modalEditTaskIdx] = task;
    } else {
      // moved to a different category
      categories[modalEditCatIdx].tasks.splice(modalEditTaskIdx, 1);
      categories[newCatIdx].tasks.push(task);
    }
    persist();
    rebuildIfBuilt(catState[modalEditCatIdx]);
    if(!sameCat) rebuildIfBuilt(catState[newCatIdx]);
  }
  flashSaved();
  closeModal();
}

function deleteTask(){
  if(modalMode !== 'edit') return;
  const t = categories[modalEditCatIdx].tasks[modalEditTaskIdx];
  const tName = (t && t.name) ? t.name : 'this task';
  if(!confirm(`Delete "${tName}" from ${categories[modalEditCatIdx].name}? This cannot be undone.`)) return;
  categories[modalEditCatIdx].tasks.splice(modalEditTaskIdx, 1);
  persist();
  rebuildIfBuilt(catState[modalEditCatIdx]);
  flashSaved();
  closeModal();
}

function flashSaved(){
  const note = document.getElementById('savedNote');
  if(!note) return;
  const prev = note.textContent;
  note.textContent = '✓ Saved.';
  note.style.color = 'var(--core)';
  setTimeout(()=>{ note.textContent = prev; note.style.color = ''; }, 1800);
}

/* ---- modal wiring ---- */
document.getElementById('modalSave').addEventListener('click', saveModal);
document.getElementById('modalCancel').addEventListener('click', closeModal);
document.getElementById('modalClose').addEventListener('click', closeModal);
modalDelete.addEventListener('click', deleteTask);
modalOverlay.addEventListener('click', (e)=>{ if(e.target === modalOverlay) closeModal(); });
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape' && modalOverlay.classList.contains('open')) closeModal();
  if(e.key === 'Enter' && modalOverlay.classList.contains('open')
     && (e.target === fName || e.target === fOwner || e.target === fPct)){
    e.preventDefault();
    saveModal();
  }
});

/* ---- reset all ---- */
document.getElementById('resetAllBtn').addEventListener('click', ()=>{
  if(!confirm('Reset ALL categories to the original dataset? Every edit you have made will be lost.')) return;
  categories = JSON.parse(JSON.stringify(DEFAULT_CATEGORIES));
  persist();
  // rebuild any category that was already expanded
  catState.forEach(state => {
    if(state.built){
      state.inner.innerHTML = '';
      state.inner.appendChild(buildCategoryGantt(state));
    }
    updateToggleHint(state);
  });
  populateCatSelect();
  flashSaved();
});
