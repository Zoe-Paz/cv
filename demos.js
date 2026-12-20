/* Demos del CV de Zoé Paz. Todos los datos son ficticios o sintéticos. */
{
"use strict";
const root=document.documentElement;
const lang=()=>root.lang==='en'?'en':'es';
const L=o=>o&&typeof o==='object'&&!Array.isArray(o)?o[lang()]:o;
const e=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const loc=()=>lang()==='en'?'en-US':'es-AR';
const fmt=(n,d=0)=>n.toLocaleString(loc(),{maximumFractionDigits:d,minimumFractionDigits:d});
const pct=(n,d=1)=>fmt(n*100,d)+'%';
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const T=(es,en)=>({es,en});

/* shared fictional organization */
const DIRS=[T('Operaciones','Operations'),T('Tecnología','Technology'),T('Comercial','Sales'),T('Finanzas','Finance'),T('Personas','People')];
const NOM=['Lucía','Martín','Sofía','Tomás','Valentina','Joaquín','Camila','Bruno','Julieta','Mateo','Agustina','Nicolás','Florencia','Ignacio','Micaela','Facundo','Carla','Diego','Rocío','Pablo'];
const APE=['Gómez','Fernández','López','Díaz','Romero','Sosa','Torres','Ruiz','Acosta','Benítez','Medina','Herrera','Suárez','Aguirre','Molina','Castro'];
const DAYS=[T('Lun','Mon'),T('Mar','Tue'),T('Mié','Wed'),T('Jue','Thu'),T('Vie','Fri')];

/* small UI helpers */
const kpis=a=>`<div class="kpis">${a.map(([v,l,c])=>`<div class="kpi ${c||''}"><b>${v}</b><span>${e(L(l))}</span></div>`).join('')}</div>`;
const panel=(t,body,cls='')=>`<div class="panel ${cls}"><h3>${e(L(t))}</h3>${body}</div>`;
const hbars=(rows,max,f=v=>fmt(v))=>`<div class="hb">${rows.map(([l,v,c])=>`<div class="hr"><span>${e(L(l))}</span><div class="hbar"><i style="width:${Math.max(1,v/max*100).toFixed(1)}%;${c?`background:var(--${c})`:''}"></i></div><b>${f(v)}</b></div>`).join('')}</div>`;
const table=(head,rows,cls='')=>`<div class="scroll"><table class="m ${cls}"><thead><tr>${head.map(h=>`<th>${e(L(h))}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>Array.isArray(c)?`<td class="${c[1]}">${c[0]}</td>`:`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const sel=(id,label,opts,val)=>`<label for="${id}"><span>${e(L(label))}</span><select id="${id}">${opts.map(([v,t])=>`<option value="${v}"${String(v)===String(val)?' selected':''}>${e(L(t))}</option>`).join('')}</select></label>`;
const note=t=>`<p class="dn">${e(L(t))}</p>`;
const cols=(ser,lbl,hi)=>{const mx=Math.max(...ser),mn=Math.min(...ser)*.95;return`<div class="cols">${ser.map((v,i)=>`<i style="height:${((v-mn)/(mx-mn||1)*88+12).toFixed(1)}%${hi&&hi(i)?';background:var(--co)':''}" title="${e(lbl(i))}: ${fmt(v,1)}"></i>`).join('')}</div>`};
const months=n=>{const now=new Date(),a=[];for(let i=n-1;i>=0;i--)a.push(new Date(now.getFullYear(),now.getMonth()-i,1));return a};
const mname=d=>d.toLocaleDateString(loc(),{month:'short',year:'2-digit'});

/* ---------- 1. Perfil 360 ---------- */
const P360=(()=>{const r=rng(7),pick=a=>a[Math.floor(r()*a.length)];
  const ger=[[T('Red','Network'),T('Campo','Field'),T('Logística','Logistics')],[T('Datos','Data'),T('Plataformas','Platforms'),T('Ciberseguridad','Cybersecurity')],[T('Ventas','Sales'),'Marketing',T('Atención','Customer care')],[T('Contabilidad','Accounting'),T('Control de Gestión','Management Control')],[T('Talento','Talent'),T('Compensaciones','Compensation'),'People Analytics']];
  const pue=[T('Analista','Analyst'),T('Analista Sr.','Sr. Analyst'),T('Especialista','Specialist'),T('Coordinador/a','Coordinator'),T('Jefe/a','Team lead'),T('Técnico/a','Technician'),T('Ejecutivo/a de cuentas','Account executive')];
  const mods=[T('Híbrido','Hybrid'),T('Híbrido','Hybrid'),T('Presencial','On-site'),T('Remoto','Remote')];
  const sedes=[T('Sede Centro','Downtown office'),T('Sede Norte','North office'),T('Sede Sur','South office')];
  const people=Array.from({length:60},(_,i)=>{const d=Math.floor(r()*5);return{leg:10200+i*7,n:pick(NOM)+' '+pick(APE),d,g:pick(ger[d]),p:pick(pue),mod:pick(mods),sede:pick(sedes),ant:1+Math.floor(r()*14)}});
  const md=months(24);
  const mov=[1850,920,1340,310,240].map(b0=>{let hc=b0;return md.map(()=>{const a=Math.round(hc*(.006+r()*.012)),b=Math.round(hc*(.005+r()*.013)),tp=Math.round(r()*8),tm=Math.round(r()*8);hc=hc+a-b+tp-tm;return{hc,a,b,tp,tm}})});
  const st={d:'',m:23,q:'',s:null};
  return{
  render(){
    const ds=st.d===''?[0,1,2,3,4]:[+st.d],mi=st.m;
    const sum=i=>ds.reduce((o,d)=>{const x=mov[d][i];o.hc+=x.hc;o.a+=x.a;o.b+=x.b;return o},{hc:0,a:0,b:0});
    const t=sum(mi),dl=t.hc-(mi?sum(mi-1).hc:t.hc);
    const sq=st.q.trim().toLowerCase();
    const found=people.filter(p=>(st.d===''||p.d===+st.d)&&(!sq||(p.n+' '+L(p.p)+' '+p.leg).toLowerCase().includes(sq))).slice(0,12);
    const p=people.find(x=>x.leg===st.s),F=lang()==='es'?['Puesto','Dirección','Gerencia','Modalidad','Edificio','Antigüedad','legajo','años']:['Role','Division','Department','Work mode','Office','Tenure','ID','years'];
    return `<div class="dbar">${sel('p_d',T('Dirección','Division'),[['',T('Todas','All')],...DIRS.map((d,i)=>[i,d])],st.d)}${sel('p_m',T('Mes','Month'),md.map((d,i)=>[i,mname(d)]),st.m)}</div>`+
    kpis([[fmt(t.hc),T('dotación activa','active headcount')],[fmt(t.a),T('altas del mes','hires this month'),'up'],[fmt(t.b),T('bajas del mes','exits this month'),'dn'],[(dl>=0?'+':'')+fmt(dl),T('variación vs. mes anterior','change vs. last month'),dl>=0?'up':'dn']])+
    `<div class="dgrid">`+panel(T('Evolución de dotación','Headcount trend'),cols(md.slice(0,mi+1).map((_,i)=>sum(i).hc),i=>mname(md[i]))+`<div class="axis"><span>${e(mname(md[0]))}</span><span>${e(mname(md[mi]))}</span></div>`)+
    panel(T('Buscar un perfil','Find a profile'),`<div class="dbar"><label for="p_q" style="flex:1"><span>${e(L(T('Legajo, nombre o puesto','Employee ID, name or role')))}</span><input id="p_q" type="search" autocomplete="off" value="${e(st.q)}" placeholder="${e(L(T('Ej.: analista, 10234','e.g. analyst, 10234')))}"></label></div><ul class="res">${found.length?found.map(x=>`<li><button type="button" data-l="${x.leg}" aria-pressed="${x.leg===st.s}">${e(x.n)} · ${x.leg}<small>${e(L(x.p))} · ${e(L(DIRS[x.d]))}</small></button></li>`).join(''):`<li class="dn">${e(L(T('Sin resultados.','No results.')))}</li>`}</ul>`+
      (p?`<div class="ficha"><b>${e(p.n)}</b> <span class="mu">· ${F[6]} ${p.leg}</span><dl><dt>${F[0]}</dt><dd>${e(L(p.p))}</dd><dt>${F[1]}</dt><dd>${e(L(DIRS[p.d]))}</dd><dt>${F[2]}</dt><dd>${e(L(p.g))}</dd><dt>${F[3]}</dt><dd>${e(L(p.mod))}</dd><dt>${F[4]}</dt><dd>${e(L(p.sede))}</dd><dt>${F[5]}</dt><dd>${p.ant} ${F[7]}</dd></dl></div>`:''))+`</div>`+
    panel(T('Movimientos por dirección','Movements by division'),table([T('Dirección','Division'),T('Dotación','Headcount'),T('Altas','Hires'),T('Bajas','Exits'),'TR+','TR−',T('Rotación','Turnover')],ds.map(d=>{const x=mov[d][mi];return[e(L(DIRS[d])),fmt(x.hc),[x.a,'p'],[x.b,'n'],x.tp,x.tm,pct(x.b/x.hc)]})),'mt');
  },
  bind(v,re){v.querySelector('#p_d').onchange=ev=>{st.d=ev.target.value;re()};v.querySelector('#p_m').onchange=ev=>{st.m=+ev.target.value;re()};
    const q=v.querySelector('#p_q');q.oninput=ev=>{st.q=ev.target.value;re();const n=v.querySelector('#p_q');n.focus();n.setSelectionRange(n.value.length,n.value.length)};
    v.querySelector('.res').onclick=ev=>{const b=ev.target.closest('button');if(b){st.s=+b.dataset.l;re()}}}
}})();

/* ---------- 2. Retiro voluntario ---------- */
const RV=(()=>{const r=rng(11);
  const rows=DIRS.map((d,i)=>{const c=[260,90,140,40,30][i],p=Math.round(c*(.35+r()*.3)),a=Math.round(p*(.6+r()*.3));return{d,c,p,a,pay:Array.from({length:a},()=>Math.round(8+r()*22))}});
  const st={d:''};
  return{render(){
    const R=st.d===''?rows:[rows[+st.d]];const s=R.reduce((o,x)=>({c:o.c+x.c,p:o.p+x.p,a:o.a+x.a}),{c:0,p:0,a:0});
    const pay=R.flatMap(x=>x.pay),buckets=[[8,12],[13,17],[18,22],[23,26],[27,30]].map(([a,b])=>[`${a}–${b}`,pay.filter(v=>v>=a&&v<=b).length]);
    const avg=pay.reduce((a,b)=>a+b,0)/(pay.length||1);
    return `<div class="dbar">${sel('r_d',T('Dirección','Division'),[['',T('Todas','All')],...DIRS.map((d,i)=>[i,d])],st.d)}</div>`+
    kpis([[fmt(s.c),T('convocados','invited')],[fmt(s.p),T('postulados','applied')],[fmt(s.a),T('aceptados','accepted'),'up'],[pct(s.a/s.c),T('adhesión sobre convocados','uptake over invited')]])+
    `<div class="dgrid">`+panel(T('Embudo del programa','Program funnel'),hbars([[T('Convocados','Invited'),s.c,'bl'],[T('Postulados','Applied'),s.p,'cy'],[T('Aceptados','Accepted'),s.a,'co']],s.c))+
    panel(T('Meses de repago por persona','Payback months per person'),hbars(buckets.map(([l,v])=>[l+' '+L(T('meses','months')),v]),Math.max(...buckets.map(b=>b[1]),1))+note(T(`Promedio: ${fmt(avg,1)} meses.`,`Average: ${fmt(avg,1)} months.`)))+`</div>`+
    panel(T('Detalle por dirección','Detail by division'),table([T('Dirección','Division'),T('Convocados','Invited'),T('Postulados','Applied'),T('Aceptados','Accepted'),T('Postulación','Application rate'),T('Aceptación','Acceptance rate')],R.map(x=>[e(L(x.d)),x.c,x.p,[x.a,'p'],pct(x.p/x.c),pct(x.a/x.p)])),'mt');
  },bind(v,re){v.querySelector('#r_d').onchange=ev=>{st.d=ev.target.value;re()}}}})();

/* ---------- 3. Gestión de dotación ---------- */
const GD=(()=>{const r=rng(23),md=months(12);
  const data=DIRS.map((d,i)=>({d,hc:[1850,920,1340,310,240][i],abs:md.map(()=>.025+r()*.045),prod:md.map(()=>88+r()*14),jui:Math.round(2+r()*14),prv:Math.round(r()*40)}));
  const st={d:'',k:'abs'};
  return{render(){
    const R=st.d===''?data:[data[+st.d]],hc=R.reduce((a,x)=>a+x.hc,0);
    const w=(f,i)=>R.reduce((a,x)=>a+x[f][i]*x.hc,0)/hc;
    const ser=md.map((_,i)=>st.k==='abs'?w('abs',i)*100:w('prod',i));
    const last=ser[ser.length-1];
    return `<div class="dbar">${sel('g_d',T('Dirección','Division'),[['',T('Todas','All')],...DIRS.map((d,i)=>[i,d])],st.d)}${sel('g_k',T('Indicador','Metric'),[['abs',T('Ausentismo %','Absenteeism %')],['prod',T('Productividad (índice)','Productivity (index)')]],st.k)}</div>`+
    kpis([[fmt(hc),T('dotación','headcount')],[pct(w('abs',11)),T('ausentismo del mes','absenteeism this month'),'dn'],[fmt(w('prod',11),1),T('índice de productividad (base 100)','productivity index (base 100)'),'up'],[fmt(R.reduce((a,x)=>a+x.jui,0)),T('juicios laborales activos','active labor claims')]])+
    `<div class="dgrid">`+panel(st.k==='abs'?T('Ausentismo mensual (%)','Monthly absenteeism (%)'):T('Productividad mensual (índice)','Monthly productivity (index)'),cols(ser,i=>mname(md[i]),i=>st.k==='abs'&&ser[i]>5)+`<div class="axis"><span>${e(mname(md[0]))}</span><span>${e(fmt(last,1))}${st.k==='abs'?'%':''}</span></div>`+(st.k==='abs'?note(T('En naranja, los meses por encima del 5%.','Months above 5% in orange.')):''))+
    panel(T('Disponibilidad de PRV por dirección','PRV availability by division'),hbars(R.map(x=>[x.d,x.prv]),Math.max(...R.map(x=>x.prv),1)))+`</div>`+
    panel(T('Cuadro de gestión','Management scorecard'),table([T('Dirección','Division'),T('Dotación','Headcount'),T('Ausentismo','Absenteeism'),T('Productividad','Productivity'),T('Juicios','Claims'),'PRV'],R.map(x=>[e(L(x.d)),fmt(x.hc),[pct(x.abs[11]),x.abs[11]>.05?'n':''],fmt(x.prod[11],1),x.jui,x.prv])),'mt');
  },bind(v,re){v.querySelector('#g_d').onchange=ev=>{st.d=ev.target.value;re()};v.querySelector('#g_k').onchange=ev=>{st.k=ev.target.value;re()}}}})();

/* ---------- 4. Presencialidad ---------- */
const PR=(()=>{
  const bld=[{n:T('Sede Centro','Downtown office'),cap:320,teams:[['Red',140],['Logística',90],['Ventas',120],['Marketing',60],['Datos',70]]},{n:T('Sede Norte','North office'),cap:180,teams:[['Plataformas',80],['Ciberseguridad',50],['Atención',110],['Talento',40]]}];
  const pairs=[[0,2],[1,3],[0,3],[1,4],[2,4]];
  const st={b:0,p:40};
  return{render(){
    const b=bld[st.b],days=st.p/100*5,occ=[0,0,0,0,0],asg=[];
    b.teams.slice().sort((x,y)=>y[1]-x[1]).forEach(([t,n])=>{const k=Math.max(1,Math.round(days));
      let best=null,bv=1e9;for(const pr of pairs){const ds=k<=2?pr.slice(0,k):[...new Set([...pr,...[0,1,2,3,4].sort((a,c)=>occ[a]-occ[c])])].slice(0,k);const v=Math.max(...ds.map(d=>occ[d]+n));if(v<bv){bv=v;best=ds}}
      best.forEach(d=>occ[d]+=n);asg.push([t,n,best.sort()])});
    const mx=Math.max(...occ,b.cap),over=occ.filter(o=>o>b.cap).length;
    return `<div class="dbar">${sel('s_b',T('Edificio','Office'),bld.map((x,i)=>[i,x.n]),st.b)}<label for="s_p"><span>${e(L(T('Presencialidad','On-site share')))}: <b>${st.p}%</b></span><input id="s_p" type="range" min="20" max="100" step="20" value="${st.p}"></label></div>`+
    kpis([[fmt(b.teams.reduce((a,t)=>a+t[1],0)),T('personas asignadas','people assigned')],[fmt(b.cap),T('puestos disponibles','available desks')],[fmt(Math.max(...occ)),T('pico de ocupación diaria','peak daily occupancy'),over?'dn':'up'],[over?fmt(over):'0',T('días sobre capacidad','days over capacity'),over?'dn':'up']])+
    `<div class="dgrid">`+panel(T('Ocupación por día vs. capacidad','Occupancy per day vs. capacity'),`<div class="week">${occ.map((o,i)=>`<div><div class="wcol"><i style="height:${(o/mx*100).toFixed(1)}%;${o>b.cap?'background:var(--co)':''}"></i><s style="bottom:${(b.cap/mx*100).toFixed(1)}%"></s></div><b>${fmt(o)}</b><span>${e(L(DAYS[i]))}</span></div>`).join('')}</div>`+note(T('La línea marca la capacidad del edificio.','The line marks the office capacity.')))+
    panel(T('Días sugeridos por equipo ("vecindarios")','Suggested days per team ("neighborhoods")'),table([T('Equipo','Team'),T('Personas','People'),T('Días','Days')],asg.map(([t,n,ds])=>[e(t),n,e(ds.map(d=>L(DAYS[d])).join(' · '))])))+`</div>`+
    note(T('El modelo reparte los días de cada equipo para que el pico de ocupación quede lo más bajo posible.','The model spreads each team’s days so peak occupancy stays as low as possible.'));
  },bind(v,re){v.querySelector('#s_b').onchange=ev=>{st.b=+ev.target.value;re()};v.querySelector('#s_p').oninput=ev=>{st.p=+ev.target.value;re();v.querySelector('#s_p').focus()}}}})();

/* ---------- 5. Auditoría de terceros ---------- */
const AU=(()=>{
  const f=[[T('CUIL','Tax ID'),.004,.011,0],[T('Empresa contratista','Contractor company'),.037,.002,0],[T('Estado','Status'),0,.008,0],[T('Región','Region'),.081,.026,0],[T('Provincia','Province'),.064,.019,0],[T('Fecha de alta','Start date'),.012,.004,0],[T('Gerencia responsable','Owning department'),.045,.0,0]];
  const st={fix:false};
  return{render(){
    const raw=52310,act=9870,dup=1240,fx=st.fix;
    const rows=f.map(([n,nu,inv])=>{const a=fx?nu*.08:nu,b=fx?inv*.1:inv,ok=1-a-b;return[e(L(n)),[pct(ok),ok>.97?'p':'n'],pct(a),pct(b)]});
    const score=f.reduce((s,[_,nu,inv])=>s+(1-(fx?nu*.08:nu)-(fx?inv*.1:inv)),0)/f.length;
    return `<div class="dbar"><button type="button" class="btn${fx?'':' f'}" id="a_fix">${e(L(fx?T('Ver datos originales','Show original data'):T('Aplicar correcciones','Apply fixes')))}</button></div>`+
    kpis([[pct(score),T('calidad promedio de campos','average field quality'),score>.97?'up':'dn'],[fmt(fx?act:raw),T('headcount reportado','reported headcount'),fx?'up':'dn'],[fmt(fx?0:dup),T('claves duplicadas por join','duplicate keys from join'),fx?'up':'dn'],[fx?'0':'3',T('filtros de negocio faltantes','missing business filters'),fx?'up':'dn']])+
    `<div class="dgrid">`+panel(T('Calidad por campo','Quality by field'),table([T('Campo','Field'),T('Completo y válido','Complete and valid'),T('Nulos','Nulls'),T('Inválidos','Invalid')],rows))+
    panel(T('Qué se corrige','What gets fixed'),`<ol class="ol">${[T('El join entre la base mensual y el maestro de contratistas usaba una clave no única y multiplicaba filas.','The join between the monthly table and the contractor master used a non-unique key and multiplied rows.'),T('Faltaba filtrar por estado "activo": el headcount incluía bajas históricas.','The "active" status filter was missing: headcount included historical exits.'),T('Región y provincia vacías se completan desde la tabla maestra de localidades.','Empty region and province are filled from the location master table.'),T('Cada corrección queda documentada como regla para el modelo de Looker.','Each fix is documented as a rule for the Looker model.')].map(t=>`<li>${e(L(t))}</li>`).join('')}</ol>`)+`</div>`;
  },bind(v,re){v.querySelector('#a_fix').onclick=()=>{st.fix=!st.fix;re()}}}})();

/* ---------- 6. Normalización geográfica ---------- */
const GE=(()=>{
  const raw=[['CABA',412,'CABA','AMBA'],['Capital Federal',388,'CABA','AMBA'],['C.A.B.A.',97,'CABA','AMBA'],['Ciudad de Bs As',54,'CABA','AMBA'],['La Plata',143,'La Plata','PBA Centro'],['LA PLATA ',38,'La Plata','PBA Centro'],['Mar del Plata',121,'Mar del Plata','PBA Costa'],['Mar del plata',22,'Mar del Plata','PBA Costa'],['Cordoba',176,'Córdoba','Mediterránea'],['Córdoba',201,'Córdoba','Mediterránea'],['Rosario',189,'Rosario','Litoral'],['Rosario (SF)',17,'Rosario','Litoral'],['Mendoza',133,'Mendoza','Cuyo'],['Mza',12,'Mendoza','Cuyo'],['Salta',88,'Salta','NOA'],['Neuquen',64,'Neuquén','Patagonia'],['Neuquén',41,'Neuquén','Patagonia'],['Montevideo',29,'Montevideo','Internacional']];
  const st={n:false};
  return{render(){
    const n=st.n,variants=n?new Set(raw.map(x=>x[2])).size:raw.length;
    const reg={};raw.forEach(x=>{reg[x[3]]=(reg[x[3]]||0)+x[1]});
    const rr=Object.entries(reg).sort((a,b)=>b[1]-a[1]);
    return `<div class="dbar"><button type="button" class="btn${n?'':' f'}" id="n_go">${e(L(n?T('Ver valores originales','Show raw values'):T('Normalizar','Normalize')))}</button></div>`+
    kpis([[fmt(variants),T('valores distintos de localidad','distinct location values'),n?'up':'dn'],[n?'0':'5',T('registros sin región','records without region'),n?'up':'dn'],['10',T('años de bases procesadas','years of data processed')],[fmt(Object.keys(reg).length),T('regiones en la tabla maestra','regions in the master table')]])+
    `<div class="dgrid">`+panel(n?T('Valor original → valor normalizado','Raw value → normalized value'):T('Valores originales','Raw values'),table(n?[T('Original','Raw'),T('Normalizado','Normalized'),T('Región','Region'),T('Registros','Records')]:[T('Original','Raw'),T('Registros','Records')],raw.map(x=>n?[`<code>${e(x[0])}</code>`,[e(x[2]),'p'],e(x[3]),x[1]]:[`<code>${e(x[0])}</code>`,x[1]])))+
    panel(T('Registros por región','Records by region'),n?hbars(rr,rr[0][1]):note(T('Normalizá para ver la distribución por región.','Normalize to see the distribution by region.')))+`</div>`;
  },bind(v,re){v.querySelector('#n_go').onclick=()=>{st.n=!st.n;re()}}}})();

/* ---------- 7. Pipeline SAP -> Snowflake ---------- */
const PI=(()=>{let seed=31;
  const ents=[T('Empleados','Employees'),T('Altas y bajas','Hires and exits'),T('Licencias','Leaves'),T('Estructura organizativa','Org structure'),T('Puestos','Positions')];
  const base=[10840,612,3270,1450,2890];
  let run=null;
  const exec=()=>{const r=rng(seed++);run=ents.map((n,i)=>{const s=base[i]+Math.round(r()*40),bad=r()<.25,t=bad?s-Math.round(1+r()*30):s;return{n,s,t}})};
  exec();
  return{render(){
    const ok=run.filter(x=>x.s===x.t).length,steps=[['SAP',T('Extracción de transacciones','Transaction extract')],['Azure',T('Zona de aterrizaje','Landing zone')],['Snowflake',T('Staging y modelo','Staging and model')],['Power BI',T('Tableros','Dashboards')]];
    return `<div class="dbar"><button type="button" class="btn f" id="x_run">${e(L(T('Ejecutar carga y conciliación','Run load and reconciliation')))}</button></div>`+
    `<div class="pipe">${steps.map(([n,d],i)=>`<div class="${i===3&&ok<run.length?'warn':''}"><b>${n}</b><span>${e(L(d))}</span></div>`).join('')}</div>`+
    kpis([[`${ok}/${run.length}`,T('entidades conciliadas','entities reconciled'),ok===run.length?'up':'dn'],[fmt(run.reduce((a,x)=>a+x.s,0)),T('filas en origen','source rows')],[fmt(run.reduce((a,x)=>a+x.s-x.t,0)),T('filas faltantes en destino','rows missing in target'),ok===run.length?'up':'dn'],[ok===run.length?L(T('Publicar','Publish')):L(T('Revisar','Review')),T('estado del refresh','refresh status'),ok===run.length?'up':'dn']])+
    panel(T('Conciliación origen vs. destino','Source vs. target reconciliation'),table([T('Entidad','Entity'),'SAP','Snowflake',T('Diferencia','Difference'),T('Control','Check')],run.map(x=>[e(L(x.n)),fmt(x.s),fmt(x.t),[fmt(x.t-x.s),x.s===x.t?'':'n'],[x.s===x.t?'OK':L(T('Revisar','Review')),x.s===x.t?'p':'n']])))+
    note(T('Si una entidad no concilia, el refresh de los tableros se frena hasta revisarla.','If an entity does not reconcile, the dashboard refresh is held until it is reviewed.'));
  },bind(v,re){v.querySelector('#x_run').onclick=()=>{exec();re()}}}})();

/* ---------- 8. Rotación, desempeño y riesgo (modelo) ---------- */
const RK=(()=>{const r=rng(97),N=900;
  const gauss=()=>{let u=0,v=0;while(!u)u=r();while(!v)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
  const FE=[T('Antigüedad (años)','Tenure (years)'),T('Desempeño (1 a 5)','Performance (1 to 5)'),T('Promoción en 2 años','Promoted in last 2 years'),T('Horas extra por semana','Overtime hours per week'),T('Cambio de líder este año','Manager change this year'),T('Trabajo remoto','Remote work')];
  const people=Array.from({length:N},(_,i)=>{const ten=Math.min(20,Math.max(.2,Math.exp(1.1+.8*gauss()))),perf=Math.min(5,Math.max(1,Math.round(3.2+gauss()))),pro=r()<.22?1:0,ot=Math.max(0,Math.round(4+4*gauss())),mc=r()<.3?1:0,rem=r()<.35?1:0,pot=Math.min(3,Math.max(1,Math.round(2+.8*gauss()+(perf-3)*.3)));
    const z=-1.2-.16*ten+.15*(perf-3)-1.0*pro+.11*ot+.75*mc-.35*rem;
    return{n:NOM[i%NOM.length]+' '+APE[(i*7)%APE.length],d:i%5,x:[ten,perf,pro,ot,mc,rem],pot,left:r()<1/(1+Math.exp(-z))?1:0}});
  /* fit logistic regression (standardized features, gradient descent) */
  const k=6,mu=Array(k).fill(0),sd=Array(k).fill(0);
  people.forEach(p=>p.x.forEach((v,j)=>mu[j]+=v/N));people.forEach(p=>p.x.forEach((v,j)=>sd[j]+=(v-mu[j])**2/N));for(let j=0;j<k;j++)sd[j]=Math.sqrt(sd[j])||1;
  const Z=people.map(p=>p.x.map((v,j)=>(v-mu[j])/sd[j]));let w=Array(k).fill(0),b=0;
  for(let it=0;it<600;it++){const gw=Array(k).fill(0);let gb=0;Z.forEach((z,i)=>{const pr=1/(1+Math.exp(-(b+z.reduce((a,v,j)=>a+v*w[j],0)))),er=pr-people[i].left;gb+=er/N;z.forEach((v,j)=>gw[j]+=er*v/N)});b-=.5*gb;w=w.map((v,j)=>v-.5*(gw[j]+.001*v))}
  const prob=x=>1/(1+Math.exp(-(b+x.reduce((a,v,j)=>a+(v-mu[j])/sd[j]*w[j],0))));
  people.forEach(p=>p.p=prob(p.x));
  /* AUC on all data */
  const pos=people.filter(p=>p.left),neg=people.filter(p=>!p.left);let c=0;pos.forEach(a=>neg.forEach(n=>{c+=a.p>n.p?1:a.p===n.p?.5:0}));const auc=c/(pos.length*neg.length);
  const st={v:0,x:[2,3,0,8,1,0]};
  return{render(){
    const view=st.v,rate=pos.length/N;
    const tb=[[0,1],[1,3],[3,6],[6,10],[10,99]].map(([a,z],i)=>{const g=people.filter(p=>p.x[0]>=a&&p.x[0]<z);return[[ '<1','1–3','3–6','6–10','10+'][i]+' '+L(T('años','yrs')),g.filter(p=>p.left).length/(g.length||1)]});
    const pb=[1,2,3,4,5].map(v=>{const g=people.filter(p=>p.x[1]===v);return[L(T('Desempeño ','Rating '))+v,g.filter(p=>p.left).length/(g.length||1)]});
    const nb=[];for(let pt=3;pt>=1;pt--)for(let pf=1;pf<=3;pf++){const g=people.filter(p=>p.pot===pt&&(p.x[1]<=2?1:p.x[1]===3?2:3)===pf);nb.push([g.length,g.filter(p=>p.left).length/(g.length||1)])}
    const tabs=`<div class="tabs sm" id="k_v">${[T('Rotación','Turnover'),T('Desempeño y 9-box','Performance and 9-box'),T('Modelo de riesgo','Risk model')].map((t,i)=>`<button type="button" data-v="${i}" aria-pressed="${i===view}">${e(L(t))}</button>`).join('')}</div>`;
    const head=kpis([[fmt(N),T('personas en la muestra sintética','people in the synthetic sample')],[pct(rate),T('rotación anual','annual turnover'),'dn'],[fmt(auc,2),T('AUC del modelo','model AUC'),'up'],[fmt(people.filter(p=>p.p>.4&&!p.left).length),T('activos con riesgo alto (>40%)','active staff at high risk (>40%)'),'dn']]);
    let body='';
    if(view===0)body=`<div class="dgrid">`+panel(T('Rotación por antigüedad','Turnover by tenure'),hbars(tb,Math.max(...tb.map(t=>t[1])),v=>pct(v)))+panel(T('Rotación por desempeño','Turnover by performance'),hbars(pb,Math.max(...pb.map(t=>t[1])),v=>pct(v)))+`</div>`+note(T('La salida se concentra en el primer año y en quienes no tuvieron promoción.','Exits concentrate in the first year and among people without a promotion.'));
    if(view===1)body=`<div class="dgrid">`+panel(T('Matriz 9-box: personas y % de salida','9-box grid: people and exit %'),`<div class="nine"><span class="yl">${e(L(T('Potencial','Potential')))} ↑</span>${nb.map(([n,lr],i)=>`<div style="--a:${(.12+lr*1.6).toFixed(2)}"><b>${n}</b><span>${pct(lr,0)}</span></div>`).join('')}<span class="xl">${e(L(T('Desempeño','Performance')))} →</span></div>`+note(T('Más intenso = mayor % de salida.','Stronger color = higher exit %.')))+
      panel(T('Distribución de desempeño','Performance distribution'),hbars([1,2,3,4,5].map(v=>[L(T('Desempeño ','Rating '))+v,people.filter(p=>p.x[1]===v).length]),Math.max(...[1,2,3,4,5].map(v=>people.filter(p=>p.x[1]===v).length))))+`</div>`;
    if(view===2){const pr=prob(st.x),or=w.map((v,j)=>[FE[j],Math.exp(v)]),top=people.filter(p=>!p.left).sort((a,z)=>z.p-a.p).slice(0,8);
      body=`<div class="dgrid">`+panel(T('Simulá un perfil','Simulate a profile'),`<div class="sim">${FE.map((f,j)=>{const bin=j===2||j===4||j===5,mx=[15,5,1,20,1,1][j],mn=[0,1,0,0,0,0][j];return bin?`<label class="chk"><input type="checkbox" id="k_${j}"${st.x[j]?' checked':''}> ${e(L(f))}</label>`:`<label for="k_${j}"><span>${e(L(f))}: <b>${st.x[j]}</b></span><input type="range" id="k_${j}" min="${mn}" max="${mx}" step="1" value="${st.x[j]}"></label>`}).join('')}</div><div class="gauge"><i style="width:${(pr*100).toFixed(1)}%;background:var(--${pr>.4?'co':pr>.2?'bl':'cy'})"></i></div><p class="big">${pct(pr)} <span>${e(L(T('probabilidad estimada de salida en 12 meses','estimated probability of leaving within 12 months')))}</span></p>`)+
      panel(T('Qué pesa en el modelo (odds ratio)','What drives the model (odds ratio)'),`<div class="hb">${or.map(([f,o])=>`<div class="hr"><span>${e(L(f))}</span><div class="hbar ctr"><i style="${o>=1?'left:50%':'right:50%'};width:${Math.min(50,Math.abs(Math.log(o))*45).toFixed(1)}%;background:var(--${o>=1?'co':'cy'})"></i></div><b>×${fmt(o,2)}</b></div>`).join('')}</div>`+note(T('Más de ×1 sube el riesgo; menos de ×1 lo baja. Efecto de un desvío estándar.','Above ×1 raises risk; below ×1 lowers it. Effect of one standard deviation.')))+`</div>`+
      panel(T('Personas activas con mayor riesgo','Active staff with the highest risk'),table([T('Nombre','Name'),T('Dirección','Division'),T('Antigüedad','Tenure'),T('Desempeño','Performance'),T('Riesgo','Risk')],top.map(p=>[e(p.n),e(L(DIRS[p.d])),fmt(p.x[0],1),p.x[1],[pct(p.p),'n']])),'mt')+
      note(T('Regresión logística entrenada en el navegador sobre datos sintéticos. Es una demo: un modelo real se valida con datos fuera de muestra y se usa para conversaciones de retención, no para decisiones individuales automáticas.','Logistic regression trained in the browser on synthetic data. It is a demo: a real model is validated on held-out data and used to guide retention conversations, not automated individual decisions.'))}
    return tabs+head+body;
  },bind(v,re){v.querySelector('#k_v').onclick=ev=>{const b=ev.target.closest('button');if(b){st.v=+b.dataset.v;re()}};
    if(st.v===2)for(let j=0;j<6;j++){const el=v.querySelector('#k_'+j);el.oninput=el.onchange=()=>{st.x[j]=el.type==='checkbox'?(el.checked?1:0):+el.value;re();const n=v.querySelector('#k_'+j);if(n)n.focus()}}}}})();

/* ---------- 9. Clima y bienestar ---------- */
const CL=(()=>{const r=rng(91),Q=['Q1','Q2','Q3','Q4'].map(q=>q+' '+new Date().getFullYear());
  const DIM=[T('Carga de trabajo','Workload'),T('Liderazgo','Leadership'),T('Reconocimiento','Recognition'),T('Equilibrio vida-trabajo','Work-life balance'),T('Desarrollo','Growth')];
  const prof=[{he:9,ab:5.8,b:-.5},{he:6,ab:3.9,b:.1},{he:7,ab:4.6,b:-.2},{he:4,ab:3.1,b:.3},{he:3,ab:2.7,b:.45}];
  const data=DIRS.map((_,d)=>Q.map((_,q)=>{const p=prof[d],drift=(q-1.5)*(d===0?-.12:.05),he=Math.max(1,p.he+(r()-.5)*2-(d===0?0:q*.2)),
    dims=DIM.map((_,k)=>Math.min(4.8,Math.max(1.8,3.4+p.b+drift+(k===0||k===3?-(he-5)*.09:0)+(r()-.5)*.4))),
    eng=dims.reduce((a,x)=>a+x,0)/dims.length,prom=Math.min(.6,Math.max(.1,(eng-2.6)*.35+r()*.05)),det=Math.min(.6,Math.max(.08,(3.9-eng)*.3+r()*.05)),
    burn=Math.min(.45,Math.max(.04,.05+(he-3)*.028+(3.6-eng)*.08+(r()-.5)*.03));
    return{he,ab:p.ab+(he-p.he)*.25+(r()-.5)*.5,dims,eng,enps:Math.round((prom-det)*100),part:.62+r()*.25,burn}}));
  const st={d:'',q:3};
  const agg=(ds,q)=>{const n=ds.length,a=k=>ds.reduce((s,d)=>s+data[d][q][k],0)/n;return{enps:a('enps'),eng:a('eng'),part:a('part'),burn:a('burn'),he:a('he'),ab:a('ab'),dims:DIM.map((_,k)=>ds.reduce((s,d)=>s+data[d][q].dims[k],0)/n)}};
  return{render(){const ds=st.d===''?[0,1,2,3,4]:[+st.d],t=agg(ds,st.q),pv=st.q?agg(ds,st.q-1):t,dl=t.enps-pv.enps;
    const ser=Q.map((_,q)=>agg(ds,q).enps);
    return`<div class="dbar">`+sel('c_d',T('Dirección','Division'),[['',T('Todas','All')],...DIRS.map((x,i)=>[i,x])],st.d)+sel('c_q',T('Encuesta','Survey'),Q.map((x,i)=>[i,x]),st.q)+`</div>`+
    kpis([[(t.enps>0?'+':'')+fmt(t.enps),T('eNPS','eNPS'),t.enps>=10?'up':'dn'],[fmt(t.eng,2),T('índice de clima (1 a 5)','engagement index (1 to 5)')],[pct(t.part,0),T('participación en la encuesta','survey response rate')],[pct(t.burn),T('personas con riesgo alto de burnout','people at high burnout risk'),t.burn>.15?'dn':'up']])+
    `<div class="dgrid">`+panel(T('eNPS por dirección','eNPS by division'),`<div class="hb">${DIRS.map((x,d)=>{const v=data[d][st.q].enps;return`<div class="hr"><span>${e(L(x))}</span><div class="hbar ctr"><i style="${v>=0?'left:50%':'right:50%'};width:${Math.min(50,Math.abs(v)*.9).toFixed(1)}%;background:var(--${v>=0?'cy':'co'})"></i></div><b>${v>0?'+':''}${fmt(v)}</b></div>`}).join('')}</div>`+note(T('eNPS = % promotores menos % detractores. Va de −100 a +100.','eNPS = % promoters minus % detractors. Ranges from −100 to +100.')))+
    panel(T('Dimensiones del clima (1 a 5)','Engagement drivers (1 to 5)'),hbars(DIM.map((x,k)=>[x,t.dims[k],t.dims[k]<3?'co':'']),5,v=>fmt(v,1))+note(T('En naranja, dimensiones por debajo de 3.','Orange: drivers below 3.')))+`</div>`+
    `<div class="dgrid">`+panel(T('Evolución del eNPS','eNPS trend'),`<div class="hb">${ser.map((v,q)=>`<div class="hr"><span>${e(Q[q])}</span><div class="hbar ctr"><i style="${v>=0?'left:50%':'right:50%'};width:${Math.min(50,Math.abs(v)*.9).toFixed(1)}%;background:var(--${q===st.q?'cy':'bl'})"></i></div><b>${v>0?'+':''}${fmt(v)}</b></div>`).join('')}</div>`+note(T(`${dl>=0?'+':''}${fmt(dl)} puntos vs. la encuesta anterior. Resaltada, la encuesta elegida.`,`${dl>=0?'+':''}${fmt(dl)} points vs. the previous survey. Highlighted: the selected survey.`)))+
    panel(T('Burnout vs. horas extra y ausentismo','Burnout vs. overtime and absenteeism'),table([T('Dirección','Division'),T('Horas extra/sem.','Overtime/wk'),T('Ausentismo','Absenteeism'),T('Riesgo burnout','Burnout risk')],DIRS.map((x,d)=>{const z=data[d][st.q];return[e(L(x)),fmt(z.he,1),fmt(z.ab,1)+'%',[pct(z.burn),z.burn>.15?'n':'p']]}),'mt')+note(T('Donde suben las horas extra suben también el ausentismo y el riesgo de burnout: es la señal para hablar con esos equipos.','Where overtime rises, absenteeism and burnout risk rise too: that is the signal to talk with those teams.')))+`</div>`+
    note(T('Datos ficticios. En una encuesta real las respuestas son anónimas y se reportan solo grupos de 5 personas o más.','Fictional data. In a real survey answers are anonymous and only groups of 5 or more people are reported.'));
  },bind(v,re){v.querySelector('#c_d').onchange=ev=>{st.d=ev.target.value;re()};v.querySelector('#c_q').onchange=ev=>{st.q=+ev.target.value;re()}}}})();

const DEMOS={perfil:P360,rv:RV,dotacion:GD,presencialidad:PR,auditoria:AU,geo:GE,pipeline:PI,riesgo:RK,clima:CL};
const TITLES={perfil:T('Perfil 360°','360° Profile'),rv:T('Retiro Voluntario','Voluntary Retirement'),dotacion:T('Gestión de dotación','Headcount management'),presencialidad:T('Presencialidad','On-site planning'),auditoria:T('Auditoría de datos','Data audit'),geo:T('Normalización geográfica','Geo standardization'),pipeline:T('SAP → Snowflake','SAP → Snowflake'),riesgo:T('Rotación y riesgo','Turnover and risk'),clima:T('Clima y bienestar','Engagement and wellbeing')};
let cur='riesgo';
const tabsEl=document.getElementById('dtabs'),view=document.getElementById('dview');
const draw=()=>{const d=DEMOS[cur];view.innerHTML=d.render();d.bind(view,draw)};
const renderAll=()=>{tabsEl.innerHTML=Object.keys(DEMOS).map(k=>`<button type="button" data-d="${k}" aria-pressed="${k===cur}">${e(L(TITLES[k]))}</button>`).join('');draw()};
const open=(k,scroll)=>{if(!DEMOS[k])return;cur=k;renderAll();if(scroll){document.getElementById('demo').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});try{history.replaceState(null,'','#demo-'+k)}catch(err){}}};
tabsEl.addEventListener('click',ev=>{const b=ev.target.closest('button');if(b)open(b.dataset.d,false)});
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-demo]');if(b){ev.preventDefault();open(b.dataset.demo,true)}});
window.cvDemos={render:renderAll,open};
const h=location.hash.match(/^#demo-(\w+)$/);if(h&&DEMOS[h[1]])cur=h[1];
renderAll();
if(h)setTimeout(()=>document.getElementById('demo').scrollIntoView(),50);
}
