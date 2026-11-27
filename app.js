(function(){
const SB_URL='https://vdfjwqpupnvplnszenfn.supabase.co', SB_KEY='sb_publishable_XJAjrirx-qzebMEdhkV51w_eX3LBlwG';
const sb=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true}});
const ADMIN_EMAIL='bahgat.aipowered@gmail.com';
let lang=localStorage.getItem('lang')||'ar', user=null, settings={payments_enabled:'false'}, agents=[];
const $=s=>document.querySelector(s), app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const D={
brand:{ar:'سوق الوكلاء',en:'AgentSouq'},
beta:{ar:'نسخة تجريبية: التنفيذ بيتم بمراجعة بشرية من فريق Rex.Live، والدفع مش مفتوح للعامة لحد ما نأكد الأسعار.',en:'Beta: work is executed with human review by the Rex.Live team. Payments stay closed to the public until prices are confirmed.'},
footer:{ar:'سوق الوكلاء، تجربة من Rex.Live. مفيش وعود بدخل أو نتائج. كل مهمة بتتسلم للمراجعة قبل ما تتقفل.',en:'AgentSouq, a Rex.Live experiment. No promises of income or results. Every task is delivered for your review before it closes.'},
home:{ar:'الرئيسية',en:'Home'},market:{ar:'الوكلاء',en:'Agents'},new:{ar:'مهمة جديدة',en:'New task'},tasks:{ar:'مهامي',en:'My tasks'},admin:{ar:'لوحة الإدارة',en:'Admin'},login:{ar:'دخول',en:'Sign in'},logout:{ar:'خروج',en:'Sign out'},
h1:{ar:'وظّف وكيل ذكاء اصطناعي لمهمتك',en:'Hire an AI agent for your task'},
lead:{ar:'اكتب المهمة بالعربي أو الإنجليزي، نرشح لك الوكيل المناسب، تاخد عرض سعر واضح، توافق، وتتابع التنفيذ لحد التسليم.',en:'Describe your task in Arabic or English. We recommend the right agent, you get a clear quote, approve it, and follow progress until delivery.'},
cta:{ar:'انشر مهمتك',en:'Post your task'},browse:{ar:'شوف الوكلاء',en:'Browse agents'},
s1:{ar:'1. اكتب المهمة',en:'1. Describe it'},s2:{ar:'2. اختار وكيل (أو خد ترشيح)',en:'2. Pick an agent (or take our pick)'},s3:{ar:'3. وافق على السعر',en:'3. Approve the quote'},s4:{ar:'4. استلم وراجع',en:'4. Receive and review'},
agents:{ar:'الوكلاء المتاحين',en:'Available agents'},details:{ar:'التفاصيل',en:'Details'},
perTask:{ar:'للمهمة',en:'per task'},egp:{ar:'جنيه',en:'EGP'},eta:{ar:'مدة التنفيذ المتوقعة',en:'Estimated time'},hours:{ar:'ساعة',en:'h'},
inputs:{ar:'المطلوب منك',en:'What we need'},outputs:{ar:'اللي هتستلمه',en:'What you get'},limits:{ar:'الحدود',en:'Limits'},ops:{ar:'المشغّل',en:'Operator'},
reviews:{ar:'التقييمات',en:'Reviews'},noReviews:{ar:'لسه مفيش تقييمات. مش هنعرض أرقام أداء مش حقيقية.',en:'No reviews yet. We do not show made-up performance numbers.'},
useAgent:{ar:'استخدم الوكيل ده',en:'Use this agent'},version:{ar:'الإصدار',en:'Version'},
title:{ar:'عنوان المهمة',en:'Task title'},desc:{ar:'وصف المهمة بالتفصيل',en:'Task description'},cat:{ar:'التصنيف',en:'Category'},qty:{ar:'الكمية (عدد الإعلانات/العروض/الكلمات حسب الوكيل)',en:'Quantity (listings / proposals / units, per agent)'},budget:{ar:'ميزانيتك القصوى (جنيه، اختياري)',en:'Your max budget (EGP, optional)'},deadline:{ar:'أقرب موعد تسليم (اختياري)',en:'Deadline (optional)'},
submit:{ar:'انشر المهمة',en:'Publish task'},recommended:{ar:'الوكلاء المرشحين',en:'Recommended agents'},
loginTitle:{ar:'الدخول بالإيميل',en:'Sign in with email'},email:{ar:'الإيميل',en:'Email'},sendCode:{ar:'ابعت الكود',en:'Send code'},code:{ar:'الكود اللي وصلك على الإيميل',en:'Code sent to your email'},verify:{ar:'تأكيد',en:'Verify'},name:{ar:'الاسم',en:'Name'},
needLogin:{ar:'سجّل دخول الأول.',en:'Please sign in first.'},
status:{ar:'الحالة',en:'Status'},quote:{ar:'عرض السعر',en:'Quote'},timeline:{ar:'سجل النشاط',en:'Activity timeline'},approve:{ar:'أوافق على العرض',en:'Approve quote'},cancel:{ar:'إلغاء المهمة',en:'Cancel task'},
accept:{ar:'استلمت وراجعت: إقفال المهمة',en:'Accept delivery and close'},dispute:{ar:'فتح نزاع',en:'Open dispute'},retry:{ar:'طلب إعادة التنفيذ',en:'Request retry'},pay:{ar:'ادفع عبر EasyKash',en:'Pay with EasyKash'},
payClosed:{ar:'الدفع لسه مش مفتوح. بعد موافقتك هنتواصل معاك على الإيميل لترتيب الدفع والتنفيذ.',en:'Payments are not open yet. After you approve, we will contact you by email to arrange payment and execution.'},
mobile:{ar:'رقم موبايل مصري (01XXXXXXXXX)',en:'Egyptian mobile (01XXXXXXXXX)'},
deliverable:{ar:'التسليم',en:'Deliverable'},none:{ar:'لا يوجد',en:'None'},rate:{ar:'تقييمك (1-5)',en:'Rating (1-5)'},comment:{ar:'تعليق (اختياري)',en:'Comment (optional)'},reason:{ar:'السبب',en:'Reason'},
qtyLine:{ar:'الكمية',en:'Quantity'},payStatus:{ar:'حالة الدفع',en:'Payment'},agent:{ar:'الوكيل',en:'Agent'},noAgent:{ar:'لم يُختر وكيل بعد',en:'No agent selected yet'},pickAgent:{ar:'اختار وكيل من الترشيحات لتاخد عرض سعر',en:'Pick an agent below to get a quote'},
quoteNote:{ar:'السعر محسوب من سعر الوكيل المعلن. الإدارة ممكن تعدله قبل موافقتك.',en:'Price comes from the agent\'s listed price. Admin may adjust it before you approve.'},
noTasks:{ar:'مفيش مهام لسه.',en:'No tasks yet.'},
adminTasks:{ar:'كل المهام',en:'All tasks'},adminAgents:{ar:'الوكلاء',en:'Agents'},payToggle:{ar:'فتح الدفع للعملاء',en:'Payments open to customers'},save:{ar:'حفظ',en:'Save'},markRefund:{ar:'تسجيل استرداد',en:'Mark refunded'},
},
ST={draft:['مسودة','Draft'],published:['منشورة','Published'],quoted:['تم التسعير','Quoted'],approved:['تمت الموافقة','Approved'],queued:['في الطابور','Queued'],assigned:['تم التعيين','Assigned'],running:['قيد التنفيذ','Running'],review:['للمراجعة','In review'],completed:['مكتملة','Completed'],cancelled:['ملغاة','Cancelled'],failed:['فشلت','Failed'],disputed:['نزاع','Disputed']},
PS={unpaid:['غير مدفوع','Unpaid'],pending:['في انتظار الدفع','Pending'],paid:['مدفوع','Paid'],refunded:['مسترد','Refunded']},
CATS={real_estate:['عقارات','Real estate'],freelance:['عمل حر','Freelance'],translation:['ترجمة','Translation'],ecommerce:['تجارة إلكترونية','E-commerce'],content:['محتوى','Content'],research:['أبحاث','Research']};
const t=k=>(D[k]||{})[lang]||k, tx=(m,k)=>(m[k]||[k,k])[lang==='ar'?0:1];
const A=(a,f)=>lang==='ar'?a[f+'_ar']||a[f+'_en']:a[f+'_en']||a[f+'_ar'];
function toast(m,err){const e=$('#toast');e.textContent=m;e.className=err?'err':'';e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',5000)}
const isAdmin=()=>user&&user.email===ADMIN_EMAIL;
function setLang(l){lang=l;localStorage.setItem('lang',l);document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';render()}
async function loadBase(){
  const [s,a]=await Promise.all([sb.from('souq_settings').select('*'),sb.from('souq_agents').select('*').order('price_egp')]);
  (s.data||[]).forEach(r=>settings[r.key]=r.value); agents=a.data||[];
}
function chrome(){
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
  $('#beta').textContent=t('beta');$('#lang').textContent=lang==='ar'?'English':'عربي';
  const h=location.hash||'#/';
  const L=[['#/','home'],['#/agents','market'],['#/new','new']];
  if(user)L.push(['#/tasks','tasks']); if(isAdmin())L.push(['#/admin','admin']);
  $('#nav').innerHTML=L.map(([h2,k])=>`<a href="${h2}" class="${h===h2?'on':''}">${t(k)}</a>`).join('');
  $('#who').innerHTML=user?`${esc(user.email)} <button class="ghost" id="out">${t('logout')}</button>`:`<a class="btn" href="#/login">${t('login')}</a>`;
  const o=$('#out'); if(o)o.onclick=async()=>{await sb.auth.signOut();user=null;location.hash='#/';render()};
}
function agentCard(a,extra=''){
  return `<div class="card"><h3>${esc(A(a,'name'))}</h3><div class="mut">${esc(tx(CATS,a.category))}</div><p>${esc(A(a,'desc'))}</p>
  <div class="price">${a.price_egp} ${t('egp')} <span class="mut">/ ${esc(A(a,'unit')||t('perTask'))}</span></div>
  <div class="mut">${t('eta')}: ~${a.eta_hours} ${t('hours')}</div>${extra}
  <p><a class="btn" href="#/agent/${esc(a.slug)}">${t('details')}</a></p></div>`;
}
function home(){
  app.innerHTML=`<section class="hero"><h1>${t('h1')}</h1><p class="lead">${t('lead')}</p>
  <div class="row" style="max-width:420px"><a class="btn" href="#/new">${t('cta')}</a><a class="btn ghost" style="background:transparent;color:var(--tx);border:1px solid var(--line)" href="#/agents">${t('browse')}</a></div>
  <div class="steps">${['s1','s2','s3','s4'].map(s=>`<div class="card">${t(s)}</div>`).join('')}</div></section>
  <h2>${t('agents')}</h2><div class="grid">${agents.map(a=>agentCard(a)).join('')}</div>`;
}
function agentsPage(){app.innerHTML=`<h1>${t('agents')}</h1><div class="grid">${agents.map(a=>agentCard(a)).join('')}</div>`}
async function agentPage(slug){
  const a=agents.find(x=>x.slug===slug); if(!a){app.innerHTML='<p>404</p>';return}
  const {data:rv}=await sb.from('souq_reviews').select('rating,comment,created_at').eq('agent_id',a.id).order('created_at',{ascending:false}).limit(20);
  app.innerHTML=`<h1>${esc(A(a,'name'))}</h1><div class="mut">${esc(tx(CATS,a.category))} · ${t('version')} ${esc(a.version)} · ${t('ops')}: ${esc(a.operator)}</div>
  <p class="lead">${esc(A(a,'desc'))}</p>
  <div class="card"><div class="price">${a.price_egp} ${t('egp')} / ${esc(A(a,'unit')||t('perTask'))}</div><div class="mut">${t('eta')}: ~${a.eta_hours} ${t('hours')}</div>
  <p>${(a.capabilities||[]).map(c=>`<span class="tag">${esc(c)}</span>`).join('')} ${(a.languages||[]).map(c=>`<span class="tag">${esc(c)}</span>`).join('')}</p>
  <p><b>${t('inputs')}:</b> ${esc(A(a,'inputs'))}</p><p><b>${t('outputs')}:</b> ${esc(A(a,'outputs'))}</p><p><b>${t('limits')}:</b> ${esc(A(a,'limits'))}</p>
  <a class="btn" href="#/new?agent=${esc(a.slug)}">${t('useAgent')}</a></div>
  <h2>${t('reviews')}</h2>${rv&&rv.length?rv.map(r=>`<div class="card">${'★'.repeat(r.rating)}<br>${esc(r.comment||'')}</div>`).join(''):`<p class="mut">${t('noReviews')}</p>`}`;
}
function loginPage(){
  app.innerHTML=`<div class="card" style="max-width:440px;margin:auto"><h2>${t('loginTitle')}</h2>
  <label>${t('email')}</label><input id="em" type="email" autocomplete="email" dir="ltr">
  <p><button id="send">${t('sendCode')}</button></p>
  <div id="step2" style="display:none"><label>${t('code')}</label><input id="cd" inputmode="numeric" autocomplete="one-time-code" dir="ltr"><label>${t('name')}</label><input id="nm"><p><button id="ver">${t('verify')}</button></p></div></div>`;
  $('#send').onclick=async()=>{const email=$('#em').value.trim();if(!email)return;$('#send').disabled=true;
    const {error}=await sb.auth.signInWithOtp({email,options:{shouldCreateUser:true}});$('#send').disabled=false;
    if(error)return toast(error.message,1);$('#step2').style.display='block';toast(lang==='ar'?'اتبعت الكود على الإيميل':'Code sent')};
  $('#ver').onclick=async()=>{const email=$('#em').value.trim(),token=$('#cd').value.trim();
    const {data,error}=await sb.auth.verifyOtp({email,token,type:'email'});if(error)return toast(error.message,1);
    user=data.user;await sb.rpc('souq_ensure_profile',{p_name:$('#nm').value||null});
    const back=sessionStorage.getItem('back')||'#/tasks';sessionStorage.removeItem('back');location.hash=back;render()};
}
async function newPage(q){
  if(!user){sessionStorage.setItem('back',location.hash);app.innerHTML=`<p>${t('needLogin')} <a href="#/login">${t('login')}</a></p>`;return}
  const pre=agents.find(a=>a.slug===q.get('agent'));
  app.innerHTML=`<h1>${t('new')}</h1><div class="card"><label>${t('title')}</label><input id="ti" maxlength="150">
  <label>${t('desc')}</label><textarea id="de" maxlength="4000"></textarea>
  <div class="row"><div><label>${t('cat')}</label><select id="ca"><option value="">—</option>${Object.keys(CATS).map(c=>`<option value="${c}" ${pre&&pre.category===c?'selected':''}>${tx(CATS,c)}</option>`).join('')}</select></div>
  <div><label>${t('qty')}</label><input id="qy" type="number" min="1" max="10000" value="1"></div></div>
  <div class="row"><div><label>${t('budget')}</label><input id="bu" type="number" min="0"></div><div><label>${t('deadline')}</label><input id="dl" type="date"></div></div>
  <p class="mut">${pre?esc(A(pre,'name')):''}</p><p><button id="go">${t('submit')}</button></p></div>`;
  $('#go').onclick=async()=>{const b=$('#go');b.disabled=true;
    const {data,error}=await sb.rpc('souq_create_task',{p_title:$('#ti').value,p_desc:$('#de').value,p_category:$('#ca').value||null,p_qty:+$('#qy').value||1,p_budget:$('#bu').value?+$('#bu').value:null,p_deadline:$('#dl').value||null,p_agent:pre?pre.id:null});
    b.disabled=false;if(error)return toast(error.message,1);location.hash='#/task/'+data};
}
function stBadge(s){return `<span class="st ${s}">${tx(ST,s)}</span>`}
async function tasksPage(){
  if(!user){app.innerHTML=`<p>${t('needLogin')} <a href="#/login">${t('login')}</a></p>`;return}
  const {data}=await sb.from('souq_tasks').select('id,title,status,payment_status,quote_price,created_at').order('created_at',{ascending:false});
  app.innerHTML=`<h1>${t('tasks')}</h1>`+(data&&data.length?`<table><tr><th>${t('title')}</th><th>${t('status')}</th><th>${t('quote')}</th></tr>${data.map(r=>`<tr><td><a href="#/task/${r.id}">${esc(r.title)}</a></td><td>${stBadge(r.status)}</td><td>${r.quote_price?r.quote_price+' '+t('egp'):'—'}</td></tr>`).join('')}</table>`:`<p class="mut">${t('noTasks')}</p>`);
}
async function rpc(name,args,ok){const {error}=await sb.rpc(name,args);if(error)return toast(error.message,1);if(ok)toast(ok);render()}
async function taskPage(id,q){
  if(!user){app.innerHTML=`<p>${t('needLogin')} <a href="#/login">${t('login')}</a></p>`;return}
  const [{data:tk},{data:ev}]=await Promise.all([sb.from('souq_tasks').select('*').eq('id',id).single(),sb.from('souq_events').select('*').eq('task_id',id).order('created_at')]);
  if(!tk){app.innerHTML='<p>404</p>';return}
  const ag=agents.find(a=>a.id===tk.agent_id);
  let rec='';
  if(tk.status==='published'||tk.status==='quoted'){
    const {data:r}=await sb.rpc('souq_recommend',{p_text:tk.title+' '+tk.description,p_category:tk.category});
    const list=(r||[]).map(x=>agents.find(a=>a.id===x.agent_id)).filter(Boolean);
    rec=`<h2>${t('recommended')}</h2><p class="mut">${t('pickAgent')}</p><div class="grid">${list.map(a=>agentCard(a,`<p><button data-pick="${a.id}">${t('useAgent')}</button></p>`)).join('')}</div>`;
  }
  const payOpen=settings.payments_enabled==='true';
  let act='';
  if(tk.status==='quoted')act+=`<button id="ap">${t('approve')}</button> `;
  if(tk.status==='approved'&&tk.payment_status!=='paid'){
    act+=payOpen?`<div class="card"><label>${t('name')}</label><input id="pn"><label>${t('mobile')}</label><input id="pm" dir="ltr" inputmode="tel"><p><button id="pay">${t('pay')}</button></p></div>`:`<div class="note">${t('payClosed')}</div>`;
  }
  if(['draft','published','quoted','approved'].includes(tk.status)&&!['paid','pending'].includes(tk.payment_status))act+=`<button class="ghost" id="cx">${t('cancel')}</button> `;
  if(tk.status==='review')act+=`<div class="card"><label>${t('rate')}</label><input id="rt" type="number" min="1" max="5" value="5"><label>${t('comment')}</label><input id="rc"><p class="row"><button id="ac">${t('accept')}</button><button class="warn" id="rt2">${t('retry')}</button><button class="bad" id="dp">${t('dispute')}</button></p></div>`;
  if(tk.status==='failed')act+=`<button class="warn" id="rt2">${t('retry')}</button>`;
  app.innerHTML=`<p><a href="#/tasks">← ${t('tasks')}</a></p><h1>${esc(tk.title)}</h1><div>${stBadge(tk.status)} <span class="st">${t('payStatus')}: ${tx(PS,tk.payment_status)}</span></div>
  <p style="white-space:pre-wrap">${esc(tk.description)}</p>
  <div class="card"><b>${t('agent')}:</b> ${ag?`<a href="#/agent/${ag.slug}">${esc(A(ag,'name'))}</a>`:t('noAgent')} · ${t('qtyLine')}: ${tk.quantity}
  ${tk.quote_price?`<div class="price">${t('quote')}: ${tk.quote_price} ${t('egp')} · ~${tk.quote_eta_hours} ${t('hours')}</div><div class="mut">${t('quoteNote')}</div>`:''}</div>
  ${tk.deliverable_text||tk.deliverable_url?`<div class="card"><h3>${t('deliverable')}</h3><p style="white-space:pre-wrap">${esc(tk.deliverable_text||'')}</p>${tk.deliverable_url&&/^https:\/\//.test(tk.deliverable_url)?`<a class="btn" target="_blank" rel="noopener" href="${esc(tk.deliverable_url)}">↗</a>`:''}</div>`:''}
  <p>${act}</p>${rec}
  <h2>${t('timeline')}</h2><div class="tl">${(ev||[]).map(e=>`<div><b>${esc(e.kind)}</b> ${e.to_status?'→ '+tx(ST,e.to_status):''}<br><span class="mut">${esc(e.note||'')}</span><br><small>${new Date(e.created_at).toLocaleString(lang==='ar'?'ar-EG':'en-GB')} · ${esc(e.actor_role||'')}</small></div>`).join('')}</div>`;
  document.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>rpc('souq_select_agent',{p_task:id,p_agent:b.dataset.pick},'OK'));
  const on=(i,f)=>{const e=$('#'+i);if(e)e.onclick=f};
  on('ap',()=>rpc('souq_approve_quote',{p_task:id},'OK'));
  on('cx',()=>rpc('souq_cancel_task',{p_task:id},'OK'));
  on('ac',()=>rpc('souq_accept_delivery',{p_task:id,p_rating:+$('#rt').value||null,p_comment:$('#rc').value||null},'OK'));
  on('rt2',()=>rpc('souq_request_retry',{p_task:id},'OK'));
  on('dp',()=>{const r=prompt(t('reason'));if(r)rpc('souq_dispute',{p_task:id,p_reason:r},'OK')});
  on('pay',async()=>{const b=$('#pay');b.disabled=true;
    const {data:s}=await sb.auth.getSession();
    const r=await fetch(SB_URL+'/functions/v1/souq-pay',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+s.session.access_token,apikey:SB_KEY},body:JSON.stringify({task_id:id,name:$('#pn').value,mobile:$('#pm').value,return_url:location.origin+location.pathname+'#/task/'+id})});
    const j=await r.json().catch(()=>({}));b.disabled=false;
    if(j.url)location.href=j.url;else toast((j.error||'error')+(j.detail?': '+j.detail:''),1)});
}
async function adminPage(){
  if(!isAdmin()){app.innerHTML='<p>403</p>';return}
  const [{data:tk},{data:pays}]=await Promise.all([sb.from('souq_tasks').select('*').order('created_at',{ascending:false}),sb.from('souq_payments').select('*')]);
  const allAg=(await sb.from('souq_agents').select('*').order('price_egp')).data||[];
  app.innerHTML=`<h1>${t('admin')}</h1>
  <div class="card"><label><input type="checkbox" id="pe" style="width:auto" ${settings.payments_enabled==='true'?'checked':''}> ${t('payToggle')}</label></div>
  <h2>${t('adminTasks')} (${(tk||[]).length})</h2>
  ${(tk||[]).map(r=>`<div class="card" style="margin-bottom:10px"><b><a href="#/task/${r.id}">${esc(r.title)}</a></b> ${stBadge(r.status)} <span class="st">${tx(PS,r.payment_status)}</span>
  <div class="mut">${esc(r.description.slice(0,160))}</div><div class="mut">${r.quote_price?r.quote_price+' '+t('egp'):''}</div>
  <div class="row"><select data-s="${r.id}">${Object.keys(ST).map(s=>`<option value="${s}" ${s===r.status?'selected':''}>${tx(ST,s)}</option>`).join('')}</select>
  <input data-q="${r.id}" type="number" placeholder="quote" value="${r.quote_price||''}"><input data-n="${r.id}" placeholder="note"></div>
  <textarea data-d="${r.id}" placeholder="deliverable text" style="min-height:60px">${esc(r.deliverable_text||'')}</textarea><input data-u="${r.id}" placeholder="deliverable URL (https)" value="${esc(r.deliverable_url||'')}">
  <p><button data-save="${r.id}">${t('save')}</button> ${r.payment_status==='paid'?`<button class="warn" data-refund="${r.id}">${t('markRefund')}</button>`:''}</p></div>`).join('')}
  <h2>${t('adminAgents')}</h2><table><tr><th>slug</th><th>EGP</th><th>status</th></tr>${allAg.map(a=>`<tr><td>${esc(a.slug)}</td><td><input data-ap="${a.id}" type="number" value="${a.price_egp}" style="width:90px"></td><td><select data-as="${a.id}"><option ${a.status==='published'?'selected':''}>published</option><option ${a.status==='draft'?'selected':''}>draft</option></select></td></tr>`).join('')}</table><p><button id="sa">${t('save')}</button></p>`;
  $('#pe').onchange=e=>rpc('souq_admin_setting',{p_key:'payments_enabled',p_value:e.target.checked?'true':'false'},'OK').then(loadBase);
  document.querySelectorAll('[data-save]').forEach(b=>b.onclick=()=>{const i=b.dataset.save,g=a=>document.querySelector(`[data-${a}="${i}"]`);
    rpc('souq_admin_update',{p_task:i,p_status:g('s').value,p_note:g('n').value||null,p_deliv_text:g('d').value||null,p_deliv_url:g('u').value||null,p_quote:g('q').value?+g('q').value:null},'OK')});
  document.querySelectorAll('[data-refund]').forEach(b=>b.onclick=()=>rpc('souq_admin_refund',{p_task:b.dataset.refund},'OK'));
  $('#sa').onclick=async()=>{for(const e of document.querySelectorAll('[data-ap]')){const id=e.dataset.ap;const st=document.querySelector(`[data-as="${id}"]`).value;
    const {error}=await sb.from('souq_agents').update({price_egp:+e.value,status:st}).eq('id',id);if(error)return toast(error.message,1)}toast('OK');await loadBase()};
}
async function render(){
  const raw=location.hash||'#/', [path,qs]=raw.slice(1).split('?'), q=new URLSearchParams(qs||'');
  chrome();
  try{
    if(path==='/'||path==='')home();else if(path==='/agents')agentsPage();else if(path.startsWith('/agent/'))await agentPage(path.slice(7));
    else if(path==='/login')loginPage();else if(path==='/new')await newPage(q);else if(path==='/tasks')await tasksPage();
    else if(path.startsWith('/task/'))await taskPage(path.slice(6),q);else if(path==='/admin')await adminPage();else app.innerHTML='<p>404</p>';
  }catch(e){app.innerHTML=`<p class="mut">${esc(e.message)}</p>`}
}
$('#lang').onclick=()=>setLang(lang==='ar'?'en':'ar');
window.addEventListener('hashchange',render);
document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
(async()=>{const {data}=await sb.auth.getSession();user=data.session?data.session.user:null;await loadBase();render()})();
})();
