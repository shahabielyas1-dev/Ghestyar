'use strict';
const PROVIDERS=[{"id":"melli","name":"بانک ملی ایران","domain":"bmi.ir","color":"#246c9b","mark":"ملی","type":"bank"},{"id":"mellat","name":"بانک ملت","domain":"bankmellat.ir","color":"#b32632","mark":"ملت","type":"bank"},{"id":"saderat","name":"بانک صادرات ایران","domain":"bsi.ir","color":"#1669b5","mark":"ص","type":"bank"},{"id":"tejarat","name":"بانک تجارت","domain":"tejaratbank.ir","color":"#235da7","mark":"ت","type":"bank"},{"id":"sepah","name":"بانک سپه","domain":"banksepah.ir","color":"#3d8d83","mark":"سپه","type":"bank"},{"id":"refah","name":"بانک رفاه کارگران","domain":"refah-bank.ir","color":"#2768a7","mark":"رفاه","type":"bank"},{"id":"maskan","name":"بانک مسکن","domain":"bank-maskan.ir","color":"#e17639","mark":"مسکن","type":"bank"},{"id":"keshavarzi","name":"بانک کشاورزی","domain":"bki.ir","color":"#328953","mark":"کش","type":"bank"},{"id":"pasargad","name":"بانک پاسارگاد","domain":"bpi.ir","color":"#cf952a","mark":"پاس","type":"bank"},{"id":"parsian","name":"بانک پارسیان","domain":"parsian-bank.ir","color":"#b83145","mark":"پار","type":"bank"},{"id":"saman","name":"بانک سامان","domain":"sb24.ir","color":"#2385a6","mark":"سامان","type":"bank"},{"id":"eghtesad","name":"بانک اقتصاد نوین","domain":"enbank.ir","color":"#835cb3","mark":"نوین","type":"bank"},{"id":"shahr","name":"بانک شهر","domain":"shahr-bank.ir","color":"#d03947","mark":"شهر","type":"bank"},{"id":"sina","name":"بانک سینا","domain":"sinabank.ir","color":"#b63850","mark":"سینا","type":"bank"},{"id":"mehr","name":"بانک قرض‌الحسنه مهر ایران","domain":"qmb.ir","color":"#3f9d66","mark":"مهر","type":"bank"},{"id":"resalat","name":"بانک قرض‌الحسنه رسالت","domain":"rqbank.ir","color":"#2a9e95","mark":"رسالت","type":"bank"},{"id":"iranzamin","name":"بانک ایران‌زمین","domain":"izbank.ir","color":"#8352b1","mark":"زمین","type":"bank"},{"id":"day","name":"بانک دی","domain":"bank-day.ir","color":"#4d86b3","mark":"دی","type":"bank"},{"id":"karafarin","name":"بانک کارآفرین","domain":"karafarinbank.ir","color":"#c07845","mark":"کار","type":"bank"},{"id":"sarmayeh","name":"بانک سرمایه","domain":"sbank.ir","color":"#3e8a83","mark":"سر","type":"bank"},{"id":"middleeast","name":"بانک خاورمیانه","domain":"middleeastbank.ir","color":"#7d7797","mark":"خاور","type":"bank"},{"id":"postbank","name":"پست بانک ایران","domain":"postbank.ir","color":"#2d9a56","mark":"پست","type":"bank"},{"id":"tosee","name":"بانک توسعه تعاون","domain":"ttbank.ir","color":"#258a86","mark":"توسعه","type":"bank"},{"id":"sanat","name":"بانک صنعت و معدن","domain":"bim.ir","color":"#bb7c25","mark":"صنعت","type":"bank"},{"id":"tourism","name":"بانک گردشگری","domain":"tourismbank.ir","color":"#b88b40","mark":"گردش","type":"bank"},{"id":"exports","name":"بانک توسعه صادرات ایران","domain":"edbi.ir","color":"#3777aa","mark":"صادرات","type":"bank"},{"id":"snapp-pay","name":"اسنپ‌پی","domain":"snapppay.ir","color":"#13a588","mark":"اسنپ","type":"bnpl"},{"id":"digipay","name":"دیجی‌پی","domain":"digipay.ir","color":"#ed4754","mark":"دیجی","type":"bnpl"},{"id":"tara","name":"تارا","domain":"taracredit.com","color":"#a836af","mark":"تارا","type":"bnpl"},{"id":"azkivam","name":"ازکی‌وام","domain":"azkivam.com","color":"#7b68da","mark":"ازکی","type":"bnpl"},{"id":"technolife","name":"تکنوپی","domain":"technopay.ir","color":"#ec7045","mark":"تکنو","type":"bnpl"}];
const $=s=>document.querySelector(s);
const icon=(name,cls='')=>`<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
const fmt=n=>Number(Math.round(n||0)).toLocaleString('fa-IR');
const fnum=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[+d]);
const number=s=>Number(String(s??'').replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[٬,،\s]/g,'').replace(/٫/g,'.'));
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* 3.9: provider quick picks; network imagery is decorative, fallback is local. */
function providerById(id){return PROVIDERS.find(p=>p.id===id)||null;}
function providerMark(pid,alt=''){const p=providerById(pid);if(!p)return icon('building');if(pid==='snapp-pay')return `<span class="brand-mark brand-mark-snappay" role="img" aria-label="لوگوی اسنپ‌پی" title="${escapeHTML(p.name)}"><span class="brand-letters">اسنپ</span></span>`;return `<span class="brand-mark" style="--brand-color:${p.color}" role="img" aria-label="لوگوی ${escapeHTML(p.name)}" title="${escapeHTML(p.name)}"><span class="brand-letters">${escapeHTML(p.mark)}</span><img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(p.domain)}&sz=64" alt="" loading="lazy" onerror="this.remove()"></span>`;}
function providerOptions(type,selected){const list=PROVIDERS.filter(p=>p.type===(type==='purchase'?'bnpl':'bank'));return `<option value="">انتخاب از فهرست (اختیاری)</option>${list.map(p=>`<option value="${p.id}" ${selected===p.id?'selected':''}>${escapeHTML(p.name)}</option>`).join('')}<option value="custom" ${selected==='custom'?'selected':''}>سایر / ورود دستی</option>`;}
function providerPicker(d){if(d.type==='other')return '';const p=providerById(d.providerId);return `<div class="field full-width provider-field"><label for="d-providerId">${d.type==='loan'?'بانک ارائه‌دهنده':'پلتفرم خرید اقساطی'} <span class="field-optional">اختیاری</span></label><div class="provider-line"><div class="provider-logo">${p?providerMark(p.id):icon('building')}</div><select id="d-providerId" data-draft="providerId" aria-label="انتخاب ${d.type==='loan'?'بانک':'پلتفرم'}">${providerOptions(d.type,d.providerId)}</select><button type="button" class="btn provider-browse" data-action="provider-open">${icon('search')} لوگوها</button></div><small>نام ارائه‌دهنده بعد از انتخاب به‌صورت خودکار تکمیل می‌شود؛ امکان ورود دستی هم داری.</small></div>`;}
function providerListHTML(){const query=state.providerQuery.trim().toLowerCase();const items=PROVIDERS.filter(p=>p.type===(state.draft?.type==='purchase'?'bnpl':'bank')&&(!query||p.name.toLowerCase().includes(query)));return items.length?items.map(p=>`<button type="button" class="provider-option ${state.draft?.providerId===p.id?'active':''}" data-action="provider-choose" data-provider-id="${p.id}">${providerMark(p.id)}<span>${escapeHTML(p.name)}</span>${state.draft?.providerId===p.id?icon('check'):icon('chevron-left')}</button>`).join(''):'<div class="cal-empty">نتیجه‌ای پیدا نشد. نام بانک یا سرویس رو تغییر بده.</div>';}
function providerModal(){if(!state.providerOpen||state.page!=='add')return '';return `<div class="picker-backdrop provider-backdrop" data-action="provider-close"><section class="picker-dialog provider-dialog" role="dialog" aria-modal="true" aria-label="انتخاب ارائه‌دهنده"><div class="picker-heading"><strong>${state.draft?.type==='purchase'?'پلتفرم‌های خرید اعتباری':'بانک‌های ایران'}</strong><button class="icon-btn" data-action="provider-close" aria-label="بستن">${icon('close')}</button></div><label class="searchbox provider-searchbox">${icon('search')}<input id="provider-search" type="search" placeholder="جست‌وجوی نام بانک یا پلتفرم" value="${escapeHTML(state.providerQuery)}" autocomplete="off" /></label><div class="provider-option-list" id="provider-list">${providerListHTML()}</div><button type="button" class="btn full" data-action="provider-custom">نام ارائه‌دهنده را خودم وارد می‌کنم</button></section></div>`;}
const groupedInput=s=>{const digits=String(s??'').replace(/[^0-9۰-۹٠-٩]/g,'').replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c));return digits.replace(/\B(?=(\d{3})+(?!\d))/g,',');};
function moneyEntry(value,fieldName,kind='draft'){return `<div class="money-wrap"><input id="${kind==='draft'?'d-':''}${fieldName}" ${kind==='draft'?`data-draft="${fieldName}"`:''} data-money-input="true" inputmode="numeric" autocomplete="off" dir="ltr" value="${escapeHTML(groupedInput(value))}" placeholder="مثلاً 60,000,000" /><span class="money-unit">تومان</span></div>`;}
function formatMoneyOnInput(el){const prior=el.value;const before=el.selectionStart??prior.length;const prefix=prior.slice(0,before).replace(/[^0-9۰-۹٠-٩]/g,'').length;const next=groupedInput(prior);if(next!==prior){el.value=next;let pos=0,count=0;while(pos<next.length&&count<prefix){if(/[0-9]/.test(next[pos]))count++;pos++;}try{el.setSelectionRange(pos,pos);}catch(_e){}}}

/* Gregorian ISO storage is preserved; the visible picker is Persian/Jalali. */
function pickerMonth(y,m,offset){const v=y*12+m-1+offset;return {y:Math.floor(v/12),m:(v%12+12)%12+1};}
function monthLength(y,m){for(let d=31;d>=28;d--)if(jISO(y,m,d))return d;return 0;}
function saveOpenFields(){if(state.payment){state.payment.amount=document.getElementById('pay-amount')?.value??state.payment.amount;state.payment.date=document.getElementById('pay-date')?.value??state.payment.date;state.payment.note=document.getElementById('pay-note')?.value??state.payment.note;state.payment.accountId=document.getElementById('pay-account-id')?.value??state.payment.accountId;}if(state.edit?.kind==='inst'){state.edit.amount=document.getElementById('edit-amount')?.value??state.edit.amount;state.edit.due=document.getElementById('edit-due')?.value??state.edit.due;}if(state.cashEntryModal){state.cashEntryModal.title=document.getElementById('cash-title')?.value??state.cashEntryModal.title;state.cashEntryModal.amount=document.getElementById('cash-amount')?.value??state.cashEntryModal.amount;state.cashEntryModal.categoryId=document.getElementById('cash-category')?.value??state.cashEntryModal.categoryId;state.cashEntryModal.recurrence=document.getElementById('cash-recurrence')?.value??state.cashEntryModal.recurrence;state.cashEntryModal.note=document.getElementById('cash-note')?.value??state.cashEntryModal.note;state.cashEntryModal.accountId=document.getElementById('cash-account-id')?.value??state.cashEntryModal.accountId;}if(state.cashAccountModal){state.cashAccountModal.name=document.getElementById('cash-account-name')?.value??state.cashAccountModal.name;state.cashAccountModal.type=document.getElementById('cash-account-type')?.value??state.cashAccountModal.type;state.cashAccountModal.balance=document.getElementById('cash-account-balance')?.value??state.cashAccountModal.balance;}if(state.cashTransferModal){state.cashTransferModal.fromAccountId=document.getElementById('cash-transfer-from')?.value??state.cashTransferModal.fromAccountId;state.cashTransferModal.toAccountId=document.getElementById('cash-transfer-to')?.value??state.cashTransferModal.toAccountId;state.cashTransferModal.amount=document.getElementById('cash-transfer-amount')?.value??state.cashTransferModal.amount;state.cashTransferModal.note=document.getElementById('cash-transfer-note')?.value??state.cashTransferModal.note;}}
function openPersianPicker(target,index=-1){saveOpenFields();let iso=target==='draft'?jParse(state.draft?.first):target==='pay'?jParse(state.payment?.date):target==='edit'?jParse(state.edit?.due):target==='cash'?state.cashEntryModal?.date:target==='cash-transfer'?state.cashTransferModal?.date:target==='cash-balance'?(state.cashBalanceDateDraft||cashSettings.balanceDate||todayISO):target==='cash-account-balance'?state.cashAccountModal?.balanceDate:state.draft?.rows[index]?.due;iso=iso||todayISO;const j=jalali(iso);state.datePicker={target,index,month:{y:j.y,m:j.m},selected:iso};render();}
function closePersianPicker(){state.datePicker=null;render();}
function choosePersianDate(iso){const p=state.datePicker;if(!p||!validISO(iso))return;if((p.target==='pay'||p.target==='cash-transfer'||p.target==='cash-balance'||p.target==='cash-account-balance')&&iso>todayISO){toast('تاریخ انتخاب‌شده نمی‌تواند در آینده باشد.','error');return;}if(p.target==='draft'){state.draft.first=jText(iso,true);state.draft.rows=[];}else if(p.target==='pay'){state.payment.date=jText(iso,true);}else if(p.target==='edit'){state.edit.due=jText(iso,true);}else if(p.target==='cash'&&state.cashEntryModal){state.cashEntryModal.date=iso;}else if(p.target==='cash-transfer'&&state.cashTransferModal){state.cashTransferModal.date=iso;}else if(p.target==='cash-balance'){state.cashBalanceDateDraft=iso;}else if(p.target==='cash-account-balance'&&state.cashAccountModal){state.cashAccountModal.balanceDate=iso;}else if(p.target==='row'&&state.draft?.rows[p.index]){state.draft.rows[p.index].due=iso;}state.datePicker=null;render();}
function dateFieldButton(id,value,target,index=-1){return `<button type="button" class="date-pick-trigger" id="${id}" data-action="pick-open" data-target="${target}" data-index="${index}" aria-haspopup="dialog">${icon('calendar')}<span>${escapeHTML(value)}</span>${icon('chevron-left')}</button>`;}
function pickerOverlay(){const p=state.datePicker;if(!p)return '';const {y,m}=p.month;const first=jISO(y,m,1);if(!first)return '';const week=(parseISO(first).getUTCDay()+1)%7, len=monthLength(y,m);return `<div class="picker-backdrop" data-action="pick-close"><section class="picker-dialog" role="dialog" aria-modal="true" aria-label="انتخاب تاریخ شمسی"><div class="picker-heading"><strong>انتخاب تاریخ</strong><button type="button" class="icon-btn" data-action="pick-close" aria-label="بستن">${icon('close')}</button></div><div class="picker-nav"><button type="button" data-action="pick-month" data-step="-1" aria-label="ماه قبل">${icon('chevron-right')}</button><strong>${jmonths[m-1]} ${fnum(y)}</strong><button type="button" data-action="pick-month" data-step="1" aria-label="ماه بعد">${icon('chevron-left')}</button></div><div class="picker-week">${['ش','ی','د','س','چ','پ','ج'].map(x=>`<span>${x}</span>`).join('')}</div><div class="picker-grid">${Array.from({length:week},()=>'<span></span>').join('')}${Array.from({length:len},(_,i)=>{const iso=jISO(y,m,i+1),disabled=(p.target==='pay'||p.target==='cash-transfer'||p.target==='cash-balance'||p.target==='cash-account-balance')&&iso>todayISO;return `<button type="button" data-action="pick-day" data-date="${iso}" class="${iso===p.selected?'selected':''} ${iso===todayISO?'today':''}" ${disabled?'disabled':''} aria-label="${fnum(i+1)} ${jmonths[m-1]} ${fnum(y)}">${fnum(i+1)}</button>`}).join('')}</div><div class="picker-foot"><button type="button" class="btn" data-action="pick-today">امروز</button><span>تاریخ‌ها به تقویم شمسی هستند</span></div></section></div>`;}

const jfmt=new Intl.DateTimeFormat('en-US-u-ca-persian',{year:'numeric',month:'numeric',day:'numeric',timeZone:'UTC'});
const jmonths=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
const asISO=date=>date.toISOString().slice(0,10);
const parseISO=iso=>new Date(iso+'T12:00:00.000Z');
function jalali(date){const parts=jfmt.formatToParts(date instanceof Date?date:parseISO(date));const d={};for(const p of parts){if(p.type==='year')d.y=+p.value;if(p.type==='month')d.m=+p.value;if(p.type==='day')d.d=+p.value;}return d;}
function jText(iso,full=false){if(!iso)return '—';const d=jalali(iso);return full?`${fnum(d.y)}/${fnum(String(d.m).padStart(2,'0'))}/${fnum(String(d.d).padStart(2,'0'))}`:`${fnum(d.d)} ${jmonths[d.m-1]}`;}
const yCache=new Map();
function yearIndex(y){if(yCache.has(y))return yCache.get(y);const map=new Map();let t=Date.UTC(y+621,0,1);const end=Date.UTC(y+622,5,30);for(;t<end;t+=86400000){const date=new Date(t);const j=jalali(date);if(j.y===y)map.set(`${j.m}/${j.d}`,date.toISOString().slice(0,10));}yCache.set(y,map);return map;}
function jISO(y,m,d){return yearIndex(y).get(`${m}/${d}`)||null;}
function jParse(value){const a=String(value||'').replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).split(/[\/\-.]/).map(Number);return a.length===3&&a.every(Number.isInteger)?jISO(a[0],a[1],a[2]):null;}
function addJMonth(start,offset,day){const j=typeof start==='string'?jalali(start):start;const ind=j.y*12+j.m-1+offset;const y=Math.floor(ind/12),m=(ind%12+12)%12+1;for(let d=day||j.d;d>=1;d--){const iso=jISO(y,m,d);if(iso)return iso;}return null;}
function currentLocalISO(){const n=new Date();return [n.getFullYear(),String(n.getMonth()+1).padStart(2,'0'),String(n.getDate()).padStart(2,'0')].join('-');}
let todayISO=currentLocalISO(),todayJ=jalali(todayISO);
const id=()=>((typeof crypto!=='undefined'&&crypto.randomUUID)?crypto.randomUUID():'id'+Date.now()+Math.random().toString(16).slice(2));
function makeInstallments(total,n,start,rate=0,kind='interest'){
 if(!Number.isSafeInteger(total)||total<=0||!Number.isInteger(n)||n<1||n>120||!Number.isFinite(rate)||rate<0||rate>100||!start)return [];
 const dates=Array.from({length:n},(_,i)=>addJMonth(start,i));if(dates.some(v=>!v))return [];
 let amounts=[];
 if(kind==='qard'&&rate>0){
  // Annual service fee on outstanding principal, allocated to first month of each service year.
  // Actual bank contracts differ: this is a transparent estimate that users can edit.
  const feeSlots=Array.from({length:n},(_,i)=>i).filter(i=>i%12===0);
  const principalSlots=n-feeSlots.length;
  if(principalSlots===0){amounts=[total+Math.round(total*rate/100*n/12)];}
  else {
   const base=Math.floor(total/principalSlots),remainder=total-base*principalSlots;
   let bal=total,pi=0;
   amounts=Array.from({length:n},(_,i)=>{
    if(i%12===0){const remaining=Math.min(12,n-i);return Math.max(1,Math.round(bal*rate/100*remaining/12));}
    const v=base+(pi===principalSlots-1?remainder:0);bal-=v;pi++;return v;
   });
  }
 }else{
  const r=rate/1200;
  const raw=r>0?total*r/(1-Math.pow(1+r,-n)):total/n;
  let balance=total;
  amounts=Array.from({length:n},(_,i)=>{
   const interest=Math.round(balance*r);
   const payment=i===n-1?balance+interest:Math.min(balance+interest,Math.max(1,Math.round(raw)));
   balance=Math.max(0,balance-(payment-interest));return payment;
  });
 }
 if(amounts.some(v=>!Number.isSafeInteger(v)||v<=0||v>1e12))return [];
 return amounts.map((amount,i)=>({id:id(),number:i+1,amount,due:dates[i]}));
}
// 3.2: real first-run empty state, with non-destructive legacy demo cleanup.
const KEY='ghestyar_v1_demo';
const LEGACY_SAMPLE_ARCHIVE='ghestyar_legacy_seeded_backup_v1';
const LEGACY_RESTORE_KEEP='ghestyar_legacy_restore_requested_v1';
let data=[];let cashEntries=[];let cashTransfers=[];let cashCategories=defaultCashCategories();let cashSettings={balance:0,configured:false,balanceDate:todayISO};let cashAccounts=[{id:'cash-main',name:'حساب اصلی',type:'bank',balance:0,configured:false,balanceDate:todayISO,archived:false}];let storageAvailable=true;let storageRecoveryNeeded=false;let storageSaveFailed=false;let storagePersisted=null;let storageUsageRatio=null;
function defaultCashAccounts(settings=cashSettings){return [{id:'cash-main',name:'حساب اصلی',type:'bank',balance:Number(settings?.balance)||0,configured:Boolean(settings?.configured),balanceDate:settings?.balanceDate||todayISO,archived:false}];}
function defaultCashCategories(){return [
 {id:'income-salary',name:'حقوق',kind:'income',isDefault:true},
 {id:'income-side',name:'درآمد جانبی',kind:'income',isDefault:true},
 {id:'income-bonus',name:'پاداش',kind:'income',isDefault:true},
 {id:'income-other',name:'سایر درآمدها',kind:'income',isDefault:true},
 {id:'expense-housing',name:'مسکن',kind:'expense',isDefault:true},
 {id:'expense-bills',name:'قبوض',kind:'expense',isDefault:true},
 {id:'expense-food',name:'خوراک',kind:'expense',isDefault:true},
 {id:'expense-transport',name:'حمل‌ونقل',kind:'expense',isDefault:true},
 {id:'expense-health',name:'درمان',kind:'expense',isDefault:true},
 {id:'expense-shopping',name:'خرید',kind:'expense',isDefault:true},
 {id:'expense-leisure',name:'تفریح',kind:'expense',isDefault:true},
 {id:'expense-other',name:'سایر هزینه‌ها',kind:'expense',isDefault:true}
];}
function categoryNameKey(value){return String(value||'').normalize('NFKC').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[ً-ٰٟـ]/g,'').replace(/\s+/g,' ').trim().toLocaleLowerCase('fa-IR');}
function legacyCashCategoryId(kind,name){let hash=2166136261;for(const ch of `${kind}|${categoryNameKey(name)}`){hash^=ch.codePointAt(0);hash=Math.imul(hash,16777619);}return `legacy-${kind}-${(hash>>>0).toString(36)}`;}
function cashCategoryById(categoryId){return cashCategories.find(c=>c.id===categoryId)||null;}
function cashCategoryByName(kind,name){const key=categoryNameKey(name);return cashCategories.find(c=>c.kind===kind&&categoryNameKey(c.name)===key)||null;}
function isExactLegacySampleOnly(items){
 // Never remove custom or cloud data. Only the exact three auto-generated old demo files qualify.
 if(!Array.isArray(items)||items.length!==3)return false;
 const specs={
  'وام بانک ملت':{type:'loan',party:'بانک ملت',principal:180000000,n:18,paid:6,total:216000000},
  'خرید لپ‌تاپ':{type:'purchase',party:'فروشگاه دیجیتال',principal:36000000,n:6,paid:2,total:36000000},
  'قرض شخصی':{type:'other',party:'دوست',principal:15000000,n:5,paid:1,total:15000000}
 };
 const titles=new Set();
 return items.every(o=>{
  const spec=specs[o.title];if(!spec||titles.has(o.title))return false;titles.add(o.title);
  if(o.type!==spec.type||o.party!==spec.party||o.mode!=='manual'||o.principal!==spec.principal||o.rate!==0||o.installments.length!==spec.n||o.payments.length!==spec.paid||(o.changes||[]).length>0)return false;
  if(o.installments.reduce((sum,i)=>sum+i.amount,0)!==spec.total)return false;
  if(o.installments.some((i,k)=>i.number!==k+1))return false;
  return o.payments.every((payment,k)=>payment.note==='پرداخت نمونه'&&!payment.reversedAt&&payment.installmentId===o.installments[k].id&&payment.date===o.installments[k].due&&payment.amount===(o.title==='قرض شخصی'?3000000:o.installments[k].amount));
 });
}
function loadLocalData(){
 try{
  const raw=localStorage.getItem(KEY);
  if(!raw){cashEntries=[];cashTransfers=[];cashCategories=defaultCashCategories();cashSettings={balance:0,configured:false,balanceDate:todayISO};cashAccounts=defaultCashAccounts(cashSettings);storageRecoveryNeeded=false;storageAvailable=true;return [];}
  const parsed=JSON.parse(raw),entries=validateBackup(parsed),ledger=validateCashLedger(parsed);
  if(isExactLegacySampleOnly(entries)&&!ledger.entries.length&&!ledger.settings.configured&&!ledger.categories.some(c=>!c.isDefault)&&localStorage.getItem(LEGACY_RESTORE_KEEP)!=='yes'){
   if(!localStorage.getItem(LEGACY_SAMPLE_ARCHIVE))localStorage.setItem(LEGACY_SAMPLE_ARCHIVE,raw);
   localStorage.removeItem(KEY);cashEntries=[];cashTransfers=[];cashCategories=defaultCashCategories();cashSettings={balance:0,configured:false,balanceDate:todayISO};cashAccounts=defaultCashAccounts(cashSettings);
   storageRecoveryNeeded=false;storageAvailable=true;return [];
  }
  cashEntries=ledger.entries;cashTransfers=ledger.transfers;cashCategories=ledger.categories;cashSettings=ledger.settings;cashAccounts=ledger.accounts;storageRecoveryNeeded=false;storageAvailable=true;
  return entries;
 }catch(e){
  storageAvailable=false;storageRecoveryNeeded=true;
  console.error('Stored data is inaccessible or invalid; preventing overwrite:',e.message);
  return [];
 }
}
data=loadLocalData();
function commit(next,nextCashEntries=cashEntries,nextCashSettings=cashSettings,nextCashAccounts=cashAccounts,nextCashTransfers=cashTransfers,nextCashCategories=cashCategories){
 if(cloud.user){
  if(cloudCacheChanged()){showCacheConflict();return false;}
  if(!['ready','pending','error'].includes(cloud.phase)){toast('در حال آماده‌سازی اطلاعات هستیم؛ چند لحظه دیگر دوباره تلاش کن.','error');return false;}
  try{
   const validated=validateBackup({version:1,obligations:next}),ledger=validateCashLedger({cashEntries:nextCashEntries,cashTransfers:nextCashTransfers,cashCategories:nextCashCategories,cashSettings:nextCashSettings,cashAccounts:nextCashAccounts,obligations:validated});
   const record=JSON.stringify({baseRevision:cloud.revision,dirty:true,obligations:validated,cashEntries:ledger.entries,cashTransfers:ledger.transfers,cashCategories:ledger.categories,cashSettings:ledger.settings,cashAccounts:ledger.accounts});
   localStorage.setItem(cloudCacheKey(),record);cloudCacheFingerprint=record;data=validated;cashEntries=ledger.entries;cashTransfers=ledger.transfers;cashCategories=ledger.categories;cashSettings=ledger.settings;cashAccounts=ledger.accounts;cloud.dirty=true;cloud.phase='pending';
   queueMicrotask(()=>pushCloud());storageSaveFailed=false;return true;
  }catch(e){storageSaveFailed=true;toast('ذخیره اطلاعات انجام نشد. فضای خالی دستگاه را بررسی کن و دوباره تلاش کن.','error');return false;}
 }
 try{
  const validated=validateBackup({version:1,obligations:next}),ledger=validateCashLedger({cashEntries:nextCashEntries,cashTransfers:nextCashTransfers,cashCategories:nextCashCategories,cashSettings:nextCashSettings,cashAccounts:nextCashAccounts,obligations:validated});
  const payload=JSON.stringify({version:1,obligations:validated,cashEntries:ledger.entries,cashTransfers:ledger.transfers,cashCategories:ledger.categories,cashSettings:ledger.settings,cashAccounts:ledger.accounts});
  try{localStorage.setItem(KEY,payload);}catch(_quota){pruneSafetyCheckpoints(1);localStorage.setItem(KEY,payload);}
  data=validated;cashEntries=ledger.entries;cashTransfers=ledger.transfers;cashCategories=ledger.categories;cashSettings=ledger.settings;cashAccounts=ledger.accounts;storageAvailable=true;storageSaveFailed=false;return true;
 }catch(e){storageAvailable=false;storageSaveFailed=true;toast('ذخیره اطلاعات انجام نشد. فضای خالی دستگاه را بررسی کن و دوباره تلاش کن.','error');return false;}
}
function save(){return commit(data);}
const state={cashAccountModal:null,cashTransferModal:null,cashCategoryModal:null,cashCategoryDeleteModal:null,categoryKind:'expense',categoryReportKind:'expense',cashCategoryReportMonth:null,datePicker:null,providerOpen:false,providerQuery:'',reminderFilter:'all',page:(location.hash==='#reminders'?'reminders':'dashboard'),reportType:'all',reportSpan:6,reportOffset:0,dashFilter:'all',hideAmounts:false,filter:'active',query:'',selectedId:null,detailTab:'schedule',scheduleFilter:'open',edit:null,deleteTarget:null,settleTarget:null,financeAuditOpen:false,restoreCandidate:null,calendarMonth:{y:todayJ.y,m:todayJ.m},selectedDay:todayISO,payment:null,wizardStep:1,draft:null,cashEntryModal:null,cashBalanceDateDraft:null};
function total(o){return o.installments.reduce((s,x)=>s+x.amount,0)}
function paid(o,installmentId){return o.payments.filter(p=>p.installmentId===installmentId&&!p.reversedAt).reduce((s,x)=>s+x.amount,0)}
function left(o,inst){return Math.max(0,inst.amount-paid(o,inst.id))}
function outstanding(o){return o.installments.reduce((s,i)=>s+left(o,i),0)}
function paidTotal(o){return total(o)-outstanding(o)}
/* 4.3 — safe financial invariants and contract-schedule early payments. */
function remainingInstallments(o){return o.installments.map(i=>({i,amount:left(o,i)})).filter(x=>x.amount>0).sort((a,b)=>a.i.due.localeCompare(b.i.due)||a.i.number-b.i.number);}
function bulkPaymentSummary(o){
 const rows=remainingInstallments(o);
 const amount=rows.reduce((sum,x)=>sum+x.amount,0);
 const future=rows.filter(x=>x.i.due>todayISO);
 return {rows,amount,futureCount:future.length,futureAmount:future.reduce((sum,x)=>sum+x.amount,0)};
}
function financialAudit(){
 let scheduled=0,received=0,remaining=0,activePayments=0,reversedPayments=0,installmentCount=0;
 const issues=[];
 for(const o of data){
  const perInst=new Map(o.installments.map(i=>[i.id,0]));
  for(const p of o.payments){
   if(p.reversedAt){reversedPayments++;continue;}
   activePayments++;
   if(!Number.isSafeInteger(p.amount)||p.amount<=0||!perInst.has(p.installmentId)){issues.push(`تراکنش نامعتبر در ${o.title}`);continue;}
   perInst.set(p.installmentId,perInst.get(p.installmentId)+p.amount);
  }
  for(const i of o.installments){
   installmentCount++;
   const sum=perInst.get(i.id)||0;
   if(!Number.isSafeInteger(i.amount)||i.amount<=0||!Number.isSafeInteger(sum)||sum>i.amount)issues.push(`مانده یا پرداخت نامعتبر در ${o.title}، قسط ${i.number}`);
   scheduled+=i.amount;received+=sum;remaining+=i.amount-sum;
  }
 }
 if(!Number.isSafeInteger(scheduled)||!Number.isSafeInteger(received)||!Number.isSafeInteger(remaining))issues.push('جمع کل مبالغ بیش از محدوده دقیق محاسبات است.');
 if(scheduled!==received+remaining)issues.push('جمع مبلغ اقساط با مجموع پرداخت‌ها و مانده برحساب نیست.');
 try{validateBackup({version:1,obligations:data});}catch(e){issues.push('ساختار داده‌ها: '+String(e.message||e));}
 return {scheduled,received,remaining,activePayments,reversedPayments,installmentCount,issues};
}
function financialAuditModal(){
 if(!state.financeAuditOpen)return '';
 const a=financialAudit();
 const syncUncertain=(cloud.user&&(cloud.phase!=='ready'||cloud.dirty||cloud.writing))||storageRecoveryNeeded;
 return `<div class="modal-backdrop audit-backdrop" data-action="audit-close"><section class="modal financial-audit-modal" role="dialog" aria-modal="true" aria-labelledby="audit-heading"><div class="modal-head"><h2 id="audit-heading">${icon('shield')} حسابرسی مانده و پرداخت‌ها</h2><button type="button" class="close-btn" data-action="audit-close" aria-label="بستن">${icon('close')}</button></div><p class="muted small">این بررسی فقط اطلاعات ذخیره‌شده را می‌خواند و هیچ مبلغ یا پرداختی را تغییر نمی‌دهد.</p><div class="financial-audit-grid"><div><span>جمع اقساط قراردادی</span><strong>${fmt(a.scheduled)} تومان</strong></div><div><span>پرداخت‌های معتبر</span><strong>${fmt(a.received)} تومان</strong></div><div><span>مانده اقساط</span><strong>${fmt(a.remaining)} تومان</strong></div><div><span>تراکنش فعال / ابطال‌شده</span><strong>${fnum(a.activePayments)} / ${fnum(a.reversedPayments)}</strong></div></div><div class="${a.issues.length?'financial-audit-warning':'financial-audit-good'}" role="status">${a.issues.length?`${fnum(a.issues.length)} مورد نیازمند بررسی پیدا شد. لطفاً پیش از تغییر اطلاعات، نسخه پشتیبان بگیر.`:`بررسی موفق: جمع اقساط = پرداخت‌های معتبر + مانده؛ ${fnum(a.installmentCount)} قسط کنترل شد.`}</div>${syncUncertain?`<div class="financial-audit-warning">توجه: حساب هنوز کاملاً همگام نشده یا حافظه مشکل دارد؛ این گزارش فقط مربوط به اطلاعات قابل مشاهده در همین دستگاه است.</div>`:''}${a.issues.length?`<ul class="financial-audit-errors">${a.issues.slice(0,8).map(x=>`<li>${escapeHTML(x)}</li>`).join('')}</ul>`:''}<p class="muted small">این یک کنترل حسابداری داخلی است؛ موجودی واقعی بانک، سود باقی‌مانده قرارداد و بازپرداخت زودهنگام را تأیید نمی‌کند.</p><button type="button" class="btn full" data-action="audit-close">بستن گزارش</button></section></div>`;
}
function bulkPaymentModal(){
 if(!state.settleTarget)return '';
 const o=data.find(x=>x.id===state.settleTarget);if(!o)return '';
 const s=bulkPaymentSummary(o);
 return `<div class="modal-backdrop bulk-backdrop" data-action="bulk-close"><section class="modal bulk-payment-modal" role="dialog" aria-modal="true" aria-labelledby="bulk-heading"><div class="modal-head"><h2 id="bulk-heading">${icon('credit')} ثبت یکجای اقساط باقیمانده</h2><button type="button" class="close-btn" data-action="bulk-close" aria-label="بستن">${icon('close')}</button></div><p class="muted">${escapeHTML(o.title)}</p><div class="financial-audit-grid"><div><span>تعداد اقساط باقی‌مانده</span><strong>${fnum(s.rows.length)}</strong></div><div><span>جمع مبلغ پرداختنی</span><strong>${fmt(s.amount)} تومان</strong></div><div><span>اقساط با موعد آینده</span><strong>${fnum(s.futureCount)}</strong></div><div><span>مبلغ اقساط آینده</span><strong>${fmt(s.futureAmount)} تومان</strong></div></div><div class="financial-audit-warning"><strong>توجه: این مبلغ، جمع مانده اقساط ثبت‌شده در قرارداد است؛ نه استعلام تسویه زودهنگام بانک.</strong><p>در این عملیات، سود و کارمزد آینده تخفیف نمی‌خورد و جدول اقساط تغییر نمی‌کند. فقط در صورتی ادامه بده که واقعاً همین مبلغ را پرداخت کرده باشی. برای تسویه با مبلغ متفاوت، ابتدا صورت‌حساب بانک و اقساط را تطبیق بده.</p></div><div class="field"><label for="bulk-confirm-text">برای ثبت ${fnum(s.rows.length)} پرداخت، واژه «تسویه» را وارد کن</label><input id="bulk-confirm-text" autocomplete="off" spellcheck="false" placeholder="تسویه" /></div><div class="row-inline"><button type="button" class="btn primary" data-action="bulk-confirm">ثبت پرداخت‌های یکجا</button><button type="button" class="btn" data-action="bulk-close">انصراف</button></div></section></div>`;
}
function confirmBulkPayment(){
 const o=data.find(x=>x.id===state.settleTarget);
 if(!o){state.settleTarget=null;render();return false;}
 if(cloud.user&&(cloud.phase!=='ready'||cloud.dirty||cloud.writing||cloudCacheChanged())){toast('برای ثبت یکجای پرداخت‌ها، ابتدا صبر کن تا اطلاعات ذخیره شوند.','error');return false;}
 if((document.getElementById('bulk-confirm-text')?.value||'').trim()!=='تسویه'){toast('برای تأیید، واژه «تسویه» را وارد کن.','error');return false;}
 const summary=bulkPaymentSummary(o);
 if(!summary.rows.length||!Number.isSafeInteger(summary.amount)||summary.amount<=0||o.payments.length+summary.rows.length>2500){toast('مجموع یا تعداد پرداخت‌ها معتبر نیست.','error');return false;}
 // One validated commit: either all installments get an actual payment record or none does.
 const note='پرداخت یکجای اقساط طبق مبالغ قراردادی';
 const payments=summary.rows.map(x=>({id:id(),installmentId:x.i.id,amount:x.amount,date:todayISO,note,accountId:defaultCashAccountId()}));
 const next=data.map(x=>x.id===o.id?{...x,payments:[...x.payments,...payments]}:x);
 if(!commit(next))return false;
 state.settleTarget=null;render();toast(`${fnum(payments.length)} پرداخت ثبت شد؛ جمع ${fmt(summary.amount)} تومان.`);return true;
}
function status(o,i){const remain=left(o,i);return remain<=0?'paid':i.due<todayISO?'overdue':i.due===todayISO?'soon':remain<i.amount?'partial':'open'}
function statusLabel(s){return {paid:'پرداخت‌شده',overdue:'عقب‌افتاده',soon:'سررسید امروز',partial:'پرداخت ناقص',open:'در انتظار'}[s]||s;}
function closest(){return data.flatMap(o=>o.installments.filter(i=>left(o,i)>0).map(i=>({o,i,rem:left(o,i)}))).sort((a,b)=>a.i.due.localeCompare(b.i.due));}

/* v3.5 reminder engine: local-only preferences, financial records remain unchanged. */
const REMINDER_STORAGE='ghestyar_reminder_prefs_v35';
const REMINDER_DEFAULT={enabled:true,lead:3,overdue:true,system:false};
function reminderScope(){return cloud.user?.id||'guest-local';}
function reminderKey(suffix){return REMINDER_STORAGE+'_'+suffix+'_'+reminderScope();}
function readReminder(key,fallback){try{const raw=localStorage.getItem(reminderKey(key));return raw===null?fallback:JSON.parse(raw);}catch(e){return fallback;}}
function writeReminder(key,value){try{localStorage.setItem(reminderKey(key),JSON.stringify(value));return true;}catch(e){toast('ذخیره تنظیمات یادآوری در این دستگاه ممکن نشد.','error');return false;}}
function reminderSettings(){const src=readReminder('settings',REMINDER_DEFAULT);return {
 enabled:src.enabled!==false,
 lead:[0,1,3,7].includes(src.lead)?src.lead:3,
 overdue:src.overdue!==false,
 system:src.system===true
};}
function todayLocalDate(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function daysUntil(due,now=todayLocalDate()){return Math.round((Date.parse(due+'T00:00:00Z')-Date.parse(now+'T00:00:00Z'))/86400000);}
function reminderList(){
 if(cloud.user && !['ready','pending','error'].includes(cloud.phase))return [];
 const cfg=reminderSettings();if(!cfg.enabled)return [];
 const snoozed=readReminder('snooze',{});const today=todayLocalDate();
 const items=[];
 for(const o of data)for(const i of o.installments){const remain=left(o,i);if(remain<=0)continue;
  const days=daysUntil(i.due,today);
  if(days<0&&!cfg.overdue)continue;
  if(days>cfg.lead)continue;
  if(snoozed[i.id]===today)continue;
  items.push({o,i,remain,days});
 }
 return items.sort((a,b)=>a.i.due.localeCompare(b.i.due)||a.o.title.localeCompare(b.o.title));
}
function reminderMiniBanner(){const all=reminderList();if(!all.length)return '';const late=all.filter(x=>x.days<0).length;
 return `<div class="reminder-alert-line"><strong>${icon('bell')} ${fnum(all.length)} قسط نیازمند پیگیری ${late?`· ${fnum(late)} معوق`:''}</strong><button class="btn subtle" data-nav="reminders">مشاهده یادآورها ${icon('chevron-left')}</button></div>`;
}
function reminderPage(){const cfg=reminderSettings(),all=reminderList(),late=all.filter(x=>x.days<0).length;
 const filt=state.reminderFilter||'all';const rows=all.filter(x=>filt==='all'||(filt==='overdue'&&x.days<0)||(filt==='today'&&x.days===0)||(filt==='upcoming'&&x.days>0));
 const hasSystem='Notification' in window&&'serviceWorker' in navigator&&window.isSecureContext;
 const permission=typeof Notification==='undefined'?'unsupported':Notification.permission;
 const desc=cfg.system&&permission==='granted'?'اعلان‌های قسط‌یار روی این دستگاه فعال است.':permission==='denied'?'اجازه نمایش اعلان در تنظیمات دستگاه بسته شده است.':'با اجازه تو، قسط‌یار می‌تواند سررسیدها را به تو یادآوری کند.';
 return `<section class="reminder-page" aria-label="مرکز یادآوری اقساط">
  <div class="reminder-hero"><div><h2>هیچ سررسیدی رو از قلم ننداز</h2><p>یادآوری‌ها از اقساط پرداخت‌نشده ساخته می‌شن و با ثبت پرداخت به‌روز می‌شن.</p></div><div class="reminder-count"><strong>${fnum(all.length)}</strong><span>مورد فعال</span></div></div>
  <section class="reminder-panel" aria-labelledby="reminder-list-title"><div class="panel-head"><h3 id="reminder-list-title">سررسیدهای نیازمند پیگیری</h3><small>${late?`${fnum(late)} قسط معوق`:''}</small></div>
   <div class="reminder-tabs" role="group" aria-label="فیلتر یادآورها">${[['all','همه'],['overdue','معوق'],['today','امروز'],['upcoming','نزدیک']].map(([v,label])=>`<button data-action="reminder-filter" data-value="${v}" class="${filt===v?'active':''}" aria-pressed="${filt===v}">${label}</button>`).join('')}</div>
   <div class="reminder-section" aria-live="polite">${rows.length?rows.slice(0,40).map(({o,i,remain,days})=>`<article class="reminder-item"><div class="reminder-main"><span class="reminder-level ${days<0?'overdue':''}">${days<0?`${fnum(-days)} روز تأخیر`:days===0?'سررسید امروز':`${fnum(days)} روز تا سررسید`}</span><strong>${escapeHTML(o.title)} · قسط ${fnum(i.number)}</strong><div class="reminder-meta">${jText(i.due,true)} · مانده: <span class="reminder-amount">${fmt(remain)} <small>تومان</small></span></div></div><div class="reminder-actions"><button class="btn primary" data-action="pay" data-ob="${o.id}" data-inst="${i.id}">ثبت پرداخت</button><button class="btn" data-action="reminder-snooze" data-inst="${i.id}">فردا یادآوری کن</button></div></article>`).join(''):'<div class="reminder-empty">'+icon('check')+'<strong>یادآور فعالی در این بخش نداری</strong><span>اقساط تسویه‌شده به‌صورت خودکار از یادآورها حذف می‌شوند.</span></div>'}${rows.length>40?`<p class="reminder-info">۴۰ مورد اول نمایش داده شده است؛ برای موارد بیشتر به فهرست تعهدات مراجعه کن.</p>`:''}</div>
  </section>
  <section class="reminder-panel reminder-settings" aria-label="تنظیمات یادآوری"><div class="panel-head"><h3>تنظیمات یادآوری</h3></div>
    <div class="reminder-setting-row"><div><label for="reminder-enabled">یادآورهای داخل برنامه</label><p>نمایش سررسیدها در خانه و زنگ هشدار</p></div><div class="reminder-toggle"><input id="reminder-enabled" type="checkbox" data-reminder-setting="enabled" ${cfg.enabled?'checked':''} aria-label="فعال بودن یادآوری"/></div></div>
    <div class="reminder-setting-row"><div><label for="reminder-lead">چند روز قبل یادآوری کنم؟</label><p>برای هر قسط پرداخت‌نشده</p></div><select id="reminder-lead" data-reminder-setting="lead" ${!cfg.enabled?'disabled':''}>${[[0,'روز سررسید'],[1,'۱ روز قبل'],[3,'۳ روز قبل'],[7,'۷ روز قبل']].map(([v,label])=>`<option value="${v}" ${cfg.lead===v?'selected':''}>${label}</option>`).join('')}</select></div>
    <div class="reminder-setting-row"><div><label for="reminder-overdue">نمایش اقساط معوق</label><p>تا زمان تسویه یا تعویق یک‌روزه</p></div><div class="reminder-toggle"><input id="reminder-overdue" type="checkbox" data-reminder-setting="overdue" ${cfg.overdue?'checked':''} ${!cfg.enabled?'disabled':''} aria-label="یادآوری اقساط معوق"/></div></div>
    <div class="reminder-setting-row"><div><label>اعلان گوشی</label><p>${desc}</p></div><button class="btn" data-action="reminder-permission" ${!hasSystem||!cfg.enabled||permission==='denied'||pushState.active?'disabled':''}>${cfg.system&&permission==='granted'?'غیرفعال‌کردن':'فعال‌کردن'}</button></div>
    <div class="reminder-setting-row reminder-background-row"><div><label>یادآوری وقتی برنامه بسته است</label><p>${pushStatusLabel()}</p></div><button class="btn ${pushState.active?'':'primary'}" data-action="push-toggle" ${!cfg.enabled||!pushSupported()||!cloud.user||!['ready','pending'].includes(cloud.phase)||pushState.loading?'disabled':''}>${pushState.loading?'در حال بررسی':pushState.active?'غیرفعال‌کردن یادآوری':'فعال‌کردن یادآوری'}</button></div>
  <div class="reminder-note">یادآوری‌های داخل برنامه در همین دستگاه نمایش داده می‌شوند. برای دریافت یادآوری حتی وقتی برنامه بسته است، این دستگاه را فعال کن. زمان دریافت اعلان به اتصال اینترنت و تنظیمات گوشی بستگی دارد.</div>
  </section>
 </section>`;
}

/* Ghestyar 3.6: optional account-bound, server-scheduled Web Push subscription. */
const pushState={active:false,loaded:false,loading:false,err:''};
function pushSupported(){return window.isSecureContext&&'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;}
function pushStatusLabel(){
 if(!cloud.user)return 'برای دریافت یادآوری روی چند دستگاه، ابتدا وارد حساب خودت شو.';
 if(!pushSupported())return 'یادآوری خارج از برنامه در این دستگاه در دسترس نیست؛ یادآوری‌های داخل برنامه همچنان فعال‌اند.';
 if(Notification.permission==='denied')return 'اجازه نمایش اعلان در تنظیمات دستگاه بسته شده است.';
 if(pushState.loading)return 'در حال بررسی تنظیمات یادآوری…';
 if(pushState.active)return 'یادآوری خارج از برنامه روی این دستگاه فعال است.';
 return 'برای دریافت یادآوری حتی وقتی برنامه بسته است، این دستگاه را فعال کن.';
}
function b64ToBytes(value){const padded=value.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-value.length%4)%4);return Uint8Array.from(atob(padded),x=>x.charCodeAt(0));}
function userTimeZone(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||'Asia/Tehran';}catch{return 'Asia/Tehran';}}
/* Supabase Functions distinguishes network/CORS, gateway and function errors.
 * Surface safe status details so a server setup problem is actionable on mobile.
 * Never log authorization headers, session tokens or function secrets. */
async function pushErrorMessage(error){
 const status=Number(error?.context?.status)||0;
 if(status===401||status===403)return 'برای فعال‌سازی یادآوری، دوباره وارد حساب خودت شو.';
 if(status===503||status===404)return 'یادآوری خارج از برنامه فعلاً در دسترس نیست. می‌توانی از یادآوری‌های داخل برنامه استفاده کنی.';
 return 'فعال‌سازی یادآوری انجام نشد. اتصال اینترنت و اجازه نمایش اعلان را بررسی کن و دوباره تلاش کن.';
}
async function callPushBackend(body){
 if(!cloud.client||!cloud.user)throw Error('ابتدا وارد حساب شو.');
 const {data,error}=await cloud.client.functions.invoke('ghestyar-push-subscribe',{body});
 if(error)throw Error(await pushErrorMessage(error));
 if(!data||data.error)throw Error('امکان فعال‌سازی یادآوری وجود ندارد.');
 return data;
}
async function refreshBackgroundPushState(){
 if(pushState.loading||!cloud.user||!pushSupported())return;
 pushState.loading=true;
 try{
  const sw=await registerReminderWorker(),sub=await sw?.pushManager?.getSubscription();
  if(!sub){pushState.active=false;pushState.loaded=true;return;}
  const response=await callPushBackend({action:'status',endpoint:sub.endpoint});
  pushState.active=response.enabled===true;pushState.err='';pushState.loaded=true;
 }catch(e){pushState.err=String(e.message||e);pushState.loaded=true;}
 finally{pushState.loading=false;if(state.page==='reminders')render();}
}
async function enableBackgroundPush(){
 if(!cloud.user||!['ready','pending'].includes(cloud.phase)){toast('ابتدا وارد حساب خودت شو و صبر کن تا اطلاعات ذخیره شوند.','error');return;}
 if(!pushSupported()){toast('یادآوری خارج از برنامه در این دستگاه در دسترس نیست.','error');return;}
 if(Notification.permission==='denied'){toast('اعلان‌ها در تنظیمات مرورگر مسدود هستند.','error');return;}
 // The permission request is initiated directly by the user's click, before awaits.
 let permission=Notification.permission;
 if(permission!=='granted'){try{permission=await Notification.requestPermission();}catch{permission='denied';}}
 if(permission!=='granted'){toast('اجازه ارسال اعلان داده نشد.','error');return;}
 pushState.loading=true;render();
 try{
  const key=(await callPushBackend({action:'public-key'})).publicKey;
  const sw=await registerReminderWorker();if(!sw?.pushManager)throw Error('PushManager در این مرورگر فعال نیست.');
  let subscription=await sw.pushManager.getSubscription();
  if(!subscription)subscription=await sw.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64ToBytes(key)});
  const cfg=reminderSettings();
  await callPushBackend({action:'subscribe',subscription:subscription.toJSON(),timezone:userTimeZone(),leadDays:cfg.lead,overdue:cfg.overdue});
  pushState.active=true;pushState.loaded=true;pushState.err='';
  // Do not display a second OS notification from the foreground-only reminder engine.
  if(cfg.system)writeReminder('settings',{...cfg,system:false});
  toast('یادآوری خارج از برنامه برای این دستگاه ثبت شد.');
 }catch(e){pushState.err=String(e.message||e);toast('فعال‌سازی یادآوری انجام نشد. اتصال اینترنت و اجازه اعلان را بررسی کن.','error');}
 finally{pushState.loading=false;render();}
}
async function disableBackgroundPush(quiet=false){
 if(!pushSupported()){pushState.active=false;return true;}
 pushState.loading=true;if(!quiet)render();
 let remoteOK=true;
 try{
  const sw=await registerReminderWorker(),sub=await sw?.pushManager?.getSubscription();
  if(sub){
    try{if(cloud.user)await callPushBackend({action:'unsubscribe',endpoint:sub.endpoint});}catch(e){remoteOK=false;console.warn('Push unregister:',e.message);}
    await sub.unsubscribe();
  }
  pushState.active=false;pushState.loaded=true;pushState.err='';
  if(!quiet)toast(remoteOK?'یادآوری این دستگاه غیرفعال شد.':'یادآوری این دستگاه غیرفعال شد؛ ممکن است تغییر آن کمی زمان ببرد.');
 }catch(e){pushState.err='امکان تغییر تنظیمات یادآوری وجود ندارد. اتصال اینترنت را بررسی کن و دوباره تلاش کن.';if(!quiet)toast(pushState.err,'error');remoteOK=false;}
 finally{pushState.loading=false;if(!quiet)render();}
 return remoteOK;
}
async function syncBackgroundPushPrefs(){
 if(!pushState.active||!cloud.user)return;
 const cfg=reminderSettings();
 if(!cfg.enabled){await disableBackgroundPush();return;}
 try{const sw=await registerReminderWorker(),sub=await sw?.pushManager?.getSubscription();
  if(!sub)return;
  await callPushBackend({action:'subscribe',subscription:sub.toJSON(),timezone:userTimeZone(),leadDays:cfg.lead,overdue:cfg.overdue});
 }catch(e){toast('تنظیمات یادآوری ذخیره نشد. اتصال اینترنت را بررسی کن و دوباره تلاش کن.','error');}
}
async function syncPushSnooze(inst){
 if(!pushState.active||!cloud.user)return;
 try{await callPushBackend({action:'snooze',installmentId:inst,timezone:userTimeZone()});}
 catch(e){toast('یادآوری این قسط فقط در همین دستگاه به تعویق افتاد.','error');}
}
let reminderWorker=null;
function registerReminderWorker(){if(!('serviceWorker' in navigator)||!window.isSecureContext)return Promise.resolve(null);if(reminderWorker)return Promise.resolve(reminderWorker);
 return navigator.serviceWorker.register('./reminder-sw.js',{scope:'./'}).then(r=>(reminderWorker=r)).catch(e=>(console.warn('Reminder service worker:',e),null));
}
async function requestReminderPermission(){if(pushState.active){toast('یادآوری وقتی برنامه بسته است فعال است؛ برای جلوگیری از تکرار، اعلان داخل برنامه غیرفعال شد.');return;}const config=reminderSettings();if(!config.enabled){toast('اول یادآورهای داخل برنامه را فعال کن.');return;}
 if(config.system){writeReminder('settings',{...config,system:false});render();toast('اعلان گوشی غیرفعال شد.');return;}
 if(!('Notification' in window)||!window.isSecureContext){toast('مرورگر فعلی از اعلان پشتیبانی نمی‌کند.','error');return;}
 if(Notification.permission==='denied'){toast('دسترسی اعلان از تنظیمات مرورگر مسدود شده است.','error');return;}
 // Trigger permission only from the user's click (before awaiting any promises).
 let permission=Notification.permission;
 try{if(permission!=='granted')permission=await Notification.requestPermission();}catch(e){toast('دریافت اجازه اعلان ممکن نشد.','error');return;}
 if(permission!=='granted'){toast('اجازه اعلان داده نشد؛ یادآورهای داخل برنامه فعال می‌مانند.');return;}
 const sw=await registerReminderWorker();if(!sw){toast('فعال‌سازی اعلان برای این مرورگر ممکن نیست.','error');return;}
 writeReminder('settings',{...config,system:true});render();toast('اعلان گوشی فعال شد؛ فقط زمان بازبودن برنامه بررسی می‌شود.');
 await maybeSystemReminder();
}
let reminderSending=false;
async function maybeSystemReminder(){
 if(reminderSending||pushState.active||document.visibilityState!=='visible')return;
 if(cloud.user&&!['ready','pending'].includes(cloud.phase))return;
 const cfg=reminderSettings();if(!cfg.enabled||!cfg.system||!window.isSecureContext||!('Notification' in window)||Notification.permission!=='granted')return;
 const today=todayLocalDate();if(readReminder('last-system',null)===today)return;
 const items=reminderList();if(!items.length)return;
 reminderSending=true;
 try{const sw=await registerReminderWorker();if(!sw)return;
  const late=items.filter(x=>x.days<0).length;
  await sw.showNotification('قسط‌یار | یادآوری سررسید',{body:`${fnum(items.length)} قسط نیازمند پیگیری${late?` · ${fnum(late)} معوق`:''}. برای جزئیات وارد قسط‌یار شو.`,tag:'ghestyar-due-'+reminderScope()+'-'+today,dir:'rtl',lang:'fa',data:{url:new URL('./#reminders',location.href).href}});
  writeReminder('last-system',today);
 }catch(e){console.warn('Notification not shown:',e);}finally{reminderSending=false;}
}
function obligationStatus(o){return outstanding(o)<=0?'paid':o.installments.some(i=>status(o,i)==='overdue')?'overdue':'open';}
function nav(page){state.page=page;state.query='';state.filter=page==='obligations'?'active':'all';state.payment=null;state.edit=null;render();window.scrollTo({top:0,behavior:'instant'});}
const types={loan:{label:'وام بانکی',icon:'building',class:''},purchase:{label:'خرید قسطی',icon:'bag',class:'purchase'},other:{label:'بدهی شخصی',icon:'user',class:'other'}};
function typeicon(type){const x=types[type]||types.other;return `<span class="type-icon ${x.class}">${icon(x.icon)}</span>`;}
function tag(s){const key=s==='partial'?'soon':s;return `<span class="tag ${key}">${statusLabel(s)}</span>`;}
function themeButton(){const dark=document.documentElement.dataset.theme==='dark';const name=dark?'روشن':'تاریک';return `<button class="icon-btn theme-toggle" type="button" data-action="toggle-theme" aria-label="فعال کردن حالت ${name}" title="حالت ${name}" aria-pressed="${dark}">${icon(dark?'sun':'moon')}<span class="theme-button-label">${dark?'روشن':'شب'}</span></button>`;}
function applyTheme(theme, persist=true){
  const dark=theme==='dark';
  document.documentElement.dataset.theme=dark?'dark':'light';
  document.querySelector('meta[name="theme-color"]').setAttribute('content',dark?'#091229':'#eef3ff');
  if(persist){try{localStorage.setItem('ghestyar_theme_v1',dark?'dark':'light');}catch(e){}}
  document.querySelectorAll('.theme-toggle').forEach(button=>{button.innerHTML=icon(dark?'sun':'moon')+`<span class="theme-button-label">${dark?'روشن':'شب'}</span>`;button.setAttribute('aria-label',`فعال کردن حالت ${dark?'روشن':'تاریک'}`);button.title=`حالت ${dark?'روشن':'تاریک'}`;button.setAttribute('aria-pressed',String(dark));});
}
if(window.matchMedia){try{window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',event=>{let stored=null;try{stored=localStorage.getItem('ghestyar_theme_v1');}catch(e){}if(stored!=='light'&&stored!=='dark')applyTheme(event.matches?'dark':'light',false);});}catch(e){}}
function accountAccessButton(){
 const signedIn=Boolean(cloud.user);
 const help=signedIn?'مدیریت حساب من':'ورود یا ساخت حساب';
 const iconName=signedIn?'user-circle':'login';
 const label=signedIn?'حساب من':'ورود';
 const phaseClass=signedIn?'signed-in':'signed-out';
 const detail=signedIn?`<span class="account-state-label">${cloud.phase==='ready'?'اطلاعات به‌روز':cloud.phase==='pending'?'در حال ذخیره':cloud.phase==='conflict'?'نیاز به بررسی':cloud.phase==='error'?'اتصال برقرار نیست':cloud.phase==='loading'?'در حال آماده‌سازی':'حساب فعال'}</span>`:'';
 return `<button class="account-trigger ${phaseClass} is-${cloud.phase}" type="button" data-action="account-open" aria-label="${help}" title="${help}">${icon(iconName)}<span class="account-trigger-text"><span class="account-main-label">${label}</span>${detail}</span>${signedIn?'<span class="cloud-dot" aria-hidden="true"></span>':''}</button>`;
}
function header(){
 const h={dashboard:['خلاصه وضعیت مالی','خانه'],obligations:['مدیریت وام‌ها و خریدها','تعهدات من'],add:['ثبت اطلاعات در چند قدم','تعهد جدید'],detail:['مشاهده و پرداخت اقساط','جزئیات تعهد'],calendar:['برنامه پرداخت‌ها','تقویم اقساط'],reminders:['سررسیدهای مهم','یادآوری‌ها'],reports:['مرور وضعیت مالی','گزارش‌های من'],settings:['شخصی‌سازی برنامه','تنظیمات'],cashflow:['مدیریت پول شخصی','درآمد و هزینه']}[state.page]||['مدیریت ساده امور مالی','قسط‌یار'];
 const noticeCount=reminderList().length;
 return `<header class="topbar personal-header neo-header"><div class="personal-header-title neo-header-title"><span class="neo-page-mark"><img src="./logo.svg" alt="" /></span><div><p class="page-kicker">${h[0]}</p><h1 class="page-title">${h[1]}</h1></div></div><div class="toolbar personal-toolbar neo-toolbar"><button class="neo-header-add btn primary" data-nav="add">${icon('plus')} افزودن تعهد</button><button type="button" class="icon-btn personal-top-icon top-settings" data-nav="settings" title="تنظیمات" aria-label="تنظیمات">${icon('sliders')}</button><button type="button" class="icon-btn personal-top-icon top-reminders" data-nav="reminders" title="یادآوری‌ها" aria-label="یادآوری‌ها${noticeCount?'؛ '+fnum(noticeCount)+' قسط نیازمند توجه':''}">${icon('clock')}${noticeCount?'<span class="personal-notice-dot"></span>':''}</button><button type="button" class="personal-sync top-account ${cloud.phase==='error'||cloud.phase==='conflict'?'is-warning':''}" data-action="account-open" title="حساب من" aria-label="حساب من"><span class="personal-sync-icon">${icon('user-badge')}</span><span class="personal-sync-dot"></span><span>حساب من</span></button></div></header>`;
}
const navItems=[['dashboard','home','خانه'],['obligations','wallet','تعهدات'],['calendar','calendar','تقویم اقساط']];
function sidebar(){
 const active=k=>state.page===k||(state.page==='detail'&&k==='obligations');
 return `<aside class="sidebar personal-sidebar neo-sidebar"><div class="brand neo-brand"><div class="brand-logo"><img src="./logo.svg" alt="قسط‌یار"></div><div><h1>قسط‌یار</h1><span>مدیریت ساده اقساط و هزینه‌ها</span></div></div><div class="nav-label">فضای من</div><nav class="nav" aria-label="بخش‌های اصلی">${navItems.map(([k,ic,t])=>`<button class="${active(k)?'active':''}" data-nav="${k}" ${active(k)?'aria-current="page"':''}>${icon(ic)}<span>${t}</span></button>`).join('')}<button class="personal-add-side" data-nav="add">${icon('plus')}<span>افزودن تعهد</span></button></nav><div class="nav-label personal-secondary-label">بیشتر</div><nav class="nav personal-secondary-nav" aria-label="امکانات بیشتر">${[['cashflow','wallet','درآمد و هزینه'],['reports','chart','گزارش‌های مالی'],['reminders','bell','یادآوری‌ها'],['settings','settings','تنظیمات']].map(([k,ic,t])=>`<button class="${active(k)?'active':''}" data-nav="${k}">${icon(ic)}<span>${t}</span></button>`).join('')}</nav><div class="sidebar-bottom"><div class="personal-sidebar-foot"><span class="personal-sync-dot"></span>مدیریت مالی، ساده و یک‌جا</div></div></aside>`;
}
function bottomNav(){return `<div class="mobile-nav-dock" aria-label="ناوبری سریع"><button type="button" class="mobile-add-fab" data-nav="add" aria-label="افزودن تعهد جدید" title="افزودن تعهد جدید">${icon('plus')}</button><nav class="bottom-nav personal-bottom-nav neo-bottom-nav" aria-label="ناوبری موبایل">${[['dashboard','home','خانه'],['obligations','wallet','تعهدات'],['calendar','calendar','تقویم'],['cashflow','wallet','پول من'],['reports','chart','گزارش‌ها']].map(([k,ic,t])=>`<button type="button" data-nav="${k}" class="${(state.page===k||(state.page==='detail'&&k==='obligations')?'active':'')}" ${state.page===k?'aria-current="page"':''} aria-label="${t}">${icon(ic)}<span>${t}</span></button>`).join('')}</nav></div>`;}
function dashboard(){
 const open=closest();
 const monthRows=data.flatMap(o=>o.installments.filter(i=>{const j=jalali(i.due);return j.y===todayJ.y&&j.m===todayJ.m;}).map(i=>({o,i,rem:left(o,i)})));
 const monthDue=monthRows.reduce((n,x)=>n+x.i.amount,0);
 const monthRemain=monthRows.reduce((n,x)=>n+x.rem,0);
 const monthPaid=Math.max(0,monthDue-monthRemain);
 const monthPercent=monthDue?Math.min(100,Math.round(100*monthPaid/monthDue)):0;
 const monthOpenCount=monthRows.filter(x=>x.rem>0).length;
 const overdue=open.filter(x=>x.i.due<todayISO),overdueAmount=overdue.reduce((n,x)=>n+x.rem,0);
 const totalSchedule=data.reduce((n,o)=>n+o.installments.reduce((m,i)=>m+i.amount,0),0);
 const totalRemain=data.reduce((n,o)=>n+outstanding(o),0);
 const paidTotal=Math.max(0,totalSchedule-totalRemain);
 const percent=totalSchedule?Math.min(100,Math.round(100*paidTotal/totalSchedule)):0;
 const activeCount=data.filter(o=>outstanding(o)>0).length;
 const unpaidCount=open.length,focus=open[0];
 const cutoffDate=new Date(todayISO+'T12:00:00Z');cutoffDate.setUTCDate(cutoffDate.getUTCDate()+30);
 const cutoff=cutoffDate.toISOString().slice(0,10);
 const next30=open.filter(x=>x.i.due>=todayISO&&x.i.due<=cutoff&&x!==focus).slice(0,5);
 const currentKey=reportMonthKey(todayISO);
 const cashflow=cashflowForecast(6);
 // RTL timeline: newest month is the first flex item, therefore shown on the right.
 const chartMonths=Array.from({length:6},(_,k)=>currentKey-k);
 const monthSpends=chartMonths.map(k=>data.reduce((sum,o)=>sum+o.payments.filter(p=>!p.reversedAt&&reportMonthKey(p.date)===k).reduce((v,p)=>v+p.amount,0),0));
 const maxChart=Math.max(1,...monthSpends);
 const money=n=>state.hideAmounts?'••••••':fmt(n);
 if(!data.length)return `<div class="neo-dashboard"><section class="neo-empty-state"><div class="neo-empty-illustration"><img src="./logo.svg" alt="" /></div><span class="neo-eyebrow">به قسط‌یار خوش آمدی</span><h2>اقساطت، همیشه روبه‌راه</h2><p>وام‌ها و خریدهای اقساطی رو ثبت کن؛ قسط بعدی و مانده پرداخت‌ها رو اینجا می‌بینی.</p><button class="btn primary" data-nav="add">${icon('plus')} افزودن اولین تعهد</button>${!cloud.user?'<button class="btn" data-action="account-open">ورود به حساب</button>':''}</section></div>`;
 return `<div class="neo-dashboard">
  <div class="neo-dash-top"><div><span class="neo-eyebrow">خلاصه اقساط شخصی</span><h2>برنامه پرداخت من</h2></div><button class="neo-quiet-action" data-nav="obligations">مشاهده تعهدات ${icon('chevron-left')}</button></div>
  <div class="neo-dashboard-layout"><div class="neo-col-primary">
   <section class="neo-balance" aria-label="خلاصه این ماه"><div class="neo-balance-head"><div class="neo-balance-symbol"><img src="./logo.svg" alt="" /></div><div><span class="neo-kicker">ماه جاری · ${jmonths[todayJ.m-1]} ${fnum(todayJ.y)}</span><h3>باقی‌مانده اقساط این ماه</h3></div><button class="neo-privacy" data-action="toggle-amounts" aria-label="${state.hideAmounts?'نمایش':'مخفی کردن'} مبالغ">${icon(state.hideAmounts?'eye':'eyeoff')}</button></div><div class="neo-balance-value"><span class="neo-balance-number" dir="ltr">${money(monthRemain)}</span><span>تومان</span></div><p class="neo-balance-context">از مجموع <b>${money(monthDue)}</b> تومان سررسید این ماه · ${fnum(monthOpenCount)} قسط باقی‌مانده</p><div class="neo-track-head"><span>${fnum(monthPercent)}٪ از اقساط این ماه پرداخت شده</span><strong>${money(monthPaid)} تومان</strong></div><div class="neo-track" role="progressbar" aria-label="درصد پرداخت اقساط این ماه" aria-valuenow="${monthPercent}" aria-valuemin="0" aria-valuemax="100"><i style="width:${monthPercent}%"></i></div></section>
   <section class="neo-next-card"><div class="neo-card-heading"><div><span class="neo-kicker">اقدام بعدی</span><h3>${focus?(focus.i.due<todayISO?'قسط معوق':'پرداخت بعدی'):'همه اقساط تسویه شده'}</h3></div><span class="neo-date-chip">${icon('calendar')} ${focus?jText(focus.i.due):'—'}</span></div>${focus?`<div class="neo-next-content">${typeicon(focus.o.type)}<div class="neo-next-label"><strong>${escapeHTML(focus.o.title)}</strong><span>قسط ${fnum(focus.i.number)} · ${escapeHTML(focus.o.party)}</span></div><div class="neo-next-amount">${money(focus.rem)} <small>تومان</small></div></div><div class="neo-next-footer"><span>${focus.i.due<todayISO?'نیازمند پیگیری':focus.i.due===todayISO?'سررسید امروز':'سررسید نزدیک'}</span><div><button class="btn" data-action="view" data-ob="${focus.o.id}">جزئیات</button><button class="btn primary" data-action="pay" data-ob="${focus.o.id}" data-inst="${focus.i.id}">پرداخت ${icon('chevron-left')}</button></div></div>`:`<p class="neo-empty-message">در حال حاضر قسط پرداخت‌نشده‌ای نداری.</p><button class="btn" data-nav="obligations">مشاهده سوابق</button>`}</section>
   <div class="neo-stat-grid"><div class="neo-stat"><div class="neo-stat-icon">${icon('wallet')}</div><span>مانده همه ماه‌ها</span><strong>${money(totalRemain)}</strong><small>تومان · جدا از مانده ماه</small></div><div class="neo-stat"><div class="neo-stat-icon">${icon('calendar')}</div><span>اقساط باز این ماه</span><strong>${fnum(monthOpenCount)}</strong><small>قسط</small></div><div class="neo-stat"><div class="neo-stat-icon">${icon('chart')}</div><span>تعهد فعال</span><strong>${fnum(activeCount)}</strong><small>مورد</small></div></div>
   <section class="neo-due-card"><div class="neo-card-heading"><div><span class="neo-kicker">برنامه من</span><h3>سررسیدهای ۳۰ روز آینده</h3></div><button class="neo-quiet-action" data-nav="calendar">تقویم کامل ${icon('chevron-left')}</button></div>${next30.length?`<div class="neo-due-timeline">${next30.map(({o,i,rem})=>`<div class="neo-due-item"><div class="neo-due-marker"></div><div class="neo-due-info"><strong>${escapeHTML(o.title)}</strong><span>${jText(i.due,true)} · قسط ${fnum(i.number)}</span></div><div class="neo-due-side"><b>${money(rem)}</b><small>تومان</small></div><button data-action="pay" data-ob="${o.id}" data-inst="${i.id}" aria-label="ثبت پرداخت ${escapeHTML(o.title)}">${icon('chevron-left')}</button></div>`).join('')}</div>`:'<p class="neo-empty-message">تا ۳۰ روز آینده قسط دیگری نداری.</p>'}</section>
  </div><aside class="neo-col-secondary">
   <section class="neo-month-card"><div class="neo-card-heading"><div><span class="neo-kicker">ماه جاری</span><h3>جمع‌بندی ${jmonths[todayJ.m-1]}</h3></div>${icon('calendar')}</div><div class="neo-month-rows"><div><span>کل اقساط ماه</span><b>${money(monthDue)} <small>تومان</small></b></div><div><span>پرداخت‌شده</span><b class="neo-ok">${money(monthPaid)} <small>تومان</small></b></div><div><span>باقی‌مانده ماه</span><b class="neo-highlight">${money(monthRemain)} <small>تومان</small></b></div></div><div class="neo-month-wave"></div></section>
   <section class="neo-chart-card"><div class="neo-card-heading"><div><span class="neo-kicker">گزارش شخصی</span><h3>پرداخت‌های ۶ ماه اخیر</h3></div>${icon('chart')}</div><div class="neo-chart-body" aria-label="مبالغ پرداختی شش ماه گذشته">${chartMonths.map((k,index)=>`<div class="neo-chart-column"><span title="${money(monthSpends[index])} تومان" style="height:${Math.max(5,Math.round(100*monthSpends[index]/maxChart))}%"></span><small>${reportShortLabel(k)}</small></div>`).join('')}</div><button class="neo-quiet-action" data-nav="reports">گزارش دقیق ${icon('chevron-left')}</button></section>
   ${overdue.length?`<button class="neo-overdue" data-nav="reminders">${icon('bell')}<span><strong>${fnum(overdue.length)} قسط معوق</strong><small>${money(overdueAmount)} تومان مانده</small></span>${icon('chevron-left')}</button>`:''}
  </aside></div>
  ${cashflowCardHTML(cashflow,money)}
 </div>`;
}

/* v3.4 read-only report model: distinguish scheduled due dates from actual payment dates. */
function reportMonthKey(iso){const j=jalali(iso);return j.y*12+j.m-1;}
function reportCurrentKey(){return todayJ.y*12+todayJ.m-1;}
function reportLabel(key){const y=Math.floor(key/12),m=(key%12+12)%12+1;return `${jmonths[m-1]} ${fnum(y)}`;}
function reportShortLabel(key){return jmonths[(key%12+12)%12];}
/* 4.5.0 — cash-flow forecast based only on unpaid contractual installments.
   Prior-month arrears are rolled into the current month's immediate cash need.
   No forecast values are persisted and no income/expense assumptions are invented. */
function cashflowForecast(span=6){
 // Keep the horizon bounded and integral; this model is read-only and never persisted.
 span=Math.max(1,Math.min(24,Math.floor(Number(span)||6)));
 const current=reportCurrentKey();
 const rows=Array.from({length:span},(_,i)=>({key:current+i,amount:0,count:0,overdueAmount:0,obligations:new Set()}));
 const byKey=new Map(rows.map(row=>[row.key,row]));
 let overdueAmount=0,overdueCount=0;
 for(const o of data){
  // Aggregate valid, non-reversed payments once per obligation (O(payments + installments)).
  const paidByInstallment=new Map();
  for(const payment of o.payments){
   if(payment.reversedAt)continue;
   paidByInstallment.set(payment.installmentId,(paidByInstallment.get(payment.installmentId)||0)+payment.amount);
  }
  for(const inst of o.installments){
   const key=reportMonthKey(inst.due);
   if(key>=current+span)continue;
   const target=byKey.get(key<current?current:key);
   if(!target)continue;
   const remaining=Math.max(0,inst.amount-(paidByInstallment.get(inst.id)||0));
   if(!Number.isSafeInteger(remaining)||remaining<=0)continue;
   target.amount+=remaining;
   target.count++;
   target.obligations.add(o.id);
   if(inst.due<todayISO){target.overdueAmount+=remaining;overdueAmount+=remaining;overdueCount++;}
  }
 }
 const normalized=rows.map(row=>({...row,obligationsCount:row.obligations.size}));
 const total=normalized.reduce((sum,row)=>sum+row.amount,0);
 const peak=normalized.reduce((best,row)=>row.amount>(best?.amount||0)?row:best,null);
 return {rows:normalized,total,peak:peak?.amount>0?peak:null,installments:normalized.reduce((sum,row)=>sum+row.count,0),overdueAmount,overdueCount};
}
function cashflowCardHTML(forecast,money){
 const max=Math.max(1,...forecast.rows.map(row=>row.amount));
 const summary=(label,value,note)=>`<div class="neo-cashflow-kpi"><span>${label}</span><strong>${value}</strong><small>${note}</small></div>`;
 return `<section class="neo-cashflow-card" aria-labelledby="cashflow-title">
  <div class="neo-card-heading"><div><span class="neo-kicker">برنامه‌ریزی مالی</span><h3 id="cashflow-title">برآورد درآمد و هزینه</h3><p class="neo-cashflow-subtitle">نیاز پرداخت از ماه جاری تا پنج ماه آینده</p></div><span class="neo-cashflow-mark">${icon('chart')}</span></div>
  <div class="neo-cashflow-summary">
   ${summary('مجموع نیاز ۶ ماه',`${money(forecast.total)} <small>تومان</small>`,'با احتساب معوقات قبلی')}
   ${summary('سنگین‌ترین ماه',forecast.peak?`${reportLabel(forecast.peak.key)}<small>${money(forecast.peak.amount)} تومان</small>`:'—','بیشترین مبلغ موردنیاز')}
   ${summary('اقساط باز در بازه',fnum(forecast.installments),'قسط در تعهدهای ثبت‌شده')}
  </div>
  ${forecast.installments?`<div class="neo-cashflow-grid" dir="rtl">${forecast.rows.map((row,index)=>`<article class="neo-cashflow-month ${index===0?'current':''} ${row.overdueAmount?'has-overdue':''}" data-cashflow-month="${row.key}">
    <div class="neo-cashflow-month-head"><strong>${reportLabel(row.key)}</strong>${index===0?'<span>ماه جاری</span>':''}</div>
    <div class="neo-cashflow-amount" dir="ltr">${money(row.amount)} <small>تومان</small></div>
    <div class="neo-cashflow-meter" role="meter" aria-label="سهم مبلغ ${reportLabel(row.key)} از سنگین‌ترین ماه" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(row.amount/max*100)}"><i style="width:${Math.round(row.amount/max*100)}%"></i></div>
    <div class="neo-cashflow-meta"><span>${fnum(row.count)} قسط</span><span>${fnum(row.obligationsCount)} تعهد</span></div>
    ${row.overdueAmount?`<small class="neo-cashflow-overdue">شامل ${money(row.overdueAmount)} تومان معوق · <button type="button" class="neo-cashflow-overdue-link" data-action="overdue">مشاهده معوقات</button></small>`:''}
    <button type="button" class="neo-cashflow-month-open" data-action="cashflow-month" data-month-key="${row.key}" aria-label="مشاهده اقساط ${reportLabel(row.key)}">مشاهده اقساط ${icon('chevron-left')}</button>
   </article>`).join('')}</div>`:`<div class="neo-cashflow-empty">در شش ماه پیش رو قسط پرداخت‌نشده‌ای در برنامه ثبت‌شده وجود ندارد.</div>`}
  <p class="neo-cashflow-note">مبنای پیش‌بینی، مانده اقساط ثبت‌شده است؛ درآمد، هزینه‌های روزمره و خریدهای ثبت‌نشده در این محاسبه نیستند. معوقات ماه‌های قبل نیز در نیاز ماه جاری لحاظ شده‌اند.</p>
  <div class="neo-cashflow-actions"><button class="neo-quiet-action" data-nav="cashflow">مدیریت درآمد و هزینه‌ها ${icon('chevron-left')}</button><button class="neo-quiet-action" data-nav="calendar">مشاهده سررسیدها در تقویم ${icon('chevron-left')}</button><button class="neo-quiet-action" data-nav="reports">گزارش مالی کامل ${icon('chevron-left')}</button></div>
 </section>`;
}
/* 4.6.0 — personal cash ledger and six-month forecast. */
function cashEntryOccurrenceDate(entry,key){
 const entryKey=reportMonthKey(entry.date);
 if(entry.recurrence==='once')return entryKey===key?entry.date:null;
 if(key<entryKey)return null;
 const start=jalali(entry.date);
 return addJMonth(entry.date,key-entryKey,start.d);
}
function cashEntryOccurrences(entry,key,fromDate=todayISO){
 const date=cashEntryOccurrenceDate(entry,key);
 return date&&date>=fromDate?entry.amount:0;
}
function isoDayOffset(iso,days){const date=parseISO(iso);date.setUTCDate(date.getUTCDate()+days);return asISO(date);}

function activeCashAccounts(){return cashAccounts.filter(a=>!a.archived);}
function cashAccountById(accountId){return cashAccounts.find(a=>a.id===accountId)||null;}
function defaultCashAccountId(){return 'cash-main';}
function cashAccountName(accountId){return cashAccountById(accountId)?.name||'حساب اصلی';}
function cashAccountCurrentBalance(account){
 if(!account||!account.configured)return null;
 let balance=account.balance;
 const firstKey=reportMonthKey(account.balanceDate||todayISO),lastKey=reportMonthKey(todayISO);
 for(const entry of cashEntries){
  if((entry.accountId||'cash-main')!==account.id)continue;
  for(let key=firstKey;key<=lastKey;key++){
   const date=cashEntryOccurrenceDate(entry,key);
   if(!date||date<=account.balanceDate||date>todayISO)continue;
   balance+=entry.kind==='income'?entry.amount:-entry.amount;
  }
 }
 for(const obligation of data)for(const payment of obligation.payments){
  if(payment.reversedAt||payment.date<=account.balanceDate||payment.date>todayISO)continue;
  if((payment.accountId||'cash-main')===account.id)balance-=payment.amount;
 }
 // A transfer is a paired movement. Its original movement is retained even
 // after reversal; the reversal is a second, opposite movement on reversedAt.
 for(const transfer of cashTransfers){
  if(transfer.date>account.balanceDate&&transfer.date<=todayISO){
   if(transfer.fromAccountId===account.id)balance-=transfer.amount;
   if(transfer.toAccountId===account.id)balance+=transfer.amount;
  }
  if(transfer.reversedAt&&transfer.reversedAt>account.balanceDate&&transfer.reversedAt<=todayISO){
   if(transfer.fromAccountId===account.id)balance+=transfer.amount;
   if(transfer.toAccountId===account.id)balance-=transfer.amount;
  }
 }
 return balance;
}
function cashTransferEligibleAccounts(){return activeCashAccounts().filter(a=>a.configured);}
function cashAccountOptions(selected='cash-main',includeLabel=false){
 const accounts=activeCashAccounts();
 return `${includeLabel?'<option value="">انتخاب حساب</option>':''}${accounts.map(a=>`<option value="${a.id}" ${selected===a.id?'selected':''}>${escapeHTML(a.name)}${a.configured?'':' · موجودی ثبت نشده'}</option>`).join('')}`;
}
function cashAccountsPanel(){
 const accounts=activeCashAccounts(),known=accounts.filter(a=>a.configured);
 const total=known.reduce((sum,a)=>sum+(cashAccountCurrentBalance(a)||0),0);
 const allKnown=accounts.length>0&&known.length===accounts.length;
 const labels={bank:'حساب بانکی',cash:'وجه نقد',wallet:'کیف پول دیجیتال',other:'سایر'};
 const symbols={bank:'building',cash:'wallet',wallet:'wallet',other:'credit-card'};
 return `<section class="cash-accounts-panel"><div class="cash-accounts-head"><div><h3>حساب‌ها و کیف پول‌های من</h3><p>${fnum(accounts.length)} حساب فعال · موجودی‌ها مستقل ثبت می‌شوند</p></div><button type="button" class="btn primary" data-action="cash-account-add">${icon('plus')} افزودن حساب</button></div><div class="cash-accounts-total"><span>${allKnown?'مجموع موجودی فعلی':'مجموع موجودی ثبت‌شده · برخی حساب‌ها ناقص‌اند'}</span><strong>${state.hideAmounts?'••••••':fmt(total)} <small>تومان</small></strong></div><div class="cash-account-list">${accounts.map(a=>{const current=cashAccountCurrentBalance(a);return `<article class="cash-account-item"><span class="cash-account-symbol">${icon(symbols[a.type]||'wallet')}</span><div class="cash-account-info"><strong>${escapeHTML(a.name)}</strong><small>${labels[a.type]||'سایر'} · ${a.configured?'موجودی ثبت‌شده: '+jText(a.balanceDate,true):'موجودی ثبت نشده'}</small></div><strong class="cash-account-balance">${a.configured?(state.hideAmounts?'••••':fmt(current)):'—'} <small>تومان</small></strong><div class="cash-account-actions"><button type="button" data-action="cash-account-edit" data-id="${a.id}">ویرایش</button>${a.id!=='cash-main'?`<button type="button" data-action="cash-account-archive" data-id="${a.id}">بایگانی</button>`:''}</div></article>`;}).join('')}</div><small class="muted">موجودی فعلی هر حساب از تاریخ مبنای خودش با درآمدها، هزینه‌ها، پرداخت‌های اقساط و انتقال‌های بین حسابی محاسبه می‌شود.</small></section>`;
}
function cashAccountOpen(accountId=''){
 const account=cashAccountById(accountId);
 state.cashAccountModal=account?{...account}:{id:'',name:'',type:'bank',balance:0,configured:true,balanceDate:todayISO,archived:false};
 render();
}
function cashAccountModalView(){
 const a=state.cashAccountModal;if(!a)return '';
 const types={bank:'حساب بانکی',cash:'وجه نقد',wallet:'کیف پول دیجیتال',other:'سایر'};
 return `<div class="modal-backdrop cash-account-backdrop" data-action="cash-account-close"><section class="modal cash-account-modal" role="dialog" aria-modal="true" aria-labelledby="cash-account-title"><div class="modal-head"><h2 id="cash-account-title">${a.id?'ویرایش حساب':'افزودن حساب یا کیف پول'}</h2><button type="button" class="close-btn" data-action="cash-account-close" aria-label="بستن">${icon('close')}</button></div><div class="modal-form"><div class="field"><label for="cash-account-name">نام حساب *</label><input id="cash-account-name" maxlength="50" value="${escapeHTML(a.name)}" placeholder="مثلاً بانک ملت - کارت اصلی"></div><div class="field"><label for="cash-account-type">نوع حساب</label><select id="cash-account-type">${Object.entries(types).map(([k,v])=>`<option value="${k}" ${a.type===k?'selected':''}>${v}</option>`).join('')}</select></div><div class="field"><label for="cash-account-balance">موجودی پایان روز (تومان) *</label><input id="cash-account-balance" data-money-input="true" inputmode="numeric" value="${escapeHTML(groupedInput(a.balance))}" placeholder="مثلاً ۲۵,۰۰۰,۰۰۰"></div><div class="field"><label>تاریخ موجودی *</label>${dateFieldButton('cash-account-date',jText(a.balanceDate||todayISO,true),'cash-account-balance')}</div><small class="muted">موجودی باید مربوط به پایان روز انتخابی باشد. درآمدها، هزینه‌ها و پرداخت‌های بعد از آن به‌صورت خودکار در موجودی فعلی حساب می‌شوند.</small><div class="row-inline"><button type="button" class="btn primary" data-action="cash-account-save">${icon('check')} ذخیره حساب</button><button type="button" class="btn" data-action="cash-account-close">انصراف</button></div></div></section></div>`;
}
function cashAccountSave(){
 const a=state.cashAccountModal;if(!a)return;
 const name=document.getElementById('cash-account-name')?.value.trim()||'',type=document.getElementById('cash-account-type')?.value||'bank',raw=document.getElementById('cash-account-balance')?.value??'',balance=number(raw),balanceDate=a.balanceDate||todayISO;
 if(name.length<2||name.length>50||!['bank','cash','wallet','other'].includes(type)||raw.trim()===''||!Number.isSafeInteger(balance)||balance<0||balance>1e12||!validISO(balanceDate)||balanceDate>todayISO){toast('نام، نوع، موجودی یا تاریخ حساب را بررسی کن.','error');return;}
 if(!a.id&&cashAccounts.length>=50){toast('حداکثر ۵۰ حساب قابل ثبت است.','error');return;}
 const record={id:a.id||('cash-'+id()),name,type,balance,configured:true,balanceDate,archived:false};
 const next=cashAccounts.some(x=>x.id===record.id)?cashAccounts.map(x=>x.id===record.id?record:x):[...cashAccounts,record];
 if(!commit(data,cashEntries,cashSettings,next))return;
 state.cashAccountModal=null;state.datePicker=null;render();toast(a.id?'حساب به‌روزرسانی شد.':'حساب جدید اضافه شد.');
}
function cashTransferOpen(){
 const eligible=cashTransferEligibleAccounts();
 if(eligible.length<2){toast('برای انتقال وجه، دست‌کم دو حساب فعال با موجودی ثبت‌شده لازم است.','error');return;}
 state.cashTransferModal={fromAccountId:eligible[0].id,toAccountId:eligible[1].id,amount:'',date:todayISO,note:''};
 render();
}
function cashTransferModalView(){
 const t=state.cashTransferModal;if(!t)return '';
 const accounts=cashTransferEligibleAccounts();
 if(accounts.length<2)return '';
 const options=(selected)=>accounts.map(a=>`<option value="${a.id}" ${selected===a.id?'selected':''}>${escapeHTML(a.name)}</option>`).join('');
 const source=cashAccountById(t.fromAccountId),destination=cashAccountById(t.toAccountId),sourceBalance=source?cashAccountCurrentBalance(source):null;
 return `<div class="modal-backdrop cash-transfer-backdrop" data-action="cash-transfer-close"><section class="modal cash-transfer-modal" role="dialog" aria-modal="true" aria-labelledby="cash-transfer-heading"><div class="modal-head"><h2 id="cash-transfer-heading">انتقال وجه بین حساب‌ها</h2><button type="button" class="close-btn" data-action="cash-transfer-close" aria-label="بستن">${icon('close')}</button></div><div class="modal-form"><div class="field"><label for="cash-transfer-from">حساب مبدأ *</label><select id="cash-transfer-from">${options(t.fromAccountId)}</select></div><div class="field"><label for="cash-transfer-to">حساب مقصد *</label><select id="cash-transfer-to">${options(t.toAccountId)}</select></div><div class="cash-transfer-balance-note">${source?`موجودی فعلی حساب مبدأ: <strong>${state.hideAmounts?'••••':fmt(sourceBalance)} تومان</strong><br>تاریخ مبنای مبدأ: ${jText(source.balanceDate,true)}`:'حساب مبدأ را انتخاب کن.'}${destination?`<br>تاریخ مبنای مقصد: ${jText(destination.balanceDate,true)}`:''}<br>موجودی مبنا پایان روز است؛ اگر تاریخ انتقال در یا پیش از تاریخ مبنای هر حساب باشد، اثر آن برای همان حساب از قبل در موجودی مبنا لحاظ‌شده فرض می‌شود. برای اعمال تغییر، تاریخ انتقال باید بعد از تاریخ مبنای آن حساب باشد.</div><div class="field"><label for="cash-transfer-amount">مبلغ انتقال (تومان) *</label><input id="cash-transfer-amount" data-money-input="true" inputmode="numeric" autocomplete="off" value="${escapeHTML(groupedInput(t.amount))}" placeholder="مثلاً ۲,۰۰۰,۰۰۰"></div><div class="field"><label>تاریخ انتقال *</label>${dateFieldButton('cash-transfer-date',jText(t.date||todayISO,true),'cash-transfer')}</div><div class="field"><label for="cash-transfer-note">توضیحات (اختیاری)</label><input id="cash-transfer-note" maxlength="250" value="${escapeHTML(t.note||'')}" placeholder="مثلاً انتقال برای خرید"></div><div class="row-inline"><button type="button" class="btn primary" data-action="cash-transfer-save">${icon('check')} ثبت انتقال</button><button type="button" class="btn" data-action="cash-transfer-close">انصراف</button></div></div></section></div>`;
}
function cashTransferSave(){
 const t=state.cashTransferModal;if(!t)return;
 t.fromAccountId=document.getElementById('cash-transfer-from')?.value||'';
 t.toAccountId=document.getElementById('cash-transfer-to')?.value||'';
 t.amount=document.getElementById('cash-transfer-amount')?.value||'';
 t.note=document.getElementById('cash-transfer-note')?.value.trim()||'';
 const amount=number(t.amount),from=cashAccountById(t.fromAccountId),to=cashAccountById(t.toAccountId),date=t.date||todayISO;
 if(!from||!to||from.archived||to.archived||!from.configured||!to.configured||from.id===to.id||!Number.isSafeInteger(amount)||amount<=0||amount>1e12||!validISO(date)||date>todayISO||t.note.length>250){toast('حساب مبدأ و مقصد، مبلغ یا تاریخ انتقال را بررسی کن.','error');return;}
 if(cashTransfers.length>=5000){toast('تعداد سوابق انتقال به سقف مجاز رسیده است.','error');return;}
 const current=cashAccountCurrentBalance(from);
 if(current!==null&&date>from.balanceDate&&amount>current&&!window.confirm(`مبلغ انتقال از موجودی فعلی «${from.name}» بیشتر است. موجودی این حساب منفی می‌شود. با این حال انتقال ثبت شود؟`))return;
 const record={id:id(),fromAccountId:from.id,toAccountId:to.id,amount,date,note:t.note};
 if(!commit(data,cashEntries,cashSettings,cashAccounts,[...cashTransfers,record]))return;
 state.cashTransferModal=null;state.datePicker=null;render();toast('انتقال وجه ثبت شد؛ مجموع موجودی حساب‌ها تغییر نکرد.');
}
function reverseCashTransfer(transferId){
 const transfer=cashTransfers.find(x=>x.id===transferId);if(!transfer||transfer.reversedAt)return;
 const reason=window.prompt('دلیل ابطال انتقال را وارد کن (حداکثر ۲۰۰ نویسه):','ثبت اشتباه');
 if(reason===null)return;
 if(!reason.trim()||reason.trim().length>200){toast('دلیل ابطال را وارد کن.','error');return;}
 if(!window.confirm(`انتقال ${fmt(transfer.amount)} تومانی از «${cashAccountName(transfer.fromAccountId)}» به «${cashAccountName(transfer.toAccountId)}» باطل شود؟ سابقه حفظ می‌شود و اثر مالی آن از امروز برمی‌گردد.`))return;
 const next=cashTransfers.map(x=>x.id===transfer.id?{...x,reversedAt:todayISO,reverseReason:reason.trim()}:x);
 if(!commit(data,cashEntries,cashSettings,cashAccounts,next))return;
 render();toast('انتقال باطل شد؛ سابقه آن حفظ و اثر مالی معکوس ثبت شد.');
}

function cashLedgerForecast(span=6){
 span=Math.max(1,Math.min(24,Math.floor(Number(span)||6)));
 const installmentModel=cashflowForecast(span);
 const rows=installmentModel.rows.map(row=>({key:row.key,income:0,expense:0,installments:row.amount,installmentCount:row.count,overdueAmount:row.overdueAmount,obligationsCount:row.obligationsCount,net:0,balance:null}));
 const accounts=activeCashAccounts(),balanceKnown=accounts.length>0&&accounts.every(a=>a.configured);
 let historicalIncome=0,historicalExpense=0,historicalPayments=0;
 if(balanceKnown)for(const account of accounts){
  const firstKey=reportMonthKey(account.balanceDate||todayISO),lastKey=reportMonthKey(todayISO);
  for(const entry of cashEntries){
   if((entry.accountId||'cash-main')!==account.id)continue;
   for(let key=firstKey;key<=lastKey;key++){
    const date=cashEntryOccurrenceDate(entry,key);
    if(!date||date<=account.balanceDate||date>todayISO)continue;
    if(entry.kind==='income')historicalIncome+=entry.amount;else historicalExpense+=entry.amount;
   }
  }
  for(const obligation of data)for(const payment of obligation.payments){
   if(payment.reversedAt||payment.date<=account.balanceDate||payment.date>todayISO)continue;
   if((payment.accountId||'cash-main')===account.id)historicalPayments+=payment.amount;
  }
 }
 const openingBalance=balanceKnown?accounts.reduce((sum,a)=>sum+(cashAccountCurrentBalance(a)||0),0):null;
 const balanceDate=todayISO;
 const forecastStartDate=balanceKnown?isoDayOffset(todayISO,1):todayISO;
 const activeIds=new Set(accounts.map(a=>a.id));
 for(const entry of cashEntries){
  if(!activeIds.has(entry.accountId||'cash-main'))continue;
  for(const row of rows){
   const amount=cashEntryOccurrences(entry,row.key,forecastStartDate);
   if(entry.kind==='income')row.income+=amount;else row.expense+=amount;
  }
 }
 let running=balanceKnown?openingBalance:0;
 for(const row of rows){row.net=row.income-row.expense-row.installments;if(balanceKnown){running+=row.net;row.balance=running;}}
 const totalIncome=rows.reduce((n,r)=>n+r.income,0),totalExpense=rows.reduce((n,r)=>n+r.expense,0),totalInstallments=rows.reduce((n,r)=>n+r.installments,0),totalNet=totalIncome-totalExpense-totalInstallments;
 return {rows,balanceKnown,balanceDate,opening:openingBalance,anchorBalance:openingBalance,historicalIncome,historicalExpense,historicalPayments,forecastStartDate,totalIncome,totalExpense,totalInstallments,totalNet,ending:balanceKnown?running:null,minimum:balanceKnown?Math.min(openingBalance,...rows.map(r=>r.balance)):null,shortage:balanceKnown?rows.filter(r=>r.balance<0):[],overdueAmount:installmentModel.overdueAmount,overdueCount:installmentModel.overdueCount};
}
function cashEntryOpen(kind='expense',entryId=''){
 const entry=cashEntries.find(x=>x.id===entryId);
 const entryKind=entry?.kind||(kind==='income'?'income':'expense');
 const fallbackCategory=cashCategories.find(c=>c.kind===entryKind);
 state.cashEntryModal=entry?{...entry,categoryId:entry.categoryId||cashCategoryByName(entryKind,entry.category)?.id||fallbackCategory?.id}:{id:'',kind:entryKind,title:'',amount:'',date:todayISO,recurrence:'once',category: fallbackCategory?.name||'',categoryId:fallbackCategory?.id||'',note:'',accountId:defaultCashAccountId()};
 if(!state.cashEntryModal.accountId)state.cashEntryModal.accountId=defaultCashAccountId();
 render();
}
function cashEntryModal(){
 const e=state.cashEntryModal;if(!e)return '';
 const income=e.kind==='income',categories=cashCategories.filter(c=>c.kind===e.kind);
 const selected=e.categoryId||cashCategoryByName(e.kind,e.category)?.id||categories[0]?.id||'';
 return `<div class="modal-backdrop cash-entry-backdrop" data-action="cash-entry-close"><section class="modal cash-entry-modal" role="dialog" aria-modal="true" aria-labelledby="cash-entry-heading"><div class="modal-head"><h2 id="cash-entry-heading">${e.id?'ویرایش':'ثبت'} ${income?'درآمد':'هزینه'}</h2><button type="button" class="close-btn" data-action="cash-entry-close" aria-label="بستن">${icon('close')}</button></div><div class="cash-kind-switch"><button type="button" class="${income?'active':''}" data-action="cash-entry-kind" data-kind="income">${icon('arrow-down-left')} درآمد</button><button type="button" class="${!income?'active':''}" data-action="cash-entry-kind" data-kind="expense">${icon('arrow-up-left')} هزینه</button></div><div class="modal-form"><div class="field"><label for="cash-title">عنوان *</label><input id="cash-title" maxlength="80" value="${escapeHTML(e.title)}" placeholder="${income?'مثلاً حقوق ماهانه':'مثلاً اجاره خانه'}" /></div><div class="field"><label for="cash-amount">مبلغ (تومان) *</label><input id="cash-amount" data-money-input="true" inputmode="numeric" value="${escapeHTML(groupedInput(e.amount))}" placeholder="مثلاً ۳۰,۰۰۰,۰۰۰" /></div><div class="field"><label for="cash-account-id">حساب دریافت / پرداخت</label><select id="cash-account-id">${cashAccountOptions(e.accountId||defaultCashAccountId())}</select></div><div class="field"><label>تاریخ شروع / سررسید *</label>${dateFieldButton('cash-entry-date',jText(e.date,true),'cash')}</div><div class="form-grid cash-entry-grid"><div class="field"><label for="cash-category">دسته‌بندی</label><select id="cash-category">${categories.map(c=>`<option value="${escapeHTML(c.id)}" ${selected===c.id?'selected':''}>${escapeHTML(c.name)}</option>`).join('')}</select><small class="muted">برای افزودن یا ویرایش دسته‌بندی‌ها، از بخش مدیریت دسته‌بندی‌ها استفاده کن.</small></div><div class="field"><label for="cash-recurrence">تکرار</label><select id="cash-recurrence"><option value="once" ${e.recurrence==='once'?'selected':''}>فقط یک‌بار</option><option value="monthly" ${e.recurrence==='monthly'?'selected':''}>هر ماه</option></select></div></div><div class="field"><label for="cash-note">یادداشت (اختیاری)</label><input id="cash-note" maxlength="250" value="${escapeHTML(e.note)}" placeholder="توضیح کوتاه" /></div><div class="row-inline"><button type="button" class="btn primary" data-action="cash-entry-save">${icon('check')} ذخیره</button><button type="button" class="btn" data-action="cash-entry-close">انصراف</button></div></div></section></div>`;
}
function cashCategoryManagerPanel(){
 const kind=state.categoryKind==='income'?'income':'expense';
 const list=cashCategories.filter(c=>c.kind===kind);
 const count=kind==='income'?'درآمد':'هزینه';
 return `<section class="panel cash-category-panel"><div class="panel-head"><div><h3>مدیریت دسته‌بندی‌ها</h3><small>دسته‌بندی‌های پیش‌فرض و شخصی ${count}‌ها</small></div>${icon('list')}</div><div class="cash-category-toolbar"><div class="cash-category-tabs" role="group" aria-label="نوع دسته‌بندی"><button type="button" class="${kind==='income'?'active':''}" data-action="cash-category-kind" data-kind="income">درآمدها</button><button type="button" class="${kind==='expense'?'active':''}" data-action="cash-category-kind" data-kind="expense">هزینه‌ها</button></div><button type="button" class="btn primary" data-action="cash-category-add">${icon('plus')} دسته‌بندی جدید</button></div>${cloud.user?`<div class="cash-info-note">${icon('info')} برای حفظ دسته‌بندی‌های شخصی، همه دستگاه‌های متصل به این حساب باید نسخه ۴.۹.۰ یا جدیدتر قسط‌یار را اجرا کنند.</div>`:''}<div class="cash-category-list">${list.map(c=>{const used=cashEntries.filter(e=>e.categoryId===c.id).length;return `<article class="cash-category-item"><span>${icon(c.isDefault?'shield':'list')}</span><div><strong>${escapeHTML(c.name)}</strong><small>${c.isDefault?'پیش‌فرض و ثابت':`شخصی · ${fnum(used)} تراکنش`}</small></div>${c.isDefault?`<span class="muted" title="دسته‌بندی پیش‌فرض قابل تغییر نیست">${icon('shield')}</span>`:`<div class="cash-category-actions"><button type="button" data-action="cash-category-edit" data-id="${escapeHTML(c.id)}" aria-label="ویرایش ${escapeHTML(c.name)}">${icon('edit')}</button><button type="button" data-action="cash-category-delete" data-id="${escapeHTML(c.id)}" aria-label="حذف ${escapeHTML(c.name)}">${icon('trash')}</button></div>`}</article>`;}).join('')}</div><p class="cashflow-footnote">دسته‌بندی‌های پیش‌فرض قابل حذف یا تغییر نام نیستند. برای حذف دسته‌بندی شخصی دارای تراکنش، ابتدا باید مقصد جایگزین انتخاب شود.</p></section>`;
}
function cashCategoryReportPanel(){
 const kind=state.categoryReportKind==='income'?'income':'expense';
 const monthKey=Number.isSafeInteger(state.cashCategoryReportMonth)?state.cashCategoryReportMonth:reportCurrentKey();
 const groups=new Map();
 for(const entry of cashEntries){
  if(entry.kind!==kind)continue;
  const occurrence=cashEntryOccurrenceDate(entry,monthKey);if(!occurrence)continue;
  const category=cashCategoryById(entry.categoryId)||cashCategoryByName(kind,entry.category);
  if(!category)continue;
  const current=groups.get(category.id)||{id:category.id,name:category.name,amount:0,count:0};current.amount+=entry.amount;current.count++;groups.set(category.id,current);
 }
 const rows=[...groups.values()].sort((a,b)=>b.amount-a.amount||a.name.localeCompare(b.name,'fa'));
 const total=rows.reduce((sum,row)=>sum+row.amount,0),max=rows[0]?.amount||1;
 const current=reportCurrentKey(),options=Array.from({length:16},(_,i)=>current-12+i);
 return `<section class="panel cash-category-report"><div class="panel-head"><div><h3>گزارش بر اساس دسته‌بندی</h3><small>جمع مبالغ ثبت‌شده و تکرارشونده در ماه انتخابی</small></div>${icon('chart')}</div><div class="cash-category-report-head"><div class="cash-category-tabs" role="group" aria-label="نوع گزارش"><button type="button" class="${kind==='income'?'active':''}" data-action="cash-category-report-kind" data-kind="income">درآمد</button><button type="button" class="${kind==='expense'?'active':''}" data-action="cash-category-report-kind" data-kind="expense">هزینه</button></div><select id="cash-category-report-month" aria-label="ماه گزارش">${options.map(key=>`<option value="${key}" ${key===monthKey?'selected':''}>${reportLabel(key)}</option>`).join('')}</select></div><div class="cash-category-report-total"><span>مجموع ${kind==='income'?'درآمد':'هزینه'} · ${reportLabel(monthKey)}</span><strong>${state.hideAmounts?'••••••':fmt(total)} تومان</strong></div>${rows.length?rows.map(row=>`<div class="cash-category-report-row"><div><strong>${escapeHTML(row.name)}</strong><small>${fnum(row.count)} مورد · ${total?fnum(Math.round(row.amount/total*100)):'۰'}٪ از مجموع</small></div><b>${state.hideAmounts?'••••':fmt(row.amount)} تومان</b><div class="cash-category-meter"><i style="width:${Math.round(row.amount/max*100)}%"></i></div></div>`).join(''):`<div class="cash-empty"><strong>برای این ماه موردی ثبت نشده است</strong><p>با ثبت درآمد یا هزینه، گزارش دسته‌بندی در این قسمت نمایش داده می‌شود.</p></div>`}<p class="cashflow-footnote">درآمدها و هزینه‌های یک‌باره و تکرارشونده براساس ماه انتخابی محاسبه می‌شوند. انتقال بین حساب‌ها در این گزارش وارد نمی‌شود.</p></section>`;
}
function cashCategoryModalView(){
 const c=state.cashCategoryModal;if(!c)return '';
 return `<div class="modal-backdrop cash-category-backdrop" data-action="cash-category-modal-close"><section class="modal cash-category-modal" role="dialog" aria-modal="true" aria-labelledby="cash-category-modal-title"><div class="modal-head"><h2 id="cash-category-modal-title">${c.id?'ویرایش دسته‌بندی':'دسته‌بندی جدید'}</h2><button type="button" class="close-btn" data-action="cash-category-modal-close" aria-label="بستن">${icon('close')}</button></div><div class="modal-form"><div class="field"><label>نوع دسته‌بندی</label><input value="${c.kind==='income'?'درآمد':'هزینه'}" disabled /></div><div class="field"><label for="cash-category-name">نام دسته‌بندی *</label><input id="cash-category-name" maxlength="50" value="${escapeHTML(c.name)}" placeholder="مثلاً آموزش یا نگهداری خودرو" autocomplete="off" /></div><p class="muted small">نام باید بین ۲ تا ۵۰ نویسه باشد و در همین گروه تکراری نباشد.</p><div class="row-inline"><button type="button" class="btn primary" data-action="cash-category-save">${icon('check')} ذخیره</button><button type="button" class="btn" data-action="cash-category-modal-close">انصراف</button></div></div></section></div>`;
}
function cashCategoryDeleteView(){
 const modal=state.cashCategoryDeleteModal;if(!modal)return '';
 const category=cashCategoryById(modal.id);if(!category)return '';
 const used=cashEntries.filter(e=>e.categoryId===category.id).length;
 const replacements=cashCategories.filter(c=>c.kind===category.kind&&c.id!==category.id);
 return `<div class="modal-backdrop cash-category-backdrop" data-action="cash-category-delete-close"><section class="modal cash-category-modal" role="dialog" aria-modal="true" aria-labelledby="cash-category-delete-title"><div class="modal-head"><h2 id="cash-category-delete-title">حذف دسته‌بندی</h2><button type="button" class="close-btn" data-action="cash-category-delete-close" aria-label="بستن">${icon('close')}</button></div><div class="modal-form"><p>دسته‌بندی «<strong>${escapeHTML(category.name)}</strong>» حذف شود؟</p>${used?`<div class="cash-warning-note">${icon('alert-triangle')} این دسته‌بندی به ${fnum(used)} تراکنش متصل است. برای حفظ سوابق، همه آن‌ها به دسته‌بندی جایگزین منتقل می‌شوند.</div><div class="field"><label for="cash-category-replacement">دسته‌بندی جایگزین *</label><select id="cash-category-replacement">${replacements.map(c=>`<option value="${escapeHTML(c.id)}">${escapeHTML(c.name)}</option>`).join('')}</select></div>`:`<p class="muted small">هیچ تراکنشی به این دسته‌بندی متصل نیست.</p>`}<div class="row-inline"><button type="button" class="btn danger" data-action="cash-category-delete-confirm">${icon('trash')} ${used?'انتقال تراکنش‌ها و حذف':'حذف دسته‌بندی'}</button><button type="button" class="btn" data-action="cash-category-delete-close">انصراف</button></div></div></section></div>`;
}
function cashCategorySave(){
 const modal=state.cashCategoryModal;if(!modal)return;
 const name=document.getElementById('cash-category-name')?.value.trim()||'';
 if(name.length<2||name.length>50){toast('نام دسته‌بندی باید بین ۲ تا ۵۰ نویسه باشد.','error');return;}
 const duplicate=cashCategories.find(c=>c.kind===modal.kind&&categoryNameKey(c.name)===categoryNameKey(name)&&c.id!==modal.id);
 if(duplicate){toast('این نام در همین گروه قبلاً ثبت شده است.','error');return;}
 let nextCategories;
 if(modal.id){
  const existing=cashCategoryById(modal.id);if(!existing||existing.isDefault){toast('دسته‌بندی پیش‌فرض قابل ویرایش نیست.','error');return;}
  nextCategories=cashCategories.map(c=>c.id===existing.id?{...c,name}:c);
  const nextEntries=cashEntries.map(e=>e.categoryId===existing.id?{...e,category:name}:e);
  if(!commit(data,nextEntries,cashSettings,cashAccounts,cashTransfers,nextCategories))return;
 }else{
  if(cashCategories.length>=200){toast('حداکثر ۲۰۰ دسته‌بندی قابل ثبت است.','error');return;}
  const record={id:'cat-'+id(),name,kind:modal.kind,isDefault:false};nextCategories=[...cashCategories,record];
  if(!commit(data,cashEntries,cashSettings,cashAccounts,cashTransfers,nextCategories))return;
 }
 state.cashCategoryModal=null;render();toast(modal.id?'نام دسته‌بندی و سوابق آن به‌روزرسانی شد.':'دسته‌بندی جدید اضافه شد.');
}
function cashCategoryDeleteConfirm(){
 const modal=state.cashCategoryDeleteModal;if(!modal)return;
 const category=cashCategoryById(modal.id);if(!category||category.isDefault){toast('دسته‌بندی پیش‌فرض قابل حذف نیست.','error');state.cashCategoryDeleteModal=null;render();return;}
 const used=cashEntries.filter(e=>e.categoryId===category.id);
 let nextEntries=cashEntries;
 if(used.length){
  const replacementId=document.getElementById('cash-category-replacement')?.value||'';
  const replacement=cashCategoryById(replacementId);
  if(!replacement||replacement.kind!==category.kind||replacement.id===category.id){toast('یک دسته‌بندی جایگزین معتبر انتخاب کن.','error');return;}
  nextEntries=cashEntries.map(e=>e.categoryId===category.id?{...e,categoryId:replacement.id,category:replacement.name}:e);
 }
 const nextCategories=cashCategories.filter(c=>c.id!==category.id);
 if(!commit(data,nextEntries,cashSettings,cashAccounts,cashTransfers,nextCategories))return;
 state.cashCategoryDeleteModal=null;render();toast(used.length?'تراکنش‌ها به دسته‌بندی جایگزین منتقل و دسته‌بندی حذف شد.':'دسته‌بندی حذف شد.');
}
function cashCategoryKindChange(kind){state.categoryKind=kind==='income'?'income':'expense';render();}
function cashTransfersPanel(){
 const rows=cashTransfers.slice().sort((a,b)=>b.date.localeCompare(a.date)||String(b.id).localeCompare(String(a.id))).map(t=>`<article class="cash-transfer-row"><span class="cash-transfer-icon">${icon('transfer')}</span><div class="cash-transfer-main"><strong>از ${escapeHTML(cashAccountName(t.fromAccountId))} به ${escapeHTML(cashAccountName(t.toAccountId))}</strong><small>${jText(t.date,true)}${t.note?' · '+escapeHTML(t.note):''}</small>${t.reversedAt?`<span class="cash-transfer-status">باطل‌شده در ${jText(t.reversedAt,true)}</span><small>دلیل: ${escapeHTML(t.reverseReason||'—')}</small>`:''}</div><b class="cash-transfer-amount">${state.hideAmounts?'••••':fmt(t.amount)} <small>تومان</small></b>${!t.reversedAt?`<div class="cash-transfer-actions"><button type="button" class="danger" data-action="cash-transfer-reverse" data-id="${t.id}">ابطال انتقال</button></div>`:''}</article>`).join('');
 return `<section class="panel cash-transfer-panel"><div class="panel-head"><div><h3>انتقال‌های بین حسابی</h3><small>${fnum(cashTransfers.length)} سابقه · خارج از درآمد و هزینه · اصلاح با ابطال و ثبت مجدد</small></div></div>${rows?`<div class="cash-transfer-list">${rows}</div>`:`<div class="cash-transfer-empty"><strong>هنوز انتقالی ثبت نشده است</strong><br>برای جابه‌جایی پول بین حساب‌های خودت، گزینه «انتقال وجه» را انتخاب کن.</div>`}</section>`;
}
function cashflowPage(){
 const model=cashLedgerForecast(6),money=v=>state.hideAmounts?'••••••':fmt(v);
 const rows=model.rows.map((r,i)=>`<article class="cash-month-card ${i===0?'current':''} ${model.balanceKnown&&r.balance<0?'negative':''}"><div class="cash-month-top"><strong>${reportLabel(r.key)}</strong>${i===0?'<span>ماه جاری</span>':''}</div><div class="cash-month-net">${model.balanceKnown?`موجودی پایان ماه (برآورد): <b>${money(r.balance)} تومان</b>`:`مانده برآوردی: <b>${r.net>=0?'+':''}${money(r.net)} تومان</b>`}</div><div class="cash-month-lines"><span>درآمد <b>${money(r.income)}</b></span><span>هزینه <b>${money(r.expense)}</b></span><span>اقساط <b>${money(r.installments)}</b></span></div>${r.overdueAmount?`<small class="cash-overdue-note">شامل ${money(r.overdueAmount)} تومان معوق</small>`:''}</article>`).join('');
 const entries=cashEntries.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(e=>`<article class="cash-ledger-row ${e.kind}"><span class="cash-ledger-icon">${icon(e.kind==='income'?'arrow-down-left':'arrow-up-left')}</span><div class="cash-ledger-main"><strong>${escapeHTML(e.title)}</strong><small>${escapeHTML(e.category)} · ${escapeHTML(cashAccountName(e.accountId||'cash-main'))} · ${jText(e.date,true)} · ${e.recurrence==='monthly'?'ماهانه':'یک‌باره'}</small>${e.note?`<small>${escapeHTML(e.note)}</small>`:''}</div><b class="cash-ledger-amount">${e.kind==='income'?'+':'−'}${money(e.amount)} <small>تومان</small></b><div class="cash-ledger-actions"><button type="button" data-action="cash-entry-edit" data-id="${e.id}" aria-label="ویرایش ${escapeHTML(e.title)}">${icon('edit')}</button><button type="button" data-action="cash-entry-delete" data-id="${e.id}" aria-label="حذف ${escapeHTML(e.title)}">${icon('trash')}</button></div></article>`).join('');
 return `<section class="cashflow-page"><div class="cashflow-intro"><div><span class="neo-kicker">مدیریت مالی شخصی</span><h2>درآمد و هزینه من</h2><p>درآمدها و هزینه‌ها را ثبت کن تا در کنار اقساط، تصویر روشن‌تری از ماه‌های آینده داشته باشی.</p></div><div class="cashflow-add-actions"><button class="btn primary" data-action="cash-entry-open" data-kind="income">${icon('plus')} ثبت درآمد</button><button class="btn" data-action="cash-entry-open" data-kind="expense">${icon('plus')} ثبت هزینه</button><button class="btn" data-action="cash-transfer-open" ${cashTransferEligibleAccounts().length<2?'disabled title="برای انتقال، دو حساب با موجودی ثبت‌شده لازم است"':''}>${icon('transfer')} انتقال وجه</button></div></div>
 ${cashAccountsPanel()}
 ${cashTransfersPanel()}
 ${cashCategoryManagerPanel()}
 ${cashCategoryReportPanel()}
 <div class="cash-kpi-grid"><article><span>درآمد برآوردی · ۶ ماه</span><strong>${money(model.totalIncome)} <small>تومان</small></strong></article><article><span>هزینه‌های برآوردی · ۶ ماه</span><strong>${money(model.totalExpense)} <small>تومان</small></strong></article><article><span>اقساط و تعهدات · ۶ ماه</span><strong>${money(model.totalInstallments)} <small>تومان</small></strong></article><article class="${model.balanceKnown&&model.ending<0?'negative':''}"><span>${model.balanceKnown?'مانده پایان ماه ششم':'مانده برآوردی شش‌ماهه'}</span><strong>${model.balanceKnown?money(model.ending):`${model.totalNet>=0?'+':''}${money(model.totalNet)}`} <small>تومان</small></strong></article></div>
 ${!model.balanceKnown?`<div class="cash-info-note">${icon('info')} هنوز موجودی حساب‌ها را ثبت نکرده‌ای؛ فعلاً جمع درآمد، هزینه و اقساط را می‌بینی. پس از ثبت موجودی، وضعیت احتمالی کمبود پول هم نمایش داده می‌شود.</div>`:model.shortage.length?`<div class="cash-warning-note" role="alert">${icon('alert-triangle')} در پیش‌بینی فعلی، موجودی در ${fnum(model.shortage.length)} ماه منفی می‌شود. زمان دریافت درآمدها، هزینه‌ها و موجودی ثبت‌شده را بررسی کن.</div>`:`<div class="cash-good-note">${icon('shield')} بر اساس اطلاعات ثبت‌شده، موجودی پیش‌بینی‌شده در شش ماه آینده منفی نمی‌شود.</div>`}
 <section class="panel cash-forecast-panel"><div class="panel-head"><div><h3>برآورد ماه‌به‌ماه</h3><small>درآمد − هزینه − اقساط · شش ماه آینده</small></div>${icon('chart')}</div><div class="cash-forecast-grid">${rows}</div><p class="muted small">اقساط عقب‌افتاده در مبلغ موردنیاز ماه جاری حساب شده‌اند. درآمدها و هزینه‌هایی که ثبت نکرده‌ای در این برآورد دیده نمی‌شوند. مبلغ قسط را دوباره در بخش هزینه‌ها وارد نکن.</p></section>
 <section class="panel cash-ledger-panel"><div class="panel-head"><div><h3>درآمدها و هزینه‌های ثبت‌شده</h3><small>${fnum(cashEntries.length)} مورد</small></div><div class="row-inline"><button class="btn" data-action="cash-entry-open" data-kind="income">افزودن درآمد</button><button class="btn" data-action="cash-entry-open" data-kind="expense">افزودن هزینه</button></div></div>${entries||`<div class="cash-empty"><strong>هنوز درآمد یا هزینه‌ای ثبت نکرده‌ای</strong><p>برای شروع، حقوق، اجاره، قبوض یا هزینه‌های ثابتت را وارد کن.</p></div>`}</section>
 <p class="cashflow-footnote">این برآورد بر اساس اطلاعاتی است که وارد می‌کنی؛ اطلاعات حساب بانکی به‌صورت خودکار دریافت نمی‌شود.</p></section>`;
}
function cashEntrySave(){
 const e=state.cashEntryModal;if(!e)return;
 e.title=document.getElementById('cash-title')?.value.trim()||'';e.amount=document.getElementById('cash-amount')?.value||'';
 e.categoryId=document.getElementById('cash-category')?.value||e.categoryId;e.recurrence=document.getElementById('cash-recurrence')?.value||'once';e.note=document.getElementById('cash-note')?.value.trim()||'';e.accountId=document.getElementById('cash-account-id')?.value||defaultCashAccountId();
 const amount=number(e.amount),category=cashCategoryById(e.categoryId);
 if(e.title.length<2||e.title.length>80||!Number.isSafeInteger(amount)||amount<=0||amount>1e12||!validISO(e.date)||!['once','monthly'].includes(e.recurrence)||!category||category.kind!==e.kind||e.note.length>250||!cashAccountById(e.accountId)||cashAccountById(e.accountId).archived){toast('عنوان، مبلغ، تاریخ، دسته‌بندی یا حساب را بررسی کن.','error');return;}
 const record={id:e.id||id(),kind:e.kind,title:e.title,amount,date:e.date,recurrence:e.recurrence,categoryId:category.id,category:category.name,note:e.note,accountId:e.accountId};
 const next=e.id?cashEntries.map(x=>x.id===e.id?record:x):[...cashEntries,record];
 if(!commit(data,next,cashSettings))return;
 state.cashEntryModal=null;render();toast(e.id?'درآمد یا هزینه ویرایش شد.':'درآمد یا هزینه ثبت شد.');
}

function reportData(){
 const obligations=state.reportType==='all'?data:data.filter(o=>o.type===state.reportType);
 const current=reportCurrentKey(),start=current+state.reportOffset;
 const rows=Array.from({length:state.reportSpan},(_,i)=>({key:start+i,label:reportLabel(start+i),short:reportShortLabel(start+i),scheduled:0,received:0,remaining:0,count:0}));
 const byKey=new Map(rows.map(r=>[r.key,r]));
 let remainingTotal=0,overdue=0,overdueCount=0;
 for(const o of obligations){
  for(const inst of o.installments){
   const rem=left(o,inst);remainingTotal+=rem;
   if(rem>0&&inst.due<todayISO){overdue+=rem;overdueCount++;}
   const r=byKey.get(reportMonthKey(inst.due));
   if(r){r.scheduled+=inst.amount;r.remaining+=rem;r.count++;}
  }
  for(const p of o.payments){
   if(p.reversedAt)continue;
   const r=byKey.get(reportMonthKey(p.date));
   if(r)r.received+=p.amount;
  }
 }
 const paidThisMonth=obligations.reduce((sum,o)=>sum+o.payments.filter(p=>!p.reversedAt&&reportMonthKey(p.date)===current).reduce((v,p)=>v+p.amount,0),0);
 const monthDue=obligations.reduce((sum,o)=>sum+o.installments.filter(i=>reportMonthKey(i.due)===current).reduce((v,i)=>v+left(o,i),0),0);
 const byType=['loan','purchase','other'].map(type=>({type,label:types[type].label,total:obligations.filter(o=>o.type===type).reduce((sum,o)=>sum+outstanding(o),0)}));
 const recent=obligations.flatMap(o=>o.payments.filter(p=>!p.reversedAt).map(p=>({o,p}))).sort((a,b)=>b.p.date.localeCompare(a.p.date)).slice(0,6);
 return {rows,remainingTotal,overdue,overdueCount,paidThisMonth,monthDue,byType,recent,obligations};
}
function reports(){
 const model=reportData(),rows=model.rows,max=Math.max(1,...rows.map(r=>Math.max(r.scheduled,r.received)));
 const from=rows[0].label,to=rows[rows.length-1].label;
 const typesList=[['all','همه'],['loan','وام'],['purchase','خرید قسطی'],['other','سایر']];
 const typeLabel=typesList.find(x=>x[0]===state.reportType)?.[1]||'همه';
 const sumFor=(prop)=>rows.reduce((sum,r)=>sum+r[prop],0);
 const biggest=Math.max(1,...model.byType.map(x=>x.total));
 return `<section class="report-page" aria-label="گزارش‌های مالی">
 <div class="report-toolbar"><div class="report-toolbar-left"><strong>نمایش بر اساس نوع تعهد</strong><div class="report-pills" role="group" aria-label="دسته‌بندی تعهدات">${typesList.map(([v,label])=>`<button type="button" data-action="report-type" data-value="${v}" class="${state.reportType===v?'active':''}" aria-pressed="${state.reportType===v}">${label}</button>`).join('')}</div></div><div class="report-toolbar-right"><div class="report-pills" role="group" aria-label="طول بازه گزارش">${[6,12].map(v=>`<button type="button" data-action="report-span" data-value="${v}" class="${state.reportSpan===v?'active':''}" aria-pressed="${state.reportSpan===v}">${fnum(v)} ماه</button>`).join('')}</div><button class="btn" data-action="report-csv" ${data.length?'':'disabled'} title="دانلود گزارش ماهانه CSV">${icon('download')} CSV</button></div></div>
 ${!data.length?`<div class="report-box report-empty">${icon('chart')}<h2>هنوز اطلاعاتی برای گزارش وجود ندارد</h2><p>بعد از ثبت اولین تعهد، نمودارها و جزئیات ماهانه اینجا نمایش داده می‌شوند.</p><button class="btn primary" data-nav="add">${icon('plus')} افزودن تعهد</button></div>`:`
 <div class="report-kpis">
 <div class="report-kpi important"><div class="label">مانده کل تعهدات</div><div class="value">${fmt(model.remainingTotal)}</div><div class="unit">تومان · ${typeLabel}</div></div>
 <div class="report-kpi"><div class="label">پرداخت واقعی این ماه</div><div class="value">${fmt(model.paidThisMonth)}</div><div class="unit">تومان · براساس تاریخ پرداخت</div></div>
 <div class="report-kpi"><div class="label">مانده اقساط این ماه</div><div class="value">${fmt(model.monthDue)}</div><div class="unit">تومان · سررسید همین ماه</div></div>
 <div class="report-kpi late"><div class="label">مانده معوقه پیش از امروز</div><div class="value">${fmt(model.overdue)}</div><div class="unit">تومان · ${fmt(model.overdueCount)} قسط</div></div>
 </div>
 <div class="report-toolbar"><div><strong>بازه گزارش</strong><div class="report-caption">${from} تا ${to}</div></div><div class="report-month-nav"><button data-action="report-prev" ${state.reportOffset<=-36?'disabled':''} aria-label="شش ماه قبل" title="شش ماه قبل">${icon('chevron-right')}</button><button data-action="report-now" title="بازگشت به ماه جاری">امروز</button><button data-action="report-next" ${state.reportOffset>=36?'disabled':''} aria-label="شش ماه بعد" title="شش ماه بعد">${icon('chevron-left')}</button></div></div>
 <div class="report-columns"><section class="report-box" aria-labelledby="report-chart-title"><h2 id="report-chart-title">سررسیدهای قراردادی و پرداخت‌های واقعی</h2><p>دو ستون هر ماه مستقل‌اند؛ پرداخت امروز ممکن است مربوط به قسط ماه دیگری باشد.</p><div class="report-legend"><span><i class="report-swatch"></i>مبلغ سررسید</span><span><i class="report-swatch actual"></i>پرداخت واقعی</span></div>
 <div class="report-plot" style="--n:${rows.length}" role="img" aria-label="مقایسه مبلغ سررسید و پرداخت‌های واقعی در ${fnum(rows.length)} ماه">${rows.map(r=>`<div class="report-plot-group" title="${escapeHTML(r.label)}: سررسید ${fmt(r.scheduled)} و پرداخت واقعی ${fmt(r.received)} تومان"><div class="report-bars"><div class="report-bar" style="height:${r.scheduled?Math.max(2,Math.round(r.scheduled/max*100)):0}%"></div><div class="report-bar actual" style="height:${r.received?Math.max(2,Math.round(r.received/max*100)):0}%"></div></div><span class="report-plot-label">${r.short}</span></div>`).join('')}</div></section>
 <section class="report-box"><h2>سهم انواع بدهی از مانده</h2><p>مانده اقساط قراردادی، نه لزوماً مانده اصل وام بانکی.</p><div class="report-breakdown">${model.byType.map(item=>`<div class="report-type-row"><div class="report-type-top"><span>${escapeHTML(item.label)}</span><strong>${fmt(item.total)} تومان</strong></div><div class="report-type-track"><div class="report-type-fill ${item.type}" style="width:${Math.round(item.total/biggest*100)}%"></div></div></div>`).join('')}</div></section></div>
 <section class="report-box"><div class="panel-head"><h2>جزئیات ماهانه</h2><button class="btn" data-action="report-csv">${icon('download')} دریافت CSV</button></div><div class="report-table-wrap"><table class="report-table"><thead><tr><th scope="col">ماه شمسی</th><th scope="col">اقساط سررسید</th><th scope="col">مبلغ سررسید</th><th scope="col">پرداخت واقعی</th><th scope="col">مانده همان سررسیدها</th></tr></thead><tbody>${rows.map(r=>`<tr class="${r.key===reportCurrentKey()?'current':''}"><td><strong>${r.label}</strong></td><td>${fmt(r.count)}</td><td>${fmt(r.scheduled)}</td><td>${fmt(r.received)}</td><td>${fmt(r.remaining)}</td></tr>`).join('')}</tbody></table></div><div class="report-mobile-months">${rows.map(r=>`<article class="report-month-card"><h3>${r.label}</h3><div class="report-month-meta"><div><span>تعداد سررسید</span><strong>${fmt(r.count)} قسط</strong></div><div><span>مبلغ سررسید</span><strong>${fmt(r.scheduled)} تومان</strong></div><div><span>پرداخت واقعی در ماه</span><strong>${fmt(r.received)} تومان</strong></div><div><span>مانده سررسیدهای ماه</span><strong>${fmt(r.remaining)} تومان</strong></div></div></article>`).join('')}</div><p>جمع مبلغ سررسید این بازه: <strong>${fmt(sumFor('scheduled'))}</strong> تومان · مجموع پرداخت واقعی همین بازه: <strong>${fmt(sumFor('received'))}</strong> تومان.</p></section>
 <section class="report-box"><h2>آخرین پرداخت‌های ثبت‌شده</h2><p>فقط پرداخت‌های معتبر؛ پرداخت‌های ابطال‌شده در محاسبات وارد نشده‌اند.</p>${model.recent.length?`<div class="report-payments">${model.recent.map(({o,p})=>`<article class="report-payment"><h3>${escapeHTML(o.title)}</h3><div><span>${jText(p.date,true)}</span><strong>${fmt(p.amount)} تومان</strong></div></article>`).join('')}</div>`:`<div class="report-empty">هنوز پرداختی ثبت نشده است.</div>`}</section>`}
 <div class="report-key">${icon('info')} <strong>روش محاسبه:</strong> «مبلغ سررسید» مجموع مبالغ اقساط برنامه‌ریزی‌شده در هر ماه است؛ «پرداخت واقعی» براساس تاریخ ثبت‌شده پرداخت محاسبه می‌شود؛ «مانده همان سررسیدها» مبلغ پرداخت‌نشده اقساط متعلق به آن ماه است. این سه ستون قرار نیست با تفریق یکدیگر برحساب شوند. معوقه‌های ماه‌های پیش جداگانه در کارت معوقه نمایش داده می‌شوند. هیچ مبلغی به‌عنوان سود وام یا مانده اصل بانک محاسبه مجدد نشده است.</div>
 </section>`;
}
function reportExportCSV(){
 if(!data.length)return;
 const {rows}=reportData();
 const fields=[['ماه شمسی','تعداد اقساط سررسید','مبلغ سررسید (تومان)','پرداخت واقعی (تومان)','مانده اقساط همان ماه (تومان)'],...rows.map(r=>[r.label,r.count,r.scheduled,r.received,r.remaining])];
 const text=fields.map(row=>row.map(cell=>'"'+String(cell).replace(/"/g,'""')+'"').join(',')).join('\r\n');
 const blob=new Blob(['\ufeff',text],{type:'text/csv;charset=utf-8'});
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='ghestyar-report-'+todayISO+'.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);toast('فایل گزارش ماهانه آماده شد.');
}

function obCard(o){const remainingCount=o.installments.filter(i=>left(o,i)>0).length;const next=o.installments.filter(i=>left(o,i)>0).sort((a,b)=>a.due.localeCompare(b.due))[0];return `<article class="ob-card" data-action="view" data-ob="${o.id}" tabindex="0" role="button" aria-label="مشاهده جزئیات ${escapeHTML(o.title)}"><div class="ob-top">${typeicon(o.type)}<div class="ob-identity"><div class="ob-name">${escapeHTML(o.title)}</div><div class="ob-party ${o.providerId?'has-provider':''}"><span class="ob-party-name">${escapeHTML(o.party||types[o.type].label)}</span>${o.providerId?`<span class="ob-provider-logo">${providerMark(o.providerId)}</span>`:''}</div></div>${tag(obligationStatus(o))}</div><div class="ob-finance"><div class="ob-finance-meta"><span>اقساط باقی‌مانده</span><strong class="ob-remaining-count">${fnum(remainingCount)} قسط</strong></div><div class="ob-amount"><strong dir="ltr">${fmt(outstanding(o))}</strong><span>تومان مانده</span></div></div><div class="ob-footer"><span>${next?'سررسید بعدی: '+jText(next.due):'تسویه کامل'}</span><span>${icon('chevron-left')}</span></div></article>`;}
function obligations(){let list=data.filter(o=>{const st=obligationStatus(o);return (state.filter==='all'||(state.filter==='active'?st!=='paid':st===state.filter))&&(`${o.title} ${o.party}`.toLowerCase().includes(state.query.toLowerCase()));});return `<section class="obligations-page"><div class="ob-list-header"><div class="ob-list-heading"><h2>فهرست تعهدات</h2><p>${fmt(data.length)} تعهد ثبت‌شده</p></div><button class="btn primary ob-add-button" data-nav="add" aria-label="افزودن تعهد جدید">${icon('plus')} <span>تعهد جدید</span></button></div><div class="ob-list-tools"><div class="filters" role="group" aria-label="فیلتر وضعیت تعهدات">${[['all','همه'],['active','فعال'],['overdue','معوق'],['paid','تسویه']].map(([k,t])=>`<button type="button" class="filter ${state.filter===k?'active':''}" data-filter="${k}" aria-pressed="${state.filter===k}">${t}</button>`).join('')}</div><label class="searchbox">${icon('search')}<input id="ob-search" type="search" aria-label="جست‌وجوی تعهدات" placeholder="جست‌وجوی نام تعهد یا بانک" value="${escapeHTML(state.query)}"/></label></div>${list.length?`<div class="ob-grid">${list.map(obCard).join('')}</div>`:`<div class="panel empty">${icon('wallet')}<strong>${data.length?'تعهدی پیدا نشد':'هنوز تعهدی ثبت نکردی'}</strong><p>${data.length?'عبارت جست‌وجو یا فیلتر رو تغییر بده.':'برای شروع، اولین وام یا خرید قسطی رو وارد کن.'}</p>${!data.length?`<button class="btn primary" data-nav="add">${icon('plus')} افزودن اولین تعهد</button>`:''}</div>`}</section>`;}
function freshDraft(){return {type:'purchase',title:'',party:'',providerId:'',loanKind:'interest',mode:'manual',amount:'',rate:'18',count:'',first:jText(addJMonth(todayJ,1,5),true),rows:[]};}
function prepareDraft(){if(!state.draft)state.draft=freshDraft();}
function draftSchedule(){const d=state.draft;const amount=number(d.amount),n=number(d.count),rate=number(d.rate);if(!Number.isSafeInteger(amount)||amount<=0||amount>1e12||!Number.isInteger(n)||n<1||n>120||!Number.isFinite(rate)||rate<0||rate>100||!jParse(d.first))return null;return makeInstallments(amount,n,jParse(d.first),d.mode==='auto'?rate:0,d.type==='loan'&&d.mode==='auto'&&d.loanKind==='qard'?'qard':'interest');}
function draftValid(){const d=state.draft;return d.title.trim().length>=2&&d.title.length<100&&d.party.length<100&&!!draftSchedule();}
function field(label,name,value,placeholder='',help='',extra=''){return `<div class="field ${extra}"><label for="d-${name}">${label}</label>${name==='amount'?moneyEntry(value,name):`<input id="d-${name}" data-draft="${name}" value="${escapeHTML(value)}" placeholder="${escapeHTML(placeholder)}" ${name==='count'?'inputmode="numeric"':''} ${name==='rate'?'inputmode="decimal"':''}/>`}<small>${help}</small></div>`;}
function wizard(){prepareDraft();const d=state.draft;const predicted=draftSchedule();const rows=d.rows.length?d.rows:predicted||[];const sum=rows.reduce((s,x)=>s+(+x.amount||0),0);let body='';if(state.wizardStep===1){body=`<div class="panel wizard-step-one"><div class="panel-head"><h3>ثبت تعهد جدید</h3><small>فقط چند مورد لازم است</small></div>
<div class="form-grid">
<div class="field full-width"><label>۱. چه نوع تعهدی داری؟</label><div class="mode-choice">${[['loan','وام بانکی','building'],['purchase','خرید قسطی','bag'],['other','سایر بدهی‌ها','user']].map(([k,t,ic])=>`<button type="button" class="mode-card ${d.type===k?'active':''}" data-draft-type="${k}" aria-pressed="${d.type===k}">${icon(ic)}<strong>${t}</strong></button>`).join('')}</div></div>
${field('۲. عنوان تعهد *','title',d.title,'مثلاً وام مسکن یا خرید گوشی','','full-width')}
${providerPicker(d)}
${field(d.type==='loan'?'نام بانک / مؤسسه':'نام فروشنده / طرف حساب','party',d.party,'در صورت نیاز تغییر بده','','full-width')}
<div class="field full-width"><label>۳. تاریخ اولین قسط *</label>${dateFieldButton('d-first',d.first,'draft')}<small>برای انتخاب تاریخ روی تقویم بزن؛ نیازی به تایپ نیست.</small></div>
${d.type==='loan'?`<div class="field full-width"><label>۴. روش محاسبه وام</label><div class="mode-choice calc-mode"><button type="button" class="mode-card ${d.mode==='manual'?'active':''}" data-draft-mode="manual" aria-pressed="${d.mode==='manual'}">${icon('edit')}<span><strong>مبلغ قرارداد مشخص است</strong><small>مجموع بازپرداخت را وارد کن</small></span></button><button type="button" class="mode-card ${d.mode==='auto'?'active':''}" data-draft-mode="auto" aria-pressed="${d.mode==='auto'}">${icon('chart')}<span><strong>محاسبه خودکار</strong><small>اصل وام و نرخ را وارد کن</small></span></button></div></div>`:''}
${d.type==='loan'&&d.mode==='auto'?`<div class="field full-width"><label>نوع محاسبه وام</label><div class="mode-choice calc-mode"><button type="button" class="mode-card ${d.loanKind==='qard'?'active':''}" data-loan-kind="qard" aria-pressed="${d.loanKind==='qard'}"><strong>قرض‌الحسنه</strong><small>کارمزد سالانه روی مانده اصل</small></button><button type="button" class="mode-card ${d.loanKind==='interest'?'active':''}" data-loan-kind="interest" aria-pressed="${d.loanKind==='interest'}"><strong>سوددار</strong><small>قسط تقریباً مساوی و مانده کاهشی</small></button></div></div>`:''}
${field(d.mode==='auto'?'اصل مبلغ وام (تومان) *':'کل مبلغ بازپرداخت (تومان) *','amount',d.amount,'مثلاً 60,000,000','','full-width')}
${field('تعداد اقساط *','count',d.count,'۱۲','از ۱ تا ۱۲۰ قسط')}
${d.mode==='auto'?field(d.type==='loan'&&d.loanKind==='qard'?'کارمزد سالانه (درصد)':'سود سالانه (درصد)','rate',d.rate,'۴','این نرخ را مطابق قرارداد وارد کن'):''}
</div><div class="form-actions"><button class="btn" data-nav="dashboard">انصراف</button><button class="btn primary" data-action="wizard-next" ${!draftValid()?'disabled':''}>مشاهده جدول و مبالغ ${icon('chevron-left')}</button></div>
<div class="calculation-hint">${icon('info')} <span>${d.mode==='auto'&&d.loanKind==='qard'&&d.type==='loan'?'در برآورد قرض‌الحسنه، کارمزد هر سال در اولین ماه همان دوره و اصل وام در ماه‌های دیگر تقسیم می‌شود. شیوه بانک‌ها متفاوت است؛ جدول را با قرارداد تطبیق بده.':'مبالغ به تومان هستند و رقم نهایی قبل از ذخیره قابل اصلاح است.'}</span></div></div>`;}
else if(state.wizardStep===2){body=`<div class="panel wizard-schedule-panel"><div class="panel-head"><h3>تنظیم اقساط</h3><small>${fmt(rows.length)} قسط</small></div><div class="warn wizard-notice">در صورت نیاز، مبلغ و تاریخ هر قسط را ویرایش کن. جمع نهایی در مرحله بعد نمایش داده می‌شود.</div>
<div class="list-table wizard-schedule-table" style="margin-top:14px"><table class="table" style="min-width:510px"><thead><tr><th>قسط</th><th>سررسید شمسی</th><th>مبلغ (تومان)</th></tr></thead><tbody>${rows.map((x,k)=>`<tr><td>${fnum(k+1)}</td><td><input class="wizard-row-input" data-row="${k}" data-prop="due" value="${escapeHTML(jText(x.due,true))}" aria-label="سررسید قسط ${k+1}" dir="ltr" readonly data-action="pick-open" data-target="row" data-index="${k}" /></td><td><input class="wizard-row-input" data-row="${k}" data-prop="amount" value="${groupedInput(x.amount)}" data-money-input="true" inputmode="numeric" aria-label="مبلغ قسط ${k+1}" dir="ltr" /></td></tr>`).join('')}</tbody></table></div>
<div class="wizard-mobile-rows" aria-label="ویرایش برنامه اقساط">${rows.map((x,k)=>`<article class="wizard-mobile-row"><div class="wizard-mobile-row-head"><strong>قسط ${fnum(k+1)}</strong><span>مبلغ و سررسید</span></div><div class="wizard-mobile-fields"><label><span>سررسید شمسی</span><input class="wizard-row-input" data-row="${k}" data-prop="due" value="${escapeHTML(jText(x.due,true))}" aria-label="سررسید قسط ${k+1}" dir="ltr" readonly data-action="pick-open" data-target="row" data-index="${k}" /></label><label><span>مبلغ (تومان)</span><input class="wizard-row-input" data-row="${k}" data-prop="amount" value="${groupedInput(x.amount)}" data-money-input="true" inputmode="numeric" aria-label="مبلغ قسط ${k+1}" dir="ltr" /></label></div></article>`).join('')}</div>
<div class="form-actions wizard-actions"><button class="btn" data-action="wizard-prev">${icon('chevron-right')} بازگشت</button><button class="btn primary" data-action="wizard-next">بررسی نهایی ${icon('chevron-left')}</button></div></div>`;}
else {body=`<div class="panel"><div class="check-badge">${icon('check')}</div><h3 style="text-align:center">بررسی نهایی تعهد</h3><p class="muted small" style="text-align:center">پس از تأیید، اطلاعات تعهد و اقساط ثبت می‌شوند؛ در صورت ورود به حساب، ارسال آن‌ها نیز انجام می‌شود.</p><div class="summary-line"><span class="small">عنوان</span><strong>${escapeHTML(d.title)}</strong></div><div class="summary-line"><span class="small">نوع تعهد</span><strong>${types[d.type].label}</strong></div><div class="summary-line"><span class="small">تعداد اقساط</span><strong>${fmt(rows.length)}</strong></div><div class="summary-line"><span class="small">مجموع اقساط</span><strong>${fmt(sum)} تومان</strong></div><div class="summary-line"><span class="small">اولین سررسید</span><strong>${jText(rows[0]?.due,true)}</strong></div><div class="good">${icon('shield')} ${cloud.user?`ثبت ابتدا در نسخه بازیابی این دستگاه و سپس در حساب انجام می‌شود. وضعیت ارسال را در سربرگ بررسی کن.`:'بدون ورود به حساب، اطلاعات فقط روی همین دستگاه نگهداری می‌شوند.'}</div><div class="form-actions"><button class="btn" data-action="wizard-prev">${icon('chevron-right')} ویرایش جدول</button><button class="btn primary" data-action="wizard-save">${icon('check')} ثبت تعهد</button></div></div>`;}
return `<div class="wizard-steps">${['مشخصات','برنامه اقساط','ثبت نهایی'].map((x,i)=>`<div class="step-item ${state.wizardStep===i+1?'current':state.wizardStep>i+1?'done':''}"><span class="step-number">${state.wizardStep>i+1?icon('check'):fnum(i+1)}</span>${x}</div>`).join('')}</div><div class="wizard-layout"><div>${body}</div><aside><div class="hint-card"><h3>${icon('wallet')} خلاصه برنامه</h3><div class="hint-row"><span>نوع تعهد</span><strong>${types[d.type].label}${d.type==='loan'&&d.mode==='auto'?' · '+(d.loanKind==='qard'?'قرض‌الحسنه':'سوددار'): ''}</strong></div><div class="hint-row"><span>تعداد اقساط</span><strong>${predicted?fmt(number(d.count)):'—'}</strong></div><div class="hint-row"><span>قسط اول (تخمینی)</span><strong>${predicted?fmt(predicted[0].amount)+' تومان':'—'}</strong></div><div class="hint-row"><span>مجموع بازپرداخت</span><strong>${predicted?fmt(predicted.reduce((s,i)=>s+i.amount,0))+' تومان':'—'}</strong></div>${d.mode==='auto'&&predicted?`<div class="hint-row"><span>${d.type==='loan'&&d.loanKind==='qard'?'کارمزد برآوردی':'سود برآوردی'}</span><strong>${fmt(predicted.reduce((s,i)=>s+i.amount,0)-number(d.amount))} تومان</strong></div>`:''}</div><div class="soft-alert" style="margin-top:13px">خروجی محاسبه خودکار برآورد است. شیوه محاسبه بانک، هزینه پرونده، بیمه، دوره تنفس یا نرخ مؤثر ممکن است متفاوت باشد. قبل از ذخیره، جدول را با قرارداد تطبیق بده.</div></aside></div>`;}
function detail(){const o=data.find(x=>x.id===state.selectedId)||data[0];if(!o)return `<div class="empty">تعهدی وجود ندارد. <button class="btn primary" data-nav="add">افزودن</button></div>`;state.selectedId=o.id;const t=total(o),pd=paidTotal(o),progress=t?Math.round(pd/t*100):100;const visibleInstallments=o.installments.filter(i=>state.scheduleFilter==='all'||(state.scheduleFilter==='paid'?left(o,i)===0:left(o,i)>0));return `<button class="backbutton" data-nav="obligations">${icon('chevron-right')} بازگشت به تعهدات</button><div class="detail-banner"><div class="detail-title">${typeicon(o.type)}<div><h2>${escapeHTML(o.title)}</h2><p>${types[o.type].label} · ${o.providerId?providerMark(o.providerId):''}${escapeHTML(o.party||'بدون نام')}</p></div></div><div class="detail-actions"><button class="btn" data-action="edit-ob" data-ob="${o.id}">${icon('edit')} ویرایش مشخصات</button><button type="button" class="btn danger personal-delete-action" data-action="delete-open" data-ob="${o.id}">${icon('trash')} حذف تعهد</button><button class="btn primary" data-action="pay-first" data-ob="${o.id}" ${outstanding(o)===0?'disabled':''}>${icon('credit')} ثبت پرداخت</button>${remainingInstallments(o).length>1?`<button class="btn bulk-pay-entry" data-action="bulk-open" data-ob="${o.id}">${icon('check')} پرداخت یکجای اقساط</button>`:''}</div></div><div class="detail-grid"><div class="panel"><div class="tabbar">${[['schedule','جدول اقساط'],['payments','تاریخچه پرداخت‌ها'],['contract','اطلاعات تعهد']].map(([k,t])=>`<button data-tab="${k}" class="${state.detailTab===k?'active':''}">${t}</button>`).join('')}</div>${state.detailTab==='schedule'?`<div class="schedule-filters" role="group" aria-label="فیلتر اقساط">${[['open','پرداخت‌نشده'],['all','همه'],['paid','تسویه‌شده']].map(([k,t])=>`<button type="button" class="${state.scheduleFilter===k?'active':''}" data-action="schedule-filter" data-filter="${k}" aria-pressed="${state.scheduleFilter===k}">${t}</button>`).join('')}</div>${!visibleInstallments.length?'<p class="muted small">قسطی با این وضعیت وجود ندارد.</p>':''}<div class="list-table detail-schedule-table"><table class="table" style="min-width:530px"><thead><tr><th>قسط</th><th>سررسید</th><th>مبلغ</th><th>مانده</th><th>وضعیت</th><th></th></tr></thead><tbody>${visibleInstallments.map(i=>`<tr><td>${fnum(i.number)}</td><td>${jText(i.due,true)}</td><td>${fmt(i.amount)}</td><td>${fmt(left(o,i))}</td><td>${tag(status(o,i))}</td><td><div class="installment-actions">${left(o,i)>0?`<button class="row-action" data-action="pay" data-ob="${o.id}" data-inst="${i.id}">پرداخت</button>`:icon('check')}${left(o,i)>0?`<button class="row-action edit-inline" data-action="edit-inst" data-ob="${o.id}" data-inst="${i.id}" aria-label="اصلاح قسط ${fnum(i.number)}">${icon('edit')}</button>`:''}</div></td></tr>`).join('')}</tbody></table></div><div class="mobile-detail-cards">${visibleInstallments.map(i=>`<article class="mobile-inst-card"><div class="mobile-inst-head"><strong>قسط ${fnum(i.number)}</strong>${tag(status(o,i))}</div><div class="mobile-inst-row"><span>سررسید</span><strong>${jText(i.due,true)}</strong></div><div class="mobile-inst-row"><span>مبلغ قسط</span><strong>${fmt(i.amount)} تومان</strong></div><div class="mobile-inst-row"><span>مانده</span><strong>${fmt(left(o,i))} تومان</strong></div>${left(o,i)>0?`<div class="mobile-inst-actions"><button class="btn primary" data-action="pay" data-ob="${o.id}" data-inst="${i.id}">ثبت پرداخت</button><button class="btn" data-action="edit-inst" data-ob="${o.id}" data-inst="${i.id}">اصلاح قسط</button></div>`:''}</article>`).join('')}</div>`:state.detailTab==='payments'?`${o.payments.length?`<div class="list-table detail-payments-table"><table class="table" style="min-width:410px"><thead><tr><th>تاریخ</th><th>قسط</th><th>مبلغ</th><th>توضیح</th><th>اصلاح</th></tr></thead><tbody>${o.payments.slice().reverse().map(p=>`<tr class="${p.reversedAt?'reversed-row':''}"><td>${jText(p.date,true)}</td><td>${fnum(o.installments.find(x=>x.id===p.installmentId)?.number||0)}</td><td>${fmt(p.amount)}</td><td>${escapeHTML(p.note||'—')}${p.reversedAt?`<div class="reverse-note">علت ابطال: ${escapeHTML(p.reverseReason||'ذکر نشده')}</div>`:''}</td><td>${p.reversedAt?'<span class="tag">باطل‌شده</span>':`<button class="row-action edit-inline" data-action="reverse-payment" data-ob="${o.id}" data-payment="${p.id}" title="ابطال این ثبت">ابطال ثبت</button>`}</td></tr>`).join('')}</tbody></table></div><div class="mobile-detail-cards">${o.payments.slice().reverse().map(p=>`<article class="mobile-inst-card ${p.reversedAt?'reversed-row':''}"><div class="mobile-inst-head"><strong>پرداخت قسط ${fnum(o.installments.find(x=>x.id===p.installmentId)?.number||0)}</strong>${p.reversedAt?'<span class="tag">باطل‌شده</span>':tag('paid')}</div><div class="mobile-inst-row"><span>تاریخ پرداخت</span><strong>${jText(p.date,true)}</strong></div><div class="mobile-inst-row"><span>مبلغ</span><strong>${fmt(p.amount)} تومان</strong></div>${p.note?`<p class="mobile-inst-note">${escapeHTML(p.note)}</p>`:''}${p.reversedAt?`<p class="reverse-note">دلیل ابطال: ${escapeHTML(p.reverseReason||'ذکر نشده')}</p>`:`<button class="btn danger mobile-reverse" data-action="reverse-payment" data-ob="${o.id}" data-payment="${p.id}">ابطال ثبت پرداخت</button>`}</article>`).join('')}</div>`:`<div class="empty">هنوز پرداختی ثبت نشده.</div>`}`:`<div class="row-list"><span class="muted">نوع تعهد</span><strong>${types[o.type].label}</strong></div><div class="row-list"><span class="muted">بانک / طرف حساب</span><strong>${o.providerId?providerMark(o.providerId):''}${escapeHTML(o.party||'—')}</strong></div>${o.type==='loan'&&o.loanKind?`<div class="row-list"><span class="muted">نوع وام</span><strong>${o.loanKind==='qard'?'قرض‌الحسنه (کارمزد دوره‌ای)':'سوددار (مانده کاهشی)'}</strong></div>`:''}<div class="row-list"><span class="muted">روش ثبت</span><strong>${o.mode==='auto'?'محاسبه خودکار':'مبلغ مشخص'}</strong></div><div class="row-list"><span class="muted">اصل یا مبلغ مبنا</span><strong>${fmt(o.principal)} تومان</strong></div><div class="row-list"><span class="muted">تعداد اقساط</span><strong>${fmt(o.installments.length)}</strong></div><div class="row-list"><span class="muted">تاریخ ثبت</span><strong>${jText(o.createdAt,true)}</strong></div><h3 class="changes-heading">سوابق اصلاحات تعهد</h3>${o.changes?.length?o.changes.slice().reverse().map(c=>`<div class="change-entry"><strong>${escapeHTML(c.summary)}</strong><span>${jText(c.date,true)}</span></div>`).join(''):'<p class="muted small">هنوز اصلاحی در مشخصات یا جدول اقساط ثبت نشده است.</p>'}`}</div><aside class="panel"><div class="panel-head"><h3>خلاصه بازپرداخت</h3>${tag(obligationStatus(o))}</div><div class="detail-summary"><div class="metric"><label>کل اقساط</label><strong>${fmt(t)}</strong><div class="small muted">تومان</div></div><div class="metric"><label>مانده</label><strong>${fmt(outstanding(o))}</strong><div class="small muted">تومان</div></div><div class="metric"><label>پرداخت شده</label><strong>${fmt(pd)}</strong><div class="small muted">تومان</div></div><div class="metric"><label>تعداد پرداخت‌نشده</label><strong>${fmt(o.installments.filter(i=>left(o,i)>0).length)}</strong><div class="small muted">قسط</div></div></div><div style="display:flex;justify-content:space-between;margin:20px 0 7px"><span class="small muted">پیشرفت بازپرداخت</span><strong>${fnum(progress)}٪</strong></div><div class="progress"><div style="width:${progress}%"></div></div><div class="soft-alert" style="margin-top:18px">مانده این صفحه، مجموع اقساط پرداخت‌نشده طبق جدول قراردادی است؛ مانده اصل وام یا مبلغ تسویه پیش از موعد اعلام‌شده بانک نیست.</div></aside></div>`;}
function calendar(){
 const {y,m}=state.calendarMonth,first=jISO(y,m,1);if(!first)return '<div class="panel">تاریخ معتبر نیست.</div>';
 const week=(parseISO(first).getUTCDay()+1)%7,len=monthLength(y,m),inMonth=(iso)=>{const j=jalali(iso);return j.y===y&&j.m===m;};
 const all=data.flatMap(o=>o.installments.map(i=>{const rem=left(o,i);return {o,i,rem,stat:rem<=0?'paid':i.due<todayISO?'overdue':i.due===todayISO?'soon':rem<i.amount?'partial':'open'};}));
 const month=all.filter(x=>inMonth(x.i.due));const byDay=new Map();for(const x of month){const k=x.i.due;const arr=byDay.get(k)||[];arr.push(x);byDay.set(k,arr);}
 const monthDue=month.reduce((s,x)=>s+x.i.amount,0),monthRemaining=month.reduce((s,x)=>s+x.rem,0),late=month.filter(x=>x.rem>0&&x.i.due<todayISO).length,settled=month.filter(x=>x.rem===0).length;
 const selected=all.filter(x=>x.i.due===state.selectedDay).sort((a,b)=>a.o.title.localeCompare(b.o.title,'fa'));
 const selectedDue=selected.reduce((sum,x)=>sum+x.i.amount,0),selectedRemaining=selected.reduce((sum,x)=>sum+x.rem,0),selectedPaid=Math.max(0,selectedDue-selectedRemaining);
 const nextDays=[...byDay.entries()].filter(([date,items])=>items.some(x=>x.rem>0)&&date>=todayISO).sort((a,b)=>a[0].localeCompare(b[0])).slice(0,5);
 return `<section class="calendar-v39" aria-label="تقویم اقساط"><div class="calendar-intro"><div><span class="page-eyebrow">برنامه پرداخت‌های من</span><p>روزهای دارای قسط را انتخاب کن؛ جزئیات و ثبت پرداخت پایین تقویم قرار دارند.</p></div><button class="btn calendar-add-shortcut" data-nav="add">${icon('plus')} افزودن تعهد</button></div>
 <div class="calendar-stats"><div><span>تعداد اقساط</span><strong>${fnum(month.length)} <small>قسط</small></strong></div><div class="calendar-stat-focus"><span>مانده سررسیدهای ماه</span><strong>${fmt(monthRemaining)} <small>تومان</small></strong></div><div><span>تسویه‌شده</span><strong>${fnum(settled)} <small>قسط</small></strong></div></div>${late?`<div class="calendar-overdue-note">${icon('info')} ${fnum(late)} قسط معوق از همین ماه وجود دارد.</div>`:''}
 <div class="calendar-layout"><div class="panel calendar-surface"><div class="calendar-head"><div><strong>${jmonths[m-1]} ${fnum(y)}</strong><div class="small muted">${fnum(month.length)} قسط در این ماه · ${fmt(monthDue)} تومان سررسید</div></div><div class="calendar-controls"><button type="button" data-action="cal-prev" aria-label="ماه قبل" title="ماه قبل">${icon('chevron-right')}</button><button type="button" data-action="cal-today" aria-label="ماه جاری">امروز</button><button type="button" data-action="cal-next" aria-label="ماه بعد" title="ماه بعد">${icon('chevron-left')}</button></div></div>
 <div class="weekgrid" aria-label="روزهای هفته">${[['شنبه','ش'],['یکشنبه','ی'],['دوشنبه','د'],['سه‌شنبه','س'],['چهارشنبه','چ'],['پنجشنبه','پ'],['جمعه','ج']].map(([full,short])=>`<span aria-label="${full}"><span class="weekday-full">${full}</span><span class="weekday-short">${short}</span></span>`).join('')}</div>
 <div class="calgrid" role="grid" aria-label="${jmonths[m-1]} ${fnum(y)}">${Array.from({length:week},()=>'<span class="day blank" aria-hidden="true"></span>').join('')}${Array.from({length:len},(_,k)=>{const iso=jISO(y,m,k+1),items=byDay.get(iso)||[],unpaid=items.filter(x=>x.rem>0),paid=items.filter(x=>x.rem===0),overdue=unpaid.some(x=>x.i.due<todayISO),selected=iso===state.selectedDay;return `<button type="button" class="day ${iso===todayISO?'today':''} ${selected?'selected':''} ${overdue?'has-overdue':''} ${unpaid.length?'has-due':''}" data-action="cal-day" data-date="${iso}" aria-pressed="${selected}" aria-label="${fnum(k+1)} ${jmonths[m-1]}؛ ${fnum(items.length)} قسط، ${fnum(unpaid.length)} پرداخت‌نشده"><span class="number">${fnum(k+1)}</span><span class="cal-event-count">${items.length?`${fnum(items.length)} قسط`:''}</span><span class="dots">${unpaid.length?`<i class="dot ${overdue?'overdue':''}"></i>`:''}${paid.length?'<i class="dot paid"></i>':''}</span></button>`}).join('')}</div>
 <div class="cal-legend"><span><i class="dot"></i> پرداخت‌نشده</span><span><i class="dot overdue"></i> معوق</span><span><i class="dot paid"></i> پرداخت‌شده</span></div>
 </div><aside class="calendar-side"><div class="panel calendar-agenda"><div class="panel-head"><div><span class="page-eyebrow">جزئیات روز انتخاب‌شده · ${fnum(selected.length)} قسط</span><h3>${jText(state.selectedDay,true)}</h3></div><button type="button" class="btn subtle" data-action="cal-today">امروز</button></div><div class="calendar-day-totals" aria-label="خلاصه مبالغ اقساط روز انتخاب‌شده"><div class="calendar-day-total-main"><span>مجموع مبلغ اقساط</span><strong>${fmt(selectedDue)} <small>تومان</small></strong></div><div><span>مانده قابل پرداخت</span><strong>${fmt(selectedRemaining)} <small>تومان</small></strong></div><div><span>پرداخت‌شده</span><strong>${fmt(selectedPaid)} <small>تومان</small></strong></div></div>${selected.length?`<div class="agenda-list">${selected.map(({o,i,rem,stat})=>`<article class="agenda-item"><div class="agenda-top">${o.providerId?providerMark(o.providerId):typeicon(o.type)}<div><strong>${escapeHTML(o.title)}</strong><small>قسط ${fnum(i.number)} · ${escapeHTML(o.party)}</small></div>${tag(stat)}</div><div class="agenda-bottom"><strong>${fmt(rem>0?rem:i.amount)} <small>تومان ${rem>0?'مانده':'پرداخت‌شده'}</small></strong>${rem>0?`<button type="button" class="btn primary" data-action="pay" data-ob="${o.id}" data-inst="${i.id}">ثبت پرداخت</button>`:`<button type="button" class="btn" data-action="view" data-ob="${o.id}">جزئیات</button>`}</div></article>`).join('')}</div>`:`<div class="cal-empty">${icon('calendar')}<strong>در این روز قسطی ثبت نشده</strong><span>روزهای علامت‌دار رو انتخاب کن.</span></div>`}</div>
 ${nextDays.length?`<div class="panel upcoming-agenda"><h3>سررسیدهای آینده این ماه</h3>${nextDays.map(([iso,items])=>`<button type="button" data-action="cal-day" data-date="${iso}"><span>${jText(iso)}</span><strong>${fnum(items.filter(x=>x.rem>0).length)} قسط</strong>${icon('chevron-left')}</button>`).join('')}</div>`:''}</aside></div></section>`;
}
function payModal(){const p=state.payment;if(!p)return '';const o=data.find(x=>x.id===p.ob),i=o?.installments.find(x=>x.id===p.inst);if(!o||!i)return '';return `<div class="modal-backdrop" data-action="close-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="pay-title"><div class="modal-head"><h2 id="pay-title">ثبت پرداخت قسط ${fnum(i.number)}</h2><button class="close-btn" data-action="close-modal" aria-label="بستن">${icon('close')}</button></div><div class="row-list"><span class="muted">تعهد</span><strong>${escapeHTML(o.title)}</strong></div><div class="row-list"><span class="muted">مانده قابل پرداخت</span><strong>${fmt(left(o,i))} تومان</strong></div><div class="modal-form" style="margin-top:16px"><div class="field"><label for="pay-account-id">پرداخت از حساب</label><select id="pay-account-id">${cashAccountOptions(p.accountId||defaultCashAccountId())}</select></div><div class="field"><label>مبلغ پرداختی (تومان) *</label><input id="pay-amount" value="${escapeHTML(groupedInput(p.amount))}" data-money-input="true" inputmode="numeric" /></div><div class="field"><label>تاریخ پرداخت (شمسی) *</label>${dateFieldButton("pay-date",p.date,"pay")}</div><div class="field"><label>توضیح یا شماره پیگیری</label><input id="pay-note" value="${escapeHTML(p.note)}" placeholder="اختیاری" /></div><div class="warn">پرداخت در سوابق می‌ماند و در صورت اشتباه می‌توانی آن را از تب «تاریخچه پرداخت‌ها» با دلیل ابطال کنی.</div><div class="row-inline"><button class="btn primary" data-action="pay-save">${icon('check')} ثبت پرداخت</button><button class="btn" data-action="close-modal">انصراف</button></div></div></section></div>`;}
// Phase 2.4: validate imported local data before replacing anything.
function validISO(s){if(typeof s!=='string'||!/^(19|20|21)\d{2}-\d{2}-\d{2}$/.test(s))return false;const d=new Date(s+'T12:00:00Z');return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===s;}
function validateBackup(parsed){
 if(!parsed||typeof parsed!=='object'||parsed.version!==1||!Array.isArray(parsed.obligations))throw Error('ساختار فایل پشتیبان شناخته نشد.');
 if(parsed.obligations.length>1000)throw Error('تعداد تعهدات بیش از حد مجاز است.');
 const validId=s=>typeof s==='string'&&/^[a-zA-Z0-9_-]{1,110}$/.test(s);
 const safeAmount=x=>Number.isSafeInteger(x)&&x>0&&x<=1e12;
 const ids=new Set();let totalRows=0;
 const obligations=parsed.obligations.map(o=>{
  if(!o||!validId(o.id)||ids.has(o.id)||!['loan','purchase','other'].includes(o.type)||typeof o.title!=='string'||!o.title.trim()||o.title.length>100||typeof o.party!=='string'||o.party.length>100||!['manual','auto'].includes(o.mode)||!safeAmount(o.principal)||typeof o.rate!=='number'||!Number.isFinite(o.rate)||o.rate<0||o.rate>100||!validISO(o.createdAt)||!Array.isArray(o.installments)||o.installments.length<1||o.installments.length>120||!Array.isArray(o.payments)||o.payments.length>2500)throw Error('اطلاعات یکی از تعهدات معتبر نیست.');
  ids.add(o.id);totalRows+=o.installments.length;if(totalRows>10000)throw Error('تعداد اقساط بیش از حد مجاز است.');
  const instIds=new Map();
  const installments=o.installments.map((i,idx)=>{if(!i||!validId(i.id)||ids.has(i.id)||i.number!==idx+1||!safeAmount(i.amount)||!validISO(i.due))throw Error('شماره، مبلغ یا تاریخ یکی از اقساط نامعتبر است.');ids.add(i.id);instIds.set(i.id,i);return {id:i.id,number:i.number,amount:i.amount,due:i.due};});
  const amounts=new Map();const payments=o.payments.map(p=>{if(!p||!validId(p.id)||ids.has(p.id)||!instIds.has(p.installmentId)||!safeAmount(p.amount)||!validISO(p.date)||typeof p.note!=='string'||p.note.length>250||(p.accountId!==undefined&&!validId(p.accountId))||(p.reversedAt!==undefined&&!validISO(p.reversedAt)))throw Error('یکی از تراکنش‌های فایل معتبر نیست.');ids.add(p.id);if(!p.reversedAt)amounts.set(p.installmentId,(amounts.get(p.installmentId)||0)+p.amount);return {id:p.id,installmentId:p.installmentId,amount:p.amount,date:p.date,note:p.note,accountId:p.accountId||'cash-main',...(p.reversedAt?{reversedAt:p.reversedAt,reverseReason:typeof p.reverseReason==='string'?p.reverseReason.slice(0,200):''}:{})};});
  for(const i of installments)if((amounts.get(i.id)||0)>i.amount)throw Error('مجموع پرداخت‌ها از مبلغ یک قسط بیشتر است.');
  let changes=[];if(o.changes!==undefined){if(!Array.isArray(o.changes)||o.changes.length>1000)throw Error('تعداد سوابق اصلاحات نامعتبر است.');changes=o.changes.map(c=>{if(!c||!validId(c.id)||!validISO(c.date)||typeof c.summary!=='string'||c.summary.length>200)throw Error('سوابق اصلاحات فایل نامعتبر هستند.');return {id:c.id,date:c.date,summary:c.summary,...(c.before&&typeof c.before==='object'?{before:c.before}:{}),...(c.after&&typeof c.after==='object'?{after:c.after}:{})};});}
  return {id:o.id,type:o.type,title:o.title,party:o.party,mode:o.mode,principal:o.principal,rate:o.rate,createdAt:o.createdAt,installments,payments,changes,...(typeof o.providerId==='string'&&providerById(o.providerId)?{providerId:o.providerId}:{}),...(o.type==='loan'&&['interest','qard'].includes(o.loanKind)?{loanKind:o.loanKind}:{})};
 });
 return obligations;
}
function validateCashLedger(parsed){
 const source=parsed&&typeof parsed==='object'?parsed:{};
 const validId=v=>typeof v==='string'&&/^[a-zA-Z0-9_-]{1,110}$/.test(v);
 const safeAmount=v=>Number.isSafeInteger(v)&&v>0&&v<=1e12;
 const safeBalance=v=>Number.isSafeInteger(v)&&v>=0&&v<=1e12;
 const rawSettings=source.cashSettings===undefined?{balance:0,configured:false,balanceDate:todayISO}:source.cashSettings;
 const legacyDate=rawSettings&&rawSettings.balanceDate!==undefined?rawSettings.balanceDate:todayISO;
 if(!rawSettings||typeof rawSettings!=='object'||!safeBalance(rawSettings.balance)||(rawSettings.configured!==undefined&&typeof rawSettings.configured!=='boolean')||!validISO(legacyDate)||legacyDate>todayISO)throw Error('موجودی یا تاریخ مبنای نقدی معتبر نیست.');
 const legacySettings={balance:rawSettings.balance,configured:rawSettings.balance>0||rawSettings.configured===true,balanceDate:legacyDate};
 let accounts;
 if(source.cashAccounts===undefined){
  accounts=[{id:'cash-main',name:'حساب اصلی',type:'bank',balance:legacySettings.balance,configured:legacySettings.configured,balanceDate:legacySettings.balanceDate,archived:false}];
 }else{
  if(!Array.isArray(source.cashAccounts)||source.cashAccounts.length<1||source.cashAccounts.length>50)throw Error('فهرست حساب‌ها معتبر نیست.');
  const accountIds=new Set();
  accounts=source.cashAccounts.map(a=>{
   if(!a||!validId(a.id)||accountIds.has(a.id)||typeof a.name!=='string'||a.name.trim().length<2||a.name.trim().length>50||!['bank','cash','wallet','other'].includes(a.type)||!safeBalance(a.balance)||(a.configured!==undefined&&typeof a.configured!=='boolean')||(a.archived!==undefined&&typeof a.archived!=='boolean'))throw Error('مشخصات یکی از حساب‌ها معتبر نیست.');
   const balanceDate=a.balanceDate||todayISO;
   if(!validISO(balanceDate)||balanceDate>todayISO)throw Error('تاریخ موجودی یکی از حساب‌ها معتبر نیست.');
   accountIds.add(a.id);
   return {id:a.id,name:a.name.trim(),type:a.type,balance:a.balance,configured:a.balance>0||a.configured===true,balanceDate,archived:a.archived===true};
  });
  if(!accountIds.has('cash-main'))throw Error('حساب اصلی برای سازگاری اطلاعات قبلی باید باقی بماند.');
  const main=accounts.find(a=>a.id==='cash-main');
  if(main.archived)throw Error('حساب اصلی قابل بایگانی نیست.');
  if(!accounts.some(a=>!a.archived))throw Error('حداقل یک حساب فعال باید وجود داشته باشد.');
 }
 const accountIds=new Set(accounts.map(a=>a.id));
 // Default categories are immutable and always present. Custom categories are
 // validated before transactions are mapped to them.
 const categories=defaultCashCategories();
 const defaultById=new Map(categories.map(c=>[c.id,c]));
 const categoryIds=new Set(categories.map(c=>c.id));
 const categoryNames=new Set(categories.map(c=>`${c.kind}|${categoryNameKey(c.name)}`));
 const rawCategories=source.cashCategories;
 const rawCategoryIds=new Set();
 if(rawCategories!==undefined){
  if(!Array.isArray(rawCategories)||rawCategories.length>200)throw Error('فهرست دسته‌بندی‌ها معتبر نیست.');
  for(const c of rawCategories){
   if(!c||typeof c!=='object'||!validId(c.id)||rawCategoryIds.has(c.id)||typeof c.name!=='string'||c.name.trim().length<2||c.name.trim().length>50||!['income','expense'].includes(c.kind)||(c.isDefault!==undefined&&typeof c.isDefault!=='boolean'))throw Error('مشخصات یکی از دسته‌بندی‌ها معتبر نیست.');
   rawCategoryIds.add(c.id);
   const name=c.name.trim(),base=defaultById.get(c.id);
   if(base){
    if(base.kind!==c.kind||base.name!==name||c.isDefault===false)throw Error('دسته‌بندی پیش‌فرض قابل تغییر نیست.');
    continue;
   }
   if(categoryIds.has(c.id)||c.isDefault===true||(c.isDefault!==undefined&&c.isDefault!==false))throw Error('شناسه یکی از دسته‌بندی‌ها تکراری یا نامعتبر است.');
   const nameKey=`${c.kind}|${categoryNameKey(name)}`;
   if(categoryNames.has(nameKey))throw Error('نام دسته‌بندی در یک گروه تکراری است.');
   if(categories.length>=200)throw Error('تعداد دسته‌بندی‌ها بیش از حد مجاز است.');
   categoryIds.add(c.id);categoryNames.add(nameKey);categories.push({id:c.id,name,kind:c.kind,isDefault:false});
  }
 }
 const resolveCategory=(kind,name,providedId)=>{
  const cleanName=String(name||'').trim()|| (kind==='income'?'سایر درآمدها':'سایر هزینه‌ها');
  if(cleanName.length>50)throw Error('نام دسته‌بندی یکی از تراکنش‌ها بیش از حد مجاز است.');
  if(providedId!==undefined&&providedId!==null&&providedId!==''){
   if(!validId(providedId))throw Error('شناسه دسته‌بندی یکی از تراکنش‌ها معتبر نیست.');
   const byId=categories.find(c=>c.id===providedId);
   if(byId){if(byId.kind!==kind)throw Error('نوع دسته‌بندی با نوع تراکنش سازگار نیست.');return byId;}
  }
  const byName=categories.find(c=>c.kind===kind&&categoryNameKey(c.name)===categoryNameKey(cleanName));
  if(byName)return byName;
  const newId=providedId||legacyCashCategoryId(kind,cleanName);
  const collision=categories.find(c=>c.id===newId);
  if(collision){if(collision.kind!==kind||categoryNameKey(collision.name)!==categoryNameKey(cleanName))throw Error('شناسه دسته‌بندی با اطلاعات دیگری تداخل دارد.');return collision;}
  if(categories.length>=200)throw Error('تعداد دسته‌بندی‌ها بیش از حد مجاز است.');
  const created={id:newId,name:cleanName,kind,isDefault:false};categories.push(created);categoryIds.add(newId);categoryNames.add(`${kind}|${categoryNameKey(cleanName)}`);return created;
 };
 const raw=source.cashEntries===undefined?[]:source.cashEntries;
 if(!Array.isArray(raw)||raw.length>1000)throw Error('تعداد درآمدها و هزینه‌ها بیش از حد مجاز است.');
 const ids=new Set();
 const entries=raw.map(e=>{
  const accountId=typeof e?.accountId==='string'?e.accountId:'cash-main';
  if(!e||!validId(e.id)||ids.has(e.id)||!['income','expense'].includes(e.kind)||typeof e.title!=='string'||e.title.trim().length<2||e.title.length>80||!safeAmount(e.amount)||!validISO(e.date)||!['once','monthly'].includes(e.recurrence)||typeof e.category!=='string'||e.category.length>50||typeof e.note!=='string'||e.note.length>250||!accountIds.has(accountId))throw Error('یکی از درآمدها یا هزینه‌های ثبت‌شده معتبر نیست.');
  ids.add(e.id);
  const category=resolveCategory(e.kind,e.category,e.categoryId);
  return {id:e.id,kind:e.kind,title:e.title.trim(),amount:e.amount,date:e.date,recurrence:e.recurrence,categoryId:category.id,category:category.name,note:e.note,accountId};
 });
 if(Array.isArray(source.obligations))for(const o of source.obligations)for(const payment of (o?.payments||[])){
  const accountId=payment?.accountId||'cash-main';
  if(!validId(accountId)||!accountIds.has(accountId))throw Error('حساب یکی از پرداخت‌های ثبت‌شده پیدا نشد.');
 }
 const rawTransfers=source.cashTransfers===undefined?[]:source.cashTransfers;
 if(!Array.isArray(rawTransfers)||rawTransfers.length>5000)throw Error('تعداد سوابق انتقال وجه بیش از حد مجاز است.');
 const transferIds=new Set(ids),accountMap=new Map(accounts.map(a=>[a.id,a]));
 const transfers=rawTransfers.map(t=>{
  const reversedAt=t?.reversedAt,reverseReason=t?.reverseReason;
  if(!t||!validId(t.id)||transferIds.has(t.id)||!validId(t.fromAccountId)||!validId(t.toAccountId)||t.fromAccountId===t.toAccountId||!accountIds.has(t.fromAccountId)||!accountIds.has(t.toAccountId)||!safeAmount(t.amount)||!validISO(t.date)||t.date>todayISO||typeof (t.note??'')!=='string'||(t.note??'').length>250)throw Error('یکی از انتقال‌های ثبت‌شده معتبر نیست.');
  const from=accountMap.get(t.fromAccountId),to=accountMap.get(t.toAccountId);
  if(!from.configured||!to.configured)throw Error('حساب مبدأ یا مقصد یکی از انتقال‌ها موجودی مبنا ندارد.');
  if(!reversedAt&&(from.archived||to.archived))throw Error('انتقال فعال به حساب بایگانی‌شده متصل است.');
  if(reversedAt!==undefined&&(!validISO(reversedAt)||reversedAt<t.date||reversedAt>todayISO||typeof reverseReason!=='string'||!reverseReason.trim()||reverseReason.length>200))throw Error('اطلاعات ابطال یکی از انتقال‌ها معتبر نیست.');
  transferIds.add(t.id);
  return {id:t.id,fromAccountId:t.fromAccountId,toAccountId:t.toAccountId,amount:t.amount,date:t.date,note:t.note||'',...(reversedAt?{reversedAt,reverseReason:reverseReason.trim()}:{})};
 });
 const main=accounts.find(a=>a.id==='cash-main');
 return {entries,transfers,categories,settings:{balance:main.balance,configured:main.configured,balanceDate:main.balanceDate},accounts};
}
/* Phase 3.0: account-aware snapshot synchronization, optimistic locking, safe opt-in migration. */
const CLOUD_CONFIG=window.GHESTYAR_SUPABASE||{};
const cloud={client:null,user:null,phase:'local',revision:0,dirty:false,writing:false,accountOpen:false,error:'',authMode:'login',activationId:null,recovery:false};
let cloudCacheFingerprint=null; // Last cache this tab read or wrote; guards against stale-tab overwrites.
function cloudCacheKey(){return 'ghestyar_cloud_cache_'+cloud.user.id;}
function cloudStatusText(){return ({local:'ذخیره روی همین دستگاه',disabled:'استفاده روی دستگاه‌های دیگر فعلاً فعال نیست',loading:'در حال آماده‌سازی حساب',choose:'حساب آماده است',ready:'اطلاعات به‌روز است',pending:'در حال ذخیره تغییرات',error:'اتصال برقرار نشد',conflict:'نیاز به بررسی اطلاعات'})[cloud.phase]||'حساب من';}
function cloudConfigReady(){return /^https:\/\/[\w-]+\.supabase\.co\/?$/.test(CLOUD_CONFIG.url||'')&&!String(CLOUD_CONFIG.url).includes('YOUR-')&&typeof CLOUD_CONFIG.publishableKey==='string'&&!CLOUD_CONFIG.publishableKey.includes('YOUR_')&&CLOUD_CONFIG.publishableKey.length>24;}
function cloudSnapshot(){return {version:1,obligations:data,cashEntries,cashTransfers,cashCategories,cashSettings,cashAccounts};}
function readCloudCache(){try{const raw=localStorage.getItem(cloudCacheKey());cloudCacheFingerprint=raw;return raw?JSON.parse(raw):null;}catch(e){return null;}}
function cloudCacheChanged(){
 if(!cloud.user)return false;
 try{return localStorage.getItem(cloudCacheKey())!==cloudCacheFingerprint;}
 catch(_e){return false;}
}
function showCacheConflict(){
 cloud.phase='conflict';cloud.error='داده‌های این حساب در برگه دیگری از مرورگر تغییر کرده‌اند. برای جلوگیری از جایگزینی اطلاعات، ثبت این برگه متوقف شد. ابتدا پشتیبان بگیر و نسخه سامانه را بررسی کن.';
 // Do not destroy unsaved input fields while informing the user about the conflict.
 if(hasUnfinishedEntry()){cloud.accountOpen=false;toast('اطلاعات در دستگاه دیگری هم تغییر کرده است. اطلاعات فرم فعلی باقی مانده؛ ابتدا آن را ذخیره کن و سپس دوباره تلاش کن.','error');return;}
 cloud.accountOpen=true;toast('اطلاعات در دستگاه دیگری تغییر کرده است؛ اطلاعات قبلی جایگزین نشد.','error');render();
}
function persistCloudCache(dirty=false){try{
 const raw=JSON.stringify({baseRevision:cloud.revision,dirty,obligations:data,cashEntries,cashTransfers,cashCategories,cashSettings,cashAccounts});
 localStorage.setItem(cloudCacheKey(),raw);cloudCacheFingerprint=raw;return true;
 }catch(e){toast('ذخیره نسخه بازیابی این دستگاه ممکن نشد.','error');return false;}}
function hasUnfinishedEntry(){return Boolean(state.payment||state.edit||state.settleTarget||state.deleteTarget||state.cashEntryModal||state.cashAccountModal||state.cashTransferModal||state.cashCategoryModal||state.cashCategoryDeleteModal||(state.page==='add'&&state.draft));}
function setCloudPhase(phase,msg=''){cloud.phase=phase;cloud.error=msg;render();}
function localReload(){data=loadLocalData();}
async function cloudActivate(user){
 if(!user?.id)return;
 if(cloud.user?.id===user.id&&['loading','ready','pending','choose','conflict'].includes(cloud.phase))return;
 cloud.user=user;cloud.revision=0;cloud.dirty=false;cloudCacheFingerprint=null;cloud.activationId=user.id;cloud.accountOpen=cloud.recovery;
 setCloudPhase('loading');
 try{
  const {data:row,error}=await cloud.client.from('ghestyar_wallets').select('revision,payload').eq('user_id',user.id).maybeSingle();
  if(error)throw error;if(cloud.user?.id!==user.id)return;
  const saved=readCloudCache();
  if(!row){
   cloud.revision=0;
   // Recover unsent first-write data if the first upload failed, rather than asking to start over.
   if(saved?.dirty){
    try{
     const pending=validateBackup(saved),ledger=validateCashLedger(saved);
     data=pending;cashEntries=ledger.entries;cashTransfers=ledger.transfers;cashSettings=ledger.settings;cashAccounts=ledger.accounts;cashCategories=ledger.categories;cloud.dirty=true;
     if(saved.baseRevision===0){cloud.phase='pending';render();queueMicrotask(pushCloud);return;}
     cloud.phase='conflict';cloud.accountOpen=true;render();return;
    }catch(e){cloud.phase='conflict';cloud.accountOpen=true;render();return;}
   }
   // A new cloud account begins blank. Guest records remain separately in KEY for opt-in import.
   data=[];cashEntries=[];cashTransfers=[];cashCategories=defaultCashCategories();cashSettings={balance:0,configured:false,balanceDate:todayISO};cashAccounts=defaultCashAccounts(cashSettings);setCloudPhase('choose');cloud.accountOpen=true;render();return;
  }
  if(!Number.isSafeInteger(row.revision)||row.revision<1)throw Error('شماره نسخه پرونده حسابی معتبر نیست.');
  const loaded=validateBackup(row.payload),loadedLedger=validateCashLedger(row.payload);cloud.revision=row.revision;
  if(saved?.dirty){
    try{const pending=validateBackup(saved),ledger=validateCashLedger(saved);
      data=pending;cashEntries=ledger.entries;cashTransfers=ledger.transfers;cashSettings=ledger.settings;cashAccounts=ledger.accounts;cashCategories=ledger.categories;cloud.dirty=true;
      if(saved.baseRevision===row.revision){cloud.phase='pending';render();queueMicrotask(pushCloud);return;}
      cloud.phase='conflict';cloud.accountOpen=true;render();return;
    }catch(e){cloud.phase='conflict';cloud.accountOpen=true;render();return;}
  }
  data=loaded;cashEntries=loadedLedger.entries;cashTransfers=loadedLedger.transfers;cashSettings=loadedLedger.settings;cashAccounts=loadedLedger.accounts;cashCategories=loadedLedger.categories;cloud.dirty=false;persistCloudCache(false);setCloudPhase('ready');
  pushState.loaded=false;pushState.active=false;queueMicrotask(refreshBackgroundPushState);
 }catch(e){if(cloud.user?.id!==user.id)return;cloud.accountOpen=true;setCloudPhase('error','بارگذاری پرونده حسابی ناموفق بود: '+e.message);}
}
async function pushCloud(){
 if(!cloud.user||cloud.writing||!cloud.dirty||!['ready','pending','error'].includes(cloud.phase))return;
 if(!cloud.client)return;
 cloud.writing=true;cloud.phase='pending';render();
 const snapshot=cloudSnapshot();const revision=cloud.revision;const uid=cloud.user.id;
 try{
  const {data:newRevision,error}=await cloud.client.rpc('save_ghestyar_wallet',{expected_revision:revision,incoming_payload:snapshot});
  if(error)throw error;
  if(cloud.user?.id!==uid)return;
  if(!Number.isSafeInteger(Number(newRevision))||Number(newRevision)<=revision)throw Error('پاسخ سامانه شماره نسخه معتبر ندارد.');
  cloud.revision=Number(newRevision);
  // Another tab may have changed its pending snapshot while this request was in flight.
  if(cloudCacheChanged()){cloud.dirty=true;showCacheConflict();return;}
  const changed=JSON.stringify(cloudSnapshot())!==JSON.stringify(snapshot);
  cloud.dirty=changed;
  persistCloudCache(changed);
  cloud.phase=changed?'pending':'ready';render();
 }catch(e){if(cloud.user?.id!==uid)return;
  const conflict=/SYNC_CONFLICT|409|23505/.test((e.message||'')+' '+(e.code||''));
  cloud.phase=conflict?'conflict':'error';cloud.error=conflict?'پرونده در دستگاه دیگری تغییر کرده است. داده‌های محلی حفظ شده‌اند؛ ابتدا پشتیبان بگیر.':e.message||'خطای اتصال';
  if(conflict)cloud.accountOpen=true;
  render();
 }finally{cloud.writing=false;if(cloud.user?.id===uid&&cloud.dirty&&cloud.phase==='pending')queueMicrotask(pushCloud);}
}
async function cloudCheckUpdates(){
 if(!cloud.user||cloud.dirty||cloud.writing||cloud.phase!=='ready'||document.hidden||hasUnfinishedEntry())return;
 try{const uid=cloud.user.id;const {data:row,error}=await cloud.client.from('ghestyar_wallets').select('revision,payload').eq('user_id',uid).maybeSingle();
  if(error)throw error;if(!row||cloud.user?.id!==uid||cloud.dirty||hasUnfinishedEntry())return;
  if(cloudCacheChanged()){showCacheConflict();return;}
  if(row.revision>cloud.revision){const next=validateBackup(row.payload),ledger=validateCashLedger(row.payload);data=next;cashEntries=ledger.entries;cashTransfers=ledger.transfers;cashSettings=ledger.settings;cashAccounts=ledger.accounts;cashCategories=ledger.categories;cloud.revision=row.revision;persistCloudCache(false);state.edit=null;state.payment=null;render();toast('آخرین تغییرات دستگاه دیگر دریافت شد.');}
 }catch(e){console.warn('Cloud refresh skipped:',e.message);}
}
async function cloudChoose(importLocal){
 if(!cloud.user||cloud.phase!=='choose')return;
 let chosen=[],ledger={entries:[],transfers:[],categories:defaultCashCategories(),settings:{balance:0,configured:false,balanceDate:todayISO},accounts:defaultCashAccounts({balance:0,configured:false,balanceDate:todayISO})};
 if(importLocal){try{const raw=localStorage.getItem(KEY);if(!raw)throw Error('اطلاعات محلی پیدا نشد.');const parsed=JSON.parse(raw);chosen=validateBackup(parsed);ledger=validateCashLedger(parsed);}catch(e){toast('انتقال اطلاعات این دستگاه انجام نشد. دوباره تلاش کن.','error');return;}
 if(!confirm(`آیا ${chosen.length} تعهد، ${ledger.entries.length} درآمد و هزینه و ${ledger.transfers.length} انتقال و ${ledger.categories.length} دسته‌بندی از این دستگاه به حساب تو منتقل شود؟ اگر اطلاعات این دستگاه را فقط برای آشنایی با برنامه وارد کرده‌ای، گزینه «شروع از ابتدا» را انتخاب کن.`))return;}
 data=chosen;cashEntries=ledger.entries;cashTransfers=ledger.transfers;cashSettings=ledger.settings;cashAccounts=ledger.accounts;cashCategories=ledger.categories;cloud.dirty=true;cloud.accountOpen=false;persistCloudCache(true);cloud.phase='pending';render();pushCloud();
}
async function cloudReloadServer(){
 if(!cloud.user||!['conflict','error'].includes(cloud.phase))return;
 if(!confirm('تغییرات ذخیره‌نشده این دستگاه با آخرین اطلاعات حسابت جایگزین می‌شوند. ابتدا از داده‌های فعلی فایل پشتیبان گرفته‌ای؟'))return;
 const uid=cloud.user.id;
 try{const {data:row,error}=await cloud.client.from('ghestyar_wallets').select('revision,payload').eq('user_id',uid).maybeSingle();if(error)throw error;
 if(!row)throw Error('پرونده حسابی پیدا نشد.');const next=validateBackup(row.payload),ledger=validateCashLedger(row.payload);
 if(!safetyCheckpoint('پیش از دریافت نسخه سامانه'))return;
 data=next;cashEntries=ledger.entries;cashTransfers=ledger.transfers;cashSettings=ledger.settings;cashAccounts=ledger.accounts;cashCategories=ledger.categories;cloud.revision=row.revision;cloud.dirty=false;persistCloudCache(false);cloud.accountOpen=false;cloud.phase='ready';state.draft=null;state.edit=null;state.payment=null;render();toast('اطلاعات حساب به‌روز شد.');
 }catch(e){toast('دریافت اطلاعات انجام نشد. دوباره تلاش کن.','error');}
}
async function cloudAuthAction(action){
 if(!cloud.client){toast('این امکان فعلاً در دسترس نیست. بعداً دوباره تلاش کن.','error');return;}
 if(action==='cloud-reset-request'){
   const email=document.getElementById('cloud-email')?.value.trim();
   if(!email||!/^\S+@\S+\.\S+$/.test(email)){toast('ایمیل معتبر وارد کن.','error');return;}
   if(location.protocol!=='http:'&&location.protocol!=='https:'){toast('بازیابی رمز عبور در حال حاضر در دسترس نیست.','error');return;}
   const {error}=await cloud.client.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});
   if(error)toast('ارسال پیوند بازیابی انجام نشد. دوباره تلاش کن.','error');
   else toast('در صورت وجود حساب، ایمیل بازیابی ارسال می‌شود.');
   return;
 }
 if(action==='cloud-reset-update'){
   const password=document.getElementById('cloud-new-password')?.value;
   if(!password||password.length<8){toast('رمز جدید حداقل ۸ نویسه باشد.','error');return;}
   const {error}=await cloud.client.auth.updateUser({password});
   if(error)toast('تغییر رمز عبور انجام نشد. دوباره تلاش کن.','error');
   else{cloud.recovery=false;cloud.accountOpen=false;render();toast('رمز جدید ثبت شد.');}
   return;
 }
 if(action==='cloud-logout'){
  if(cloud.dirty||cloud.writing||cloud.phase==='conflict'){toast('پیش از خروج، صبر کن تا ذخیره اطلاعات کامل شود یا یک نسخه پشتیبان بگیر.','error');return;}
  if(pushState.active)await disableBackgroundPush(true);
  const {error}=await cloud.client.auth.signOut();if(error)toast('خروج از حساب انجام نشد. دوباره تلاش کن.','error');return;
 }
 const email=document.getElementById('cloud-email')?.value.trim(),password=document.getElementById('cloud-password')?.value;
 if(!email||!/^\S+@\S+\.\S+$/.test(email)||!password||password.length<8){toast('ایمیل معتبر و رمز عبور حداقل ۸ نویسه وارد کن.','error');return;}
 const btn=document.querySelector(`[data-action="${action}"]`);if(btn)btn.disabled=true;
 try{let result;
  if(action==='cloud-register'){
   const opt=(location.protocol==='https:'||location.protocol==='http:')?{emailRedirectTo:location.origin+location.pathname}:{};
   result=await cloud.client.auth.signUp({email,password,options:opt});
   if(result.error)throw result.error;
   if(result.data.session){toast('حساب ساخته شد. در حال آماده‌سازی اطلاعات...');await cloudActivate(result.data.user);}
   else toast('برای تأیید حساب، پیوندی به ایمیلت فرستاده شده است. ایمیلت را بررسی کن.');
  }else{
   result=await cloud.client.auth.signInWithPassword({email,password});if(result.error)throw result.error;
   toast('ورود با موفقیت انجام شد.');await cloudActivate(result.data.user);
  }
 }catch(e){toast('ورود یا ساخت حساب انجام نشد. ایمیل و رمز عبورت را بررسی کن و دوباره تلاش کن.','error');}finally{if(btn)btn.disabled=false;}
}
function friendlyAccountError(){
 const message=String(cloud.error||'');
 if(/SYNC_CONFLICT|409|23505|تغییر هم‌زمان|تعارض/.test(message))return 'اطلاعات این حساب در دستگاه دیگری هم تغییر کرده است. برای جلوگیری از جایگزینی ناخواسته، ابتدا نسخه پشتیبان بگیر و سپس دوباره تلاش کن.';
 if(/network|fetch|اتصال|بارگذاری|Supabase|کتابخانه|timeout/i.test(message))return 'اتصال برقرار نشد. اینترنتت را بررسی کن و دوباره تلاش کن.';
 return 'در حال حاضر دریافت اطلاعات ممکن نیست. کمی بعد دوباره تلاش کن.';
}
function accountModal(){
 if(!cloud.accountOpen)return '';
 let body='';
 if(!cloud.client){
  body=`<div class="cloud-banner is-warning"><strong>دسترسی به اطلاعات در چند دستگاه فعلاً فعال نیست</strong><p>می‌توانی مثل همیشه از قسط‌یار روی همین دستگاه استفاده کنی. اطلاعات ثبت‌شده‌ات در این دستگاه باقی می‌ماند.</p></div>`;
 }else if(!cloud.user){
  body=`<div class="cloud-banner"><strong>اطلاعاتت را همیشه همراه داشته باش</strong><p>با ساخت حساب، می‌توانی اطلاعات قسط‌ها و پرداخت‌هایت را در دستگاه‌های مختلف در دسترس داشته باشی.</p></div><div class="field"><label for="cloud-email">ایمیل</label><input id="cloud-email" type="email" autocomplete="email" dir="ltr" placeholder="you@example.com"></div><div class="field"><label for="cloud-password">رمز عبور (حداقل ۸ نویسه)</label><input id="cloud-password" type="password" autocomplete="current-password" dir="ltr" placeholder="••••••••"></div><div class="cloud-actions"><button class="btn primary" data-action="cloud-login">ورود به حساب</button><button class="btn" data-action="cloud-register">ساخت حساب جدید</button></div><button class="btn" data-action="cloud-reset-request">رمز عبورم را فراموش کرده‌ام</button>`;
 }else if(cloud.recovery){
  body=`<div class="cloud-banner"><strong>ساخت رمز عبور جدید</strong><p>رمز عبور تازه‌ات را وارد کن.</p></div><div class="field"><label for="cloud-new-password">رمز عبور جدید</label><input type="password" id="cloud-new-password" autocomplete="new-password" dir="ltr" minlength="8"></div><button class="btn primary" data-action="cloud-reset-update">ذخیره رمز جدید</button>`;
 }else if(cloud.phase==='choose'){
  body=`<div class="cloud-banner"><strong>حسابت آماده است</strong><p>هنوز اطلاعاتی در این حساب ثبت نشده است. می‌توانی از ابتدا شروع کنی یا اطلاعات همین دستگاه را به حساب جدیدت منتقل کنی.</p></div><div class="cloud-actions"><button class="btn primary" data-action="cloud-start-empty">شروع از ابتدا</button><button class="btn" data-action="cloud-import-local">انتقال اطلاعات این دستگاه</button></div>`;
 }else{
  const description=cloud.phase==='ready'?'اطلاعاتت به‌روز است و در دستگاه‌های واردشده با همین حساب در دسترس خواهد بود.':cloud.phase==='pending'?'تغییراتت در حال ذخیره شدن است. تا پایان این کار، برنامه را نبند.':cloud.phase==='conflict'?friendlyAccountError():cloud.phase==='error'?friendlyAccountError():'اطلاعات حسابت در حال آماده‌سازی است.';
  body=`<div class="cloud-banner ${['conflict','error'].includes(cloud.phase)?'is-warning':''}"><strong>${cloudStatusText()}</strong><span class="cloud-email" dir="ltr">${escapeHTML(cloud.user.email||'')}</span><p>${description}</p></div><div class="cloud-actions"><button class="btn" data-action="export">ذخیره نسخه پشتیبان</button>${cloud.phase==='conflict'?'<button class="btn primary" data-action="cloud-reload">دریافت اطلاعات ذخیره‌شده</button>':''}${cloud.phase==='error'||cloud.phase==='pending'?'<button class="btn primary" data-action="cloud-retry">تلاش دوباره</button>':''}${cloud.phase==='ready'?'<button class="btn" data-action="cloud-check">بررسی به‌روزرسانی</button>':''}<button class="btn danger" data-action="cloud-logout" ${cloud.dirty||cloud.writing?'disabled':''}>خروج از حساب</button></div>`;
 }
 return `<div class="modal-backdrop" data-action="account-close"><section class="modal account-modal" role="dialog" aria-modal="true" aria-labelledby="account-title"><div class="modal-head"><h2 id="account-title">${icon('user-circle')} حساب من</h2><button class="close-btn" data-action="account-close" aria-label="بستن">${icon('close')}</button></div><div class="cloud-panel">${body}</div></section></div>`;
}
async function initCloud(){
 if(!cloudConfigReady()){cloud.phase='disabled';render();return;}
 if(!window.supabase?.createClient){cloud.phase='error';cloud.error='کتابخانه Supabase بارگذاری نشد؛ اتصال اینترنت را بررسی کن.';render();return;}
 cloud.client=window.supabase.createClient(CLOUD_CONFIG.url,CLOUD_CONFIG.publishableKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true},db:{schema:'public'}});
 cloud.client.auth.onAuthStateChange((event,session)=>{
  if(event==='PASSWORD_RECOVERY'){cloud.recovery=true;cloud.accountOpen=true;render();}
  if(event==='SIGNED_OUT'){
   const previous=cloud.user?.id;cloud.user=null;cloud.revision=0;cloud.dirty=false;cloudCacheFingerprint=null;cloud.phase='local';cloud.accountOpen=false;cloud.error='';cloud.activationId=null;cloud.recovery=false;localReload();state.payment=null;state.edit=null;state.draft=null;render();
   if(previous)toast('از حساب خارج شدی؛ اطلاعات محلی مستقل نمایش داده می‌شوند.');
  }else if(event==='SIGNED_IN'&&session?.user){queueMicrotask(()=>cloudActivate(session.user));}
 });
 try{const {data:authData,error}=await cloud.client.auth.getUser();if(error&&error.status!==400)console.warn('Auth check:',error.message);if(authData?.user)await cloudActivate(authData.user);else{cloud.phase='local';render();}}
 catch(e){cloud.phase='error';cloud.error=e.message;render();}
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action]');if(!el)return;const action=el.dataset.action;
 if(action==='account-close'){if(el.classList.contains('modal-backdrop')&&e.target.closest('.modal'))return;cloud.accountOpen=false;render();}
 else if(action==='account-open'){cloud.accountOpen=true;render();}
 else if(['cloud-login','cloud-register','cloud-logout','cloud-reset-request','cloud-reset-update'].includes(action))cloudAuthAction(action);
 else if(action==='cloud-start-empty'||action==='cloud-import-local')cloudChoose(action==='cloud-import-local');
 else if(action==='cloud-retry'){if(cloud.dirty)pushCloud();else if(cloud.user)cloudActivate(cloud.user);}
 else if(action==='cloud-reload')cloudReloadServer();
 else if(action==='cloud-check')cloudCheckUpdates();
});
window.addEventListener('online',()=>{if(cloud.dirty)pushCloud();else cloudCheckUpdates();});
window.addEventListener('focus',()=>{refreshCurrentDay();if(cloud.dirty)pushCloud();else cloudCheckUpdates();});
setInterval(()=>{if(document.hidden)return;if(cloud.dirty&&cloud.phase==='error')pushCloud();else cloudCheckUpdates();},45000);
window.addEventListener('DOMContentLoaded',initCloud);

function legacyArchiveExists(){try{return !!localStorage.getItem(LEGACY_SAMPLE_ARCHIVE);}catch(e){return false;}}
function settingsPageAdvanced(){return '';}

function settingsPage(){
 const recoverable=safetyCheckpoints().map((cp,index)=>({cp,index})).filter(({cp})=>cp.deletedObId&&cp.obligations.some(o=>o.id===cp.deletedObId)&&!data.some(o=>o.id===cp.deletedObId)).reverse();
 return `<section class="personal-settings" aria-label="تنظیمات قسط‌یار">
  <div class="personal-settings-lead"><h2>تنظیمات قسط‌یار</h2><p>همه تنظیمات و راه‌های نگهداری اطلاعاتت، یک‌جا و ساده.</p></div>
  <div class="personal-setting-shortcuts">
   <button data-action="account-open" class="personal-setting-row">${icon('user-circle')}<span><strong>حساب من</strong><small>${cloud.user?'دسترسی به اطلاعات در دستگاه‌های دیگر':'برای همراه داشتن اطلاعاتت در دستگاه‌های دیگر'}</small></span>${icon('chevron-left')}</button>
   <button data-nav="reminders" class="personal-setting-row">${icon('bell')}<span><strong>یادآوری اقساط</strong><small>تنظیم زمان و اعلان یادآوری‌ها</small></span>${icon('chevron-left')}</button>
   <button data-nav="reports" class="personal-setting-row">${icon('chart')}<span><strong>گزارش‌های مالی</strong><small>مرور پرداخت‌ها و وضعیت ماه‌های آینده</small></span>${icon('chevron-left')}</button>
   <div class="personal-setting-row personal-setting-theme">${icon('sun')}<span><strong>ظاهر برنامه</strong><small>انتخاب حالت روشن یا تیره</small></span>${themeButton()}</div>
   <button data-action="export" class="personal-setting-row">${icon('download')}<span><strong>ذخیره نسخه پشتیبان</strong><small>یک نسخه از اطلاعاتت روی گوشی ذخیره کن</small></span>${icon('chevron-left')}</button>
   <button data-action="import-pick" class="personal-setting-row">${icon('refresh')}<span><strong>بازیابی نسخه پشتیبان</strong><small>بازگرداندن اطلاعات از فایل قبلی</small></span>${icon('chevron-left')}</button>
   <input type="file" id="backup-file" accept=".ghestyar,.json,application/json" hidden />
   ${recoverable.map(({cp,index})=>`<button class="personal-setting-row" data-action="restore-deleted" data-index="${index}" data-ob="${escapeHTML(cp.deletedObId)}">${icon('refresh')}<span><strong>بازیابی «${escapeHTML(cp.obligations.find(o=>o.id===cp.deletedObId)?.title||'تعهد حذف‌شده')}»</strong><small>بازگرداندن تعهد و سوابق پرداخت آن</small></span>${icon('chevron-left')}</button>`).join('')}
   ${/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)?`<button data-gh-install-open class="personal-setting-row">${icon('download')}<span><strong>افزودن قسط‌یار به گوشی</strong><small>بازکردن سریع از صفحه اصلی</small></span>${icon('chevron-left')}</button>`:''}
  </div>
  <details class="personal-advanced personal-danger-zone"><summary>${icon('shield')} حذف اطلاعات برنامه ${icon('chevron-left')}</summary><div class="panel settings-box"><p>با این کار، تعهدات، اقساط، درآمدها، هزینه‌ها و دسته‌بندی‌های شخصی ثبت‌شده پاک می‌شوند. اگر ممکن است بعداً به آن‌ها نیاز داشته باشی، ابتدا نسخه پشتیبان بگیر.</p><button class="btn danger" data-action="erase-all">${icon('trash')} پاک‌کردن همه اطلاعات</button></div></details>
 </section>`;
}
function editModal(){if(!state.edit)return '';const e=state.edit,o=data.find(x=>x.id===e.ob);if(!o)return '';let body='';if(e.kind==='ob'){body=`<div class="field"><label for="edit-title">عنوان تعهد</label><input id="edit-title" maxlength="100" value="${escapeHTML(o.title)}"/></div><div class="field"><label for="edit-party">نام بانک، فروشنده یا طرف حساب</label><input id="edit-party" maxlength="100" value="${escapeHTML(o.party)}"/></div>${o.type!=='other'?`<div class="field"><label for="edit-provider">انتخاب سریع ارائه‌دهنده</label><div class="provider-line">${providerMark(o.providerId)}<select id="edit-provider">${providerOptions(o.type,o.providerId)}</select></div></div>`:''}<p class="muted small">مشخصات قابل تغییرند؛ اقساط و پرداخت‌ها حفظ می‌شوند.</p>`;}else{const i=o.installments.find(x=>x.id===e.inst);if(!i)return '';body=`<p class="muted">قسط ${fnum(i.number)} از ${escapeHTML(o.title)}</p><div class="field"><label for="edit-amount">مبلغ قسط (تومان)</label><input id="edit-amount" inputmode="numeric" value="${escapeHTML(e.amount??groupedInput(i.amount))}" data-money-input="true" inputmode="numeric"/></div><div class="field"><label for="edit-due">سررسید شمسی</label>${dateFieldButton('edit-due',e.due??jText(i.due,true),'edit')}</div><p class="muted small">مبلغ جدید نباید از پرداخت‌های ثبت‌شده این قسط کمتر باشد. قسط کاملاً تسویه‌شده قابل ویرایش نیست.</p>`;}
 return `<div class="modal-backdrop" data-action="close-edit"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="edit-heading"><div class="modal-head"><h2 id="edit-heading">${e.kind==='ob'?'ویرایش مشخصات تعهد':'اصلاح قسط پرداخت‌نشده'}</h2><button class="close-btn" data-action="close-edit" aria-label="بستن">${icon('close')}</button></div><div class="modal-form">${body}<div class="row-inline"><button class="btn primary" data-action="edit-save">ذخیره تغییرات</button><button class="btn" data-action="close-edit">انصراف</button></div></div></section></div>`;}
/* 4.1.1 — explicit, recoverable deletion of one obligation. */
function deleteObligationModal(){
 if(!state.deleteTarget)return '';
 const o=data.find(x=>x.id===state.deleteTarget);
 if(!o)return '';
 const payments=o.payments.length;
 const hadPayments=payments>0;
 return `<div class="modal-backdrop delete-backdrop" data-action="delete-close"><section class="modal delete-obligation-modal" role="dialog" aria-modal="true" aria-labelledby="delete-ob-title" aria-describedby="delete-ob-desc">
  <div class="modal-head"><h2 id="delete-ob-title">${icon('trash')} حذف یک تعهد</h2><button type="button" class="close-btn" data-action="delete-close" aria-label="انصراف و بستن">${icon('close')}</button></div>
  <div class="delete-ob-summary"><strong>${escapeHTML(o.title)}</strong><span>${fnum(o.installments.length)} قسط · ${fmt(total(o))} تومان</span><span>${fnum(payments)} سابقه پرداخت (شامل پرداخت‌های ابطال‌شده)</span></div>
  <p id="delete-ob-desc" class="delete-ob-warning">${hadPayments?'هشدار: با حذف این تعهد، تمام اقساط و سوابق پرداخت آن نیز از اطلاعات فعال حذف می‌شوند. اگر پرداخت واقعی داشته‌ای، به‌جای حذف اشتباه، مشخصات تعهد را ویرایش کن.':'این تعهد و جدول اقساط آن از فهرست حذف می‌شوند.'} پیش از حذف، یک نسخه محافظتی از اطلاعاتت نگهداری می‌شود؛ با این حال بهتر است نسخه پشتیبان جداگانه هم داشته باشی.</p>
  ${hadPayments?`<div class="field"><label for="delete-title-confirm">برای تأیید، نام همین تعهد را وارد کن:</label><input id="delete-title-confirm" autocomplete="off" spellcheck="false" placeholder="${escapeHTML(o.title)}" aria-label="نام تعهد برای تأیید حذف"></div>`:''}
  <div class="delete-ob-actions"><button type="button" class="btn delete-ob-final" data-action="delete-confirm">${icon('trash')} حذف این تعهد</button><button type="button" class="btn" data-action="delete-close">انصراف</button></div>
 </section></div>`;
}
function confirmDeleteObligation(){
 const obId=state.deleteTarget;
 const o=data.find(x=>x.id===obId);
 if(!o){state.deleteTarget=null;render();toast('تعهد دیگر در فهرست وجود ندارد.','error');return;}
 if(cloud.user&&(cloud.phase!=='ready'||cloud.dirty||cloud.writing)){
  toast('ابتدا منتظر ذخیره کامل اطلاعات حساب بمان و سپس دوباره حذف کن.','error');return;
 }
 if(o.payments.length&&((document.getElementById('delete-title-confirm')?.value||'').trim()!==o.title.trim())){
  toast('برای حذف تعهد دارای سابقه پرداخت، نام تعهد را دقیق وارد کن.','error');
  document.getElementById('delete-title-confirm')?.focus();return;
 }
 if(!safetyCheckpoint('پیش از حذف تعهد: '+o.title,{deletedObId:o.id}))return;
 // Never mutate the original wallet until the pre-delete checkpoint is verified.
 if(!commit(data.filter(x=>x.id!==obId)))return;
 state.deleteTarget=null;
 state.selectedId=null;
 nav('obligations');
 toast(cloud.user?'تعهد حذف شد و اطلاعات در حال ذخیره است.':'تعهد حذف شد. امکان بازیابی از تنظیمات وجود دارد.');
}
function restoreDeletedObligation(index,obId){
 const checkpoints=safetyCheckpoints();
 const checkpoint=checkpoints[index];
 if(!checkpoint||checkpoint.deletedObId!==obId){toast('نسخه بازیابی این تعهد پیدا نشد.','error');return;}
 if(cloud.user&&(cloud.phase!=='ready'||cloud.dirty||cloud.writing)){
  toast('برای بازیابی، ابتدا صبر کن تا ذخیره اطلاعات کامل شود.','error');return;
 }
 let recovered;
 try{recovered=validateBackup({version:1,obligations:checkpoint.obligations}).find(x=>x.id===obId);}
 catch(e){toast('اطلاعات این تعهد قابل بازیابی نیست.','error');return;}
 if(!recovered){toast('اطلاعات تعهد در نسخه بازیابی موجود نیست.','error');return;}
 if(data.some(x=>x.id===obId)){toast('این تعهد از قبل در فهرست موجود است.');return;}
 if(!window.confirm(`تعهد «${recovered.title}» همراه با تمام اقساط و سوابق پرداختش به فهرست فعلی بازگردد؟`))return;
 if(!commit([...data,recovered]))return;
 state.selectedId=recovered.id;
 state.detailTab='schedule';
 nav('detail');
 toast(cloud.user?'تعهد بازیابی شد و اطلاعات در حال ذخیره است.':'تعهد و سوابق پرداختش بازیابی شدند.');
}
/* 4.1 — non-destructive safety checkpoints, account-scoped and local-only. */
const SAFETY_CHECKPOINT_PREFIX='ghestyar_emergency_v41_';
function pruneSafetyCheckpoints(keep=1){try{const all=safetyCheckpoints();if(all.length>keep)localStorage.setItem(safetyCheckpointKey(),JSON.stringify(all.slice(-keep)));}catch(_e){}}
function safetyCheckpointKey(){return SAFETY_CHECKPOINT_PREFIX+(cloud.user?.id||'local');}
function safetyCheckpoints(){
 try{
  const records=JSON.parse(localStorage.getItem(safetyCheckpointKey())||'[]');
  if(!Array.isArray(records))return [];
  return records.filter(r=>r&&typeof r.createdAt==='string'&&Array.isArray(r.obligations));
 }catch(_e){return [];}
}
function safetyCheckpoint(label,metadata={}){
 if(!data.length&&!cashEntries.length&&!cashTransfers.length&&!cashAccounts.some(a=>a.configured)&&!cashCategories.some(c=>!c.isDefault))return true;
 try{
  const verified=validateBackup({version:1,obligations:data}),ledger=validateCashLedger({cashEntries,cashTransfers,cashCategories,cashSettings,cashAccounts,obligations:verified});
  const existing=safetyCheckpoints();
  const cp={createdAt:new Date().toISOString(),label,obligations:verified,cashEntries:ledger.entries,cashTransfers:ledger.transfers,cashSettings:ledger.settings,cashAccounts:ledger.accounts,cashCategories:ledger.categories,...metadata};
  let serialized=JSON.stringify([...existing,cp].slice(-2));
  try{localStorage.setItem(safetyCheckpointKey(),serialized);}catch(_quota){serialized=JSON.stringify([cp]);localStorage.setItem(safetyCheckpointKey(),serialized);}
  if(localStorage.getItem(safetyCheckpointKey())!==serialized)throw Error('ذخیره قابل تأیید نیست');
  return true;
 }catch(e){
  toast('برای حفظ اطلاعات، این کار انجام نشد. ابتدا یک نسخه پشتیبان ذخیره کن و دوباره تلاش کن.','error');
  console.warn('Ghestyar safety checkpoint failed:',e instanceof Error?e.message:String(e));
  return false;
 }
}
function downloadBackupContents(obligations,filename,entries=cashEntries,settings=cashSettings,accounts=cashAccounts,transfers=cashTransfers,categories=cashCategories){
 const verified=validateBackup({version:1,obligations}),ledger=validateCashLedger({cashEntries:entries,cashTransfers:transfers,cashCategories:categories,cashSettings:settings,cashAccounts:accounts,obligations:verified});
 const content={app:'ghestyar',version:1,exportedAt:new Date().toISOString(),obligations:verified,cashEntries:ledger.entries,cashTransfers:ledger.transfers,cashCategories:ledger.categories,cashSettings:ledger.settings,cashAccounts:ledger.accounts};
 const blob=new Blob([JSON.stringify(content,null,2)],{type:'application/json'});
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function downloadEmergencyCheckpoint(index=-1){
 const all=safetyCheckpoints();
 const latest=index>=0?all[index]:all.at(-1);
 if(!latest){toast('هنوز نسخه پشتیبانی وجود ندارد؛ ابتدا از تنظیمات یک نسخه پشتیبان ذخیره کن.');return;}
 try{
  downloadBackupContents(latest.obligations,'ghestyar-backup-'+latest.createdAt.replace(/[:.]/g,'-')+'.ghestyar',latest.cashEntries||[],latest.cashSettings||{balance:0,configured:false,balanceDate:todayISO},latest.cashAccounts||defaultCashAccounts(latest.cashSettings||{balance:0,configured:false,balanceDate:todayISO}),latest.cashTransfers||[],latest.cashCategories||defaultCashCategories());
  toast('نسخه پشتیبان آماده شد؛ فایل را در جای امنی نگهداری کن.');
 }catch(e){toast('دریافت نسخه پشتیبان انجام نشد. دوباره تلاش کن.','error');}
}
function healthSummary(){
 try{
  const verified=validateBackup({version:1,obligations:data}),ledger=validateCashLedger({cashEntries,cashTransfers,cashCategories,cashSettings,cashAccounts,obligations:verified});
  const installments=verified.reduce((s,o)=>s+o.installments.length,0);
  const payments=verified.reduce((s,o)=>s+o.payments.filter(p=>!p.reversedAt).length,0);
  return {ok:true,obligations:verified.length,installments,payments,income:ledger.entries.filter(x=>x.kind==='income').length,expense:ledger.entries.filter(x=>x.kind==='expense').length,transfers:ledger.transfers.length,categories:ledger.categories.length};
 }catch(e){return {ok:false,error:String(e.message||e)};}
}
function checkFinanceHealth(){
 const result=healthSummary();
 if(!result.ok){toast('هشدار: '+result.error,'error');return;}
 toast(`بررسی ساختاری موفق: ${result.obligations} تعهد، ${result.installments} قسط، ${result.payments} پرداخت، ${result.income} درآمد، ${result.expense} هزینه و ${result.transfers} انتقال و ${result.categories} دسته‌بندی معتبر.`);
}
/* 4.2 — Review backups before destructive restore; never apply during uncertain cloud state. */
function restoreReady(){
 if(storageRecoveryNeeded)return 'اطلاعات فعلی مرورگر قابل خواندن نیست. ابتدا از آن نسخه خام نگهداری کن.';
 if(hasUnfinishedEntry())return 'ابتدا فرم باز ثبت یا ویرایش اطلاعات مالی را تکمیل یا ببند.';
 if(cloud.user&&(cloud.phase!=='ready'||cloud.dirty||cloud.writing))return 'حساب هنوز کاملاً همگام نشده است. ابتدا از «حساب من» وضعیت ارسال را بررسی کن.';
 if(cloud.user&&cloudCacheChanged())return 'اطلاعات در برگه دیگری تغییر کرده است؛ قبل از بازیابی حساب را بررسی کن.';
 if(['loading','choose','conflict'].includes(cloud.phase))return 'وضعیت حساب هنوز برای بازیابی آماده نیست.';
 return '';
}
function restoreStats(items,entries=[],settings={balance:0,configured:false,balanceDate:todayISO},accounts=defaultCashAccounts(settings),transfers=[],categories=cashCategories){
 return {obligations:items.length,
  installments:items.reduce((n,o)=>n+o.installments.length,0),
  payments:items.reduce((n,o)=>n+o.payments.filter(p=>!p.reversedAt).length,0),
  income:entries.filter(x=>x.kind==='income').length,expense:entries.filter(x=>x.kind==='expense').length,transfers:transfers.length,categories:categories.length,accounts:accounts.filter(a=>!a.archived).length,balance:accounts.filter(a=>!a.archived&&a.configured).reduce((n,a)=>n+a.balance,0),
  amount:items.reduce((n,o)=>n+o.installments.reduce((m,i)=>m+BigInt(i.amount),0n),0n)};
}
function restorePreviewModal(){
 const c=state.restoreCandidate;if(!c)return '';
 const old=restoreStats(data,cashEntries,cashSettings,cashAccounts,cashTransfers,cashCategories),next=restoreStats(c.items,c.cashEntries,c.cashSettings,c.cashAccounts,c.cashTransfers,c.cashCategories);
 const statHTML=(stats)=>`<div class="restore-stats"><div><strong>${fmt(stats.obligations)}</strong><span>تعهد</span></div><div><strong>${fmt(stats.installments)}</strong><span>قسط</span></div><div><strong>${fmt(stats.payments)}</strong><span>پرداخت ثبت‌شده</span></div></div><p class="restore-money">جمع مبلغ اقساط: <strong>${stats.amount.toLocaleString('fa-IR')} تومان</strong></p><p class="restore-money">درآمد و هزینه: <strong>${fnum(stats.income)} درآمد · ${fnum(stats.expense)} هزینه</strong></p><p class="restore-money">انتقال‌های بین حسابی: <strong>${fnum(stats.transfers)}</strong></p><p class="restore-money">دسته‌بندی‌ها: <strong>${fnum(stats.categories)}</strong></p><p class="restore-money">حساب‌های فعال: <strong>${fnum(stats.accounts)}</strong></p><p class="restore-money">مجموع موجودی ثبت‌شده: <strong>${fmt(stats.balance)} تومان</strong></p>`;
 const blocked=restoreReady();
 return `<div class="modal-backdrop restore-backdrop" data-action="restore-cancel"><section class="modal restore-dialog" role="dialog" aria-modal="true" aria-labelledby="restore-title"><div class="modal-head"><h2 id="restore-title">بررسی فایل پیش از بازیابی</h2><button type="button" class="close-btn" data-action="restore-cancel" aria-label="انصراف">${icon('close')}</button></div>
 <p class="muted small restore-filename">${icon('download')} ${escapeHTML(c.filename)}</p>
 <div class="restore-compare"><div class="restore-compare-box"><span>اطلاعات فعلی</span>${statHTML(old)}</div><div class="restore-compare-box restore-next"><span>فایل انتخاب‌شده</span>${statHTML(next)}</div></div>
 ${blocked?`<div class="soft-alert" role="alert">${icon('shield')} ${escapeHTML(blocked)}</div>`:`<div class="warn" role="alert">${icon('shield')} با تأیید، تعهدات، پرداخت‌ها، درآمدها، هزینه‌ها، انتقال‌ها، دسته‌بندی‌ها و موجودی فعلی <strong>جایگزین</strong> می‌شوند؛ اطلاعات فایل با اطلاعات فعلی ترکیب نمی‌شود. یک نسخه محافظتی از اطلاعات فعلی روی همین دستگاه نگهداری می‌شود.</div>`}
 <div class="field"><label for="restore-phrase">برای تأیید، واژه «بازیابی» را وارد کن</label><input id="restore-phrase" type="text" autocomplete="off" spellcheck="false" dir="rtl" placeholder="بازیابی" ${blocked?'disabled':''}/></div>
 <label class="restore-ack"><input type="checkbox" id="restore-ack" ${blocked?'disabled':''}/> <span>می‌دانم داده‌های فعلی جایگزین می‌شوند و از آن‌ها پشتیبان گرفته‌ام.</span></label>
 <div class="restore-actions"><button class="btn" type="button" data-action="restore-cancel">انصراف</button><button class="btn danger" type="button" data-action="restore-apply" ${blocked?'disabled':''}>جایگزینی نهایی اطلاعات</button></div></section></div>`;
}
async function importBackup(file){
 if(!file)return;
 if(file.size>4*1024*1024){toast('حجم فایل بیشتر از ۴ مگابایت است.','error');return;}
 const blocked=restoreReady();if(blocked){toast(blocked,'error');return;}
 try{
  const content=await file.text();
  const parsed=JSON.parse(content);
  const loaded=validateBackup(parsed),ledger=validateCashLedger(parsed);
  // Recheck: file reading can take time, during which account state can change.
  const blockedAgain=restoreReady();if(blockedAgain){toast(blockedAgain,'error');return;}
  state.restoreCandidate={items:loaded,cashEntries:ledger.entries,cashTransfers:ledger.transfers,cashCategories:ledger.categories,cashSettings:ledger.settings,cashAccounts:ledger.accounts,filename:file.name||'backup.json',accountId:cloud.user?.id||null,
    revision:cloud.revision,cacheFingerprint:cloudCacheFingerprint,beforeJSON:JSON.stringify({data,cashEntries,cashTransfers,cashCategories,cashSettings,cashAccounts})};
  render();document.getElementById('restore-phrase')?.focus();
 }catch(e){toast('فایل انتخاب‌شده قابل بازیابی نیست. لطفاً نسخه پشتیبان قسط‌یار را انتخاب کن.','error');}
}
function applyRestoreCandidate(){
 const c=state.restoreCandidate;if(!c)return false;
 const blocked=restoreReady();if(blocked){toast(blocked,'error');return false;}
 if((cloud.user?.id||null)!==c.accountId||cloud.revision!==c.revision||
    cloudCacheFingerprint!==c.cacheFingerprint||JSON.stringify({data,cashEntries,cashTransfers,cashCategories,cashSettings,cashAccounts})!==c.beforeJSON){
  state.restoreCandidate=null;render();toast('داده‌ها بعد از انتخاب فایل تغییر کرده‌اند. فایل را دوباره انتخاب کن.','error');return false;
 }
 if(document.getElementById('restore-phrase')?.value.trim()!=='بازیابی'||!document.getElementById('restore-ack')?.checked){
  toast('واژه «بازیابی» و تأیید آگاهانه را تکمیل کن.','error');return false;
 }
 if(!safetyCheckpoint('پیش از بازیابی فایل'))return false;
 // The file has been validated and a recoverable local snapshot was persisted.
 if(!commit(c.items,c.cashEntries,c.cashSettings,c.cashAccounts,c.cashTransfers,c.cashCategories))return false;
 state.restoreCandidate=null;state.draft=null;state.payment=null;state.edit=null;
 nav('dashboard');toast('اطلاعات بازیابی شد. وضعیت حساب را بررسی کن.');return true;
}
function reversePayment(obId,paymentId){const o=data.find(x=>x.id===obId),p=o?.payments.find(x=>x.id===paymentId);if(!p||p.reversedAt)return;const reason=window.prompt('دلیل ابطال ثبت پرداخت را وارد کن (مثلاً مبلغ اشتباه):','ثبت اشتباه');if(reason===null)return;if(!reason.trim()||reason.length>200){toast('دلیل ابطال را وارد کن (حداکثر ۲۰۰ نویسه).','error');return;}if(!window.confirm(`پرداخت ${fmt(p.amount)} تومانی باطل شود؟
سوابق حذف نمی‌شوند و مبلغ به مانده قسط برمی‌گردد.`))return;const next=data.map(x=>x.id===obId?{...x,payments:x.payments.map(y=>y.id===paymentId?{...y,reversedAt:todayISO,reverseReason:reason.trim()}:y)}:x);if(!commit(next))return;render();toast('پرداخت باطل شد؛ مانده قسط اصلاح شد.');}

function syncSafetyBanner(){
 if(storageSaveFailed||storageRecoveryNeeded)return `<aside class="sync-safety-banner danger" role="alert"><div><strong>ذخیره اطلاعات روی این دستگاه انجام نشد</strong><span>تغییراتت فقط در حافظهٔ موقت برنامه است و با بستن صفحه از دست می‌رود. همین حالا نسخه پشتیبان بگیر و فضای خالی دستگاه را بررسی کن.</span></div><button class="btn" data-action="export">ذخیره نسخه پشتیبان</button></aside>`;
 if(storageUsageRatio!==null&&storageUsageRatio>=0.8)return `<aside class="sync-safety-banner" role="status"><div><strong>حافظهٔ مرورگر در حال پر شدن است</strong><span>بیش از ۸۰٪ فضای ذخیره‌سازی قسط‌یار استفاده شده است. برای امنیت اطلاعاتت یک نسخه پشتیبان تازه بگیر.</span></div><button class="btn" data-action="export">ذخیره نسخه پشتیبان</button></aside>`;
 if(!cloud.user||!['pending','error','conflict'].includes(cloud.phase))return '';
 const title=cloud.phase==='conflict'?'اطلاعات در دو دستگاه متفاوت است':cloud.phase==='error'?'ذخیره اطلاعات کامل نشد':'در حال ذخیره اطلاعات';
 const desc=cloud.phase==='conflict'?'برای جلوگیری از جایگزینی ناخواسته، ابتدا نسخه پشتیبان بگیر و سپس اطلاعات حسابت را بررسی کن.':cloud.phase==='error'?'اطلاعاتت در همین دستگاه باقی مانده است. اتصال اینترنت را بررسی کن و دوباره تلاش کن.':'تغییراتت در حال ذخیره است؛ تا پایان این کار برنامه را نبند.';
 return `<aside class="sync-safety-banner" role="status"><div><strong>${escapeHTML(title)}</strong><span>${escapeHTML(desc)}</span></div><button class="btn" data-action="account-open">مشاهده حساب</button></aside>`;
}
function render(){let content='';if(state.page==='dashboard')content=dashboard();else if(state.page==='obligations')content=obligations();else if(state.page==='add')content=wizard();else if(state.page==='detail')content=detail();else if(state.page==='calendar')content=calendar();else if(state.page==='reminders')content=reminderPage();else if(state.page==='reports')content=reports();else if(state.page==='settings')content=settingsPage();else if(state.page==='cashflow')content=cashflowPage();$('#app').innerHTML=sidebar()+`<main class="main">${header()}${syncSafetyBanner()}${content}</main>`+bottomNav()+payModal()+bulkPaymentModal()+editModal()+deleteObligationModal()+restorePreviewModal()+accountModal()+pickerOverlay()+providerModal()+cashEntryModal()+cashAccountModalView()+cashTransferModalView()+cashCategoryModalView()+cashCategoryDeleteView();if(cloud.phase==='ready')queueMicrotask(maybeSystemReminder);document.title=`قسط‌یار | ${{dashboard:'خانه',obligations:'تعهدات من',add:'ثبت تعهد',detail:'جزئیات اقساط',calendar:'تقویم شمسی',reminders:'یادآوری اقساط',reports:'گزارش‌های مالی',settings:'تنظیمات',cashflow:'درآمد و هزینه'}[state.page]}`;}
let toastTimer;function toast(msg,type=''){document.querySelector('.toast')?.remove();const x=document.createElement('div');x.className='toast '+type;x.setAttribute('role','status');x.textContent=msg;document.body.appendChild(x);clearTimeout(toastTimer);toastTimer=setTimeout(()=>x.remove(),3900);}
function paymentOpen(ob,inst){const o=data.find(x=>x.id===ob),i=o?.installments.find(x=>x.id===inst);if(!o||!i||left(o,i)<=0)return;state.payment={ob,inst,amount:String(left(o,i)),date:jText(todayISO,true),note:'',accountId:defaultCashAccountId()};render();}
function calendarShift(delta){const {y,m}=state.calendarMonth;const idx=y*12+m-1+delta;state.calendarMonth={y:Math.floor(idx/12),m:(idx%12+12)%12+1};const date=jISO(state.calendarMonth.y,state.calendarMonth.m,1);const match=data.flatMap(o=>o.installments).filter(i=>{const j=jalali(i.due);return j.y===state.calendarMonth.y&&j.m===state.calendarMonth.m;}).sort((a,b)=>a.due.localeCompare(b.due))[0];state.selectedDay=match?.due||date||todayISO;render();}
function wizardNext(){const d=state.draft;if(state.wizardStep===1){if(!draftValid()){toast('عنوان، مبلغ، تعداد اقساط و تاریخ شمسی را بررسی کن.','error');return;}d.rows=draftSchedule();state.wizardStep=2;render();return;}if(state.wizardStep===2){if(!d.rows.length||d.rows.some(x=>!Number.isSafeInteger(x.amount)||x.amount<=0||x.amount>1e12||!x.due)){toast('مبلغ یا تاریخ یکی از اقساط معتبر نیست.','error');return;}state.wizardStep=3;render();}}
function wizardSave(){const d=state.draft;if(!d||state.wizardStep!==3||!draftValid()||!d.rows.length||d.rows.some(x=>!Number.isSafeInteger(x.amount)||x.amount<=0||!x.due)){toast('لطفاً جدول اقساط را بررسی کن.','error');return;}const ob={id:id(),type:d.type,title:d.title.trim(),party:d.party.trim(),...(providerById(d.providerId)?{providerId:d.providerId}:{}),...(d.type==='loan'&&d.mode==='auto'?{loanKind:d.loanKind==='qard'?'qard':'interest'}:{}),mode:d.mode,principal:number(d.amount),rate:d.mode==='auto'?number(d.rate):0,createdAt:todayISO,installments:d.rows.map((x,k)=>({id:id(),number:k+1,due:x.due,amount:x.amount})),payments:[]};if(!commit([...data,ob]))return;state.selectedId=ob.id;state.detailTab='schedule';state.draft=null;state.wizardStep=1;nav('detail');toast('تعهد و جدول اقساط ثبت شد.');}
function exportJSON(){try{downloadBackupContents(data,'ghestyar-backup-'+todayISO+'.ghestyar');toast('دانلود فایل پشتیبان آغاز شد؛ ذخیره‌شدن فایل را در بخش دانلودها بررسی کن.');}catch(e){toast('ساخت نسخه پشتیبان انجام نشد. دوباره تلاش کن.','error');}}
document.addEventListener('click',e=>{const n=e.target.closest('[data-nav]');if(n){if(n.dataset.nav==='detail'&&!state.selectedId)state.selectedId=data[0]?.id;if(n.dataset.nav==='add'&&!state.draft){state.draft=freshDraft();state.wizardStep=1;}nav(n.dataset.nav);return;}const filter=e.target.closest('[data-filter]:not([data-action])');if(filter){state.filter=filter.dataset.filter;render();return;}const el=e.target.closest('[data-action]');if(!el)return;const action=el.dataset.action;
if(action==='cash-account-add'){cashAccountOpen();return;}
if(action==='cash-account-edit'){cashAccountOpen(el.dataset.id);return;}
if(action==='cash-account-close'){if(el.classList.contains('cash-account-backdrop')&&e.target.closest('.cash-account-modal'))return;state.cashAccountModal=null;state.datePicker=null;render();return;}
if(action==='cash-account-save'){cashAccountSave();return;}
if(action==='cash-account-archive'){
 const account=cashAccountById(el.dataset.id);if(!account||account.id==='cash-main')return;
 if(activeCashAccounts().length<=1){toast('حداقل یک حساب فعال باید باقی بماند.','error');return;}
 const linkedEntry=cashEntries.some(x=>(x.accountId||'cash-main')===account.id);
 const linkedPayment=data.some(o=>o.payments.some(p=>!p.reversedAt&&(p.accountId||'cash-main')===account.id));
 const linkedTransfer=cashTransfers.some(t=>!t.reversedAt&&(t.fromAccountId===account.id||t.toAccountId===account.id));
 if(linkedEntry||linkedPayment||linkedTransfer){toast('این حساب به درآمد، هزینه، پرداخت یا انتقال فعال متصل است؛ ابتدا سوابق مرتبط را تعیین تکلیف کن.','error');return;}
 if((cashAccountCurrentBalance(account)||0)!==0){toast('این حساب هنوز موجودی دارد؛ پیش از بایگانی، موجودی آن را به حساب دیگری منتقل کن.','error');return;}
 if(!confirm(`حساب «${account.name}» بایگانی شود؟`))return;
 const next=cashAccounts.map(a=>a.id===account.id?{...a,archived:true}:a);
 if(!commit(data,cashEntries,cashSettings,next))return;render();toast('حساب بایگانی شد.');return;
}
if(action==='close-modal' && el.classList.contains('modal-backdrop') && e.target.closest('.modal'))return;if(action==='view'){state.selectedId=el.dataset.ob;state.detailTab='schedule';state.scheduleFilter='open';nav('detail');}
else if(action==='provider-open'){state.providerQuery='';state.providerOpen=true;render();}
else if(action==='provider-close'){if(!el.classList.contains('provider-backdrop')||!e.target.closest('.provider-dialog')){state.providerOpen=false;render();}}
else if(action==='provider-custom'){state.draft.providerId='custom';state.providerOpen=false;render();document.getElementById('d-party')?.focus();}
else if(action==='provider-choose'){const p=providerById(el.dataset.providerId);if(p){state.draft.providerId=p.id;state.draft.party=p.name;state.providerOpen=false;render();}}
else if(action==='pick-open'){openPersianPicker(el.dataset.target,Number(el.dataset.index??-1));}
else if(action==='pick-close'){if(!el.classList.contains('picker-backdrop')||!e.target.closest('.picker-dialog'))closePersianPicker();}
else if(action==='pick-month'){const p=state.datePicker;if(p){p.month=pickerMonth(p.month.y,p.month.m,Number(el.dataset.step));render();}}
else if(action==='pick-today'){choosePersianDate(todayISO);}
else if(action==='pick-day'){choosePersianDate(el.dataset.date);}
else if(action==='pay')paymentOpen(el.dataset.ob,el.dataset.inst);
else if(action==='pay-first'){const o=data.find(x=>x.id===el.dataset.ob),i=o?.installments.filter(x=>left(o,x)>0).sort((a,b)=>a.due.localeCompare(b.due))[0];if(i)paymentOpen(o.id,i.id);}
else if(action==='close-modal'){state.payment=null;render();}
else if(action==='pay-save'){const o=data.find(x=>x.id===state.payment?.ob),i=o?.installments.find(x=>x.id===state.payment.inst);if(!o||!i)return;const amount=number($('#pay-amount').value);const iso=jParse(state.payment?.date),note=$('#pay-note').value.trim().slice(0,250),accountId=$('#pay-account-id')?.value||defaultCashAccountId();if(!activeCashAccounts().some(a=>a.id===accountId)){toast('حساب پرداخت را انتخاب کن.','error');return;}if(!Number.isSafeInteger(amount)||amount<=0||amount>left(o,i)||!iso||iso>todayISO){toast('مبلغ باید مثبت و کمتر از مانده قسط و تاریخ پرداخت حداکثر امروز باشد.','error');return;}const next=data.map(x=>x.id===o.id?{...x,payments:[...x.payments,{id:id(),installmentId:i.id,amount,date:iso,note,accountId}]}:x);if(!commit(next))return;state.payment=null;render();toast('پرداخت ثبت شد و مانده‌ها به‌روز شدند.');}
else if(action==='overdue'){state.page='obligations';state.filter='overdue';state.query='';render();}
else if(action==='dash-filter'){state.dashFilter=el.dataset.filter;render();}
else if(action==='dash-filter-shortcut'){state.dashFilter=el.dataset.filter;render();document.getElementById('payments-heading')?.scrollIntoView({behavior:'smooth',block:'start'});}
else if(action==='toggle-amounts'){state.hideAmounts=!state.hideAmounts;render();}
else if(action==='reminder-filter'){state.reminderFilter=el.dataset.value;render();}
else if(action==='reminder-snooze'){const old=readReminder('snooze',{});old[el.dataset.inst]=todayLocalDate();if(writeReminder('snooze',old)){render();toast('این قسط تا فردا از فهرست یادآورها پنهان شد.');syncPushSnooze(el.dataset.inst);}}
else if(action==='reminder-permission'){requestReminderPermission();}
else if(action==='push-toggle'){if(pushState.active)disableBackgroundPush();else enableBackgroundPush();}
else if(action==='cashflow-month'){
 const key=Number(el.dataset.monthKey);
 if(!Number.isSafeInteger(key))return;
 const y=Math.floor(key/12),m=((key%12)+12)%12+1;
 state.calendarMonth={y,m};
 const due=data.flatMap(o=>o.installments.filter(i=>{const j=jalali(i.due);return j.y===y&&j.m===m&&left(o,i)>0;})).sort((a,b)=>a.due.localeCompare(b.due));
 state.selectedDay=due[0]?.due||jISO(y,m,1)||todayISO;
 nav('calendar');
}
else if(action==='report-type'){state.reportType=el.dataset.value;render();}
else if(action==='report-span'){state.reportSpan=Number(el.dataset.value)===12?12:6;render();}
else if(action==='report-prev'){state.reportOffset=Math.max(-36,state.reportOffset-6);render();}
else if(action==='report-next'){state.reportOffset=Math.min(36,state.reportOffset+6);render();}
else if(action==='report-now'){state.reportOffset=0;render();}
else if(action==='report-csv'){reportExportCSV();}
else if(action==='toggle-theme'){applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');}
else if(action==='wizard-next')wizardNext();else if(action==='wizard-prev'){state.wizardStep=Math.max(1,state.wizardStep-1);render();}
else if(action==='wizard-save')wizardSave();else if(action==='cal-prev')calendarShift(-1);else if(action==='cal-next')calendarShift(1);else if(action==='cal-today'){state.calendarMonth={y:todayJ.y,m:todayJ.m};state.selectedDay=todayISO;render();}else if(action==='cal-day'){state.selectedDay=el.dataset.date;render();}else if(action==='data-health')checkFinanceHealth();else if(action==='audit-financial'){state.financeAuditOpen=true;render();}else if(action==='emergency-download')downloadEmergencyCheckpoint(Number(el.dataset.index??-1));else if(action==='export')exportJSON();
});
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-action]');if(!btn)return;const action=btn.dataset.action;
 if(action==='schedule-filter'){state.scheduleFilter=btn.dataset.filter;render();return;}
 if(action==='audit-close'){if(btn.classList.contains('audit-backdrop')&&e.target.closest('.modal'))return;state.financeAuditOpen=false;render();return;}
 if(action==='bulk-open'){const o=data.find(x=>x.id===btn.dataset.ob);if(!o||!remainingInstallments(o).length)return;state.settleTarget=o.id;render();document.getElementById('bulk-confirm-text')?.focus();return;}
 if(action==='bulk-close'){if(btn.classList.contains('bulk-backdrop')&&e.target.closest('.modal'))return;state.settleTarget=null;render();return;}
 if(action==='bulk-confirm'){confirmBulkPayment();return;}
 if(action==='import-pick'){document.getElementById('backup-file')?.click();return;}
 if(action==='restore-cancel'){if(btn.classList.contains('restore-backdrop')&&e.target.closest('.restore-dialog'))return;state.restoreCandidate=null;render();return;}
 if(action==='restore-apply'){applyRestoreCandidate();return;}
 if(action==='erase-all'){if(!window.confirm('همه تعهدات و پرداخت‌های فضای فعلی (در حالت حسابی، پس از هماهنگی اطلاعات روی حساب) پاک می‌شوند. قبل از ادامه پشتیبان گرفته‌ای؟'))return;if(!window.confirm('تأیید نهایی: اطلاعات مالی فعلی پاک شوند؟'))return;if(!safetyCheckpoint('پیش از پاک‌کردن همه اطلاعات'))return;if(!commit([] ,[],{balance:0,configured:false,balanceDate:todayISO},defaultCashAccounts({balance:0,configured:false,balanceDate:todayISO}),[],defaultCashCategories()))return;state.draft=null;nav('dashboard');toast('اطلاعات این فضا پاک شدند؛ نسخه قبلی در سوابق اضطراری دستگاه حفظ شد.');return;}
 if(action==='restore-legacy-demo'){
  if(cloud.user){toast('بازیابی این نسخه بایگانی فقط در حالت محلی ممکن است.','error');return;}
  try{const raw=localStorage.getItem(LEGACY_SAMPLE_ARCHIVE);if(!raw)throw Error('نسخه بایگانی موجود نیست.');
   const backed=validateBackup(JSON.parse(raw));
   if(!confirm(`این نسخه فقط شامل ${backed.length} پرونده آزمایشی قدیمی است. اطلاعات فعلی محلی جایگزین شوند؟`))return;
   if(!safetyCheckpoint('پیش از بازیابی نسخه قدیمی'))return;
   localStorage.setItem(LEGACY_RESTORE_KEEP,'yes');
   if(!commit(backed))return;nav('dashboard');toast('داده‌های بایگانی‌شده بازیابی شدند.');
  }catch(e){toast('بازیابی اطلاعات قبلی انجام نشد.','error');}
  return;
 }
   if(action==='delete-open'){if(!data.some(x=>x.id===btn.dataset.ob))return;state.deleteTarget=btn.dataset.ob;render();document.getElementById('delete-title-confirm')?.focus();return;}
  if(action==='delete-close'){if(btn.classList.contains('delete-backdrop')&&e.target.closest('.modal'))return;state.deleteTarget=null;render();return;}
  if(action==='delete-confirm'){confirmDeleteObligation();return;}
  if(action==='restore-deleted'){restoreDeletedObligation(Number(btn.dataset.index),btn.dataset.ob);return;}
  if(action==='reverse-payment'){reversePayment(btn.dataset.ob,btn.dataset.payment);return;}
 if(action==='edit-ob'){state.edit={kind:'ob',ob:btn.dataset.ob};render();document.getElementById('edit-title')?.focus();return;}
 if(action==='edit-inst'){state.edit={kind:'inst',ob:btn.dataset.ob,inst:btn.dataset.inst};render();document.getElementById('edit-amount')?.focus();return;}
 if(action==='close-edit'){if(btn.classList.contains('modal-backdrop')&&e.target.closest('.modal'))return;state.edit=null;render();return;}
 if(action==='edit-save'){
  const edit=state.edit,o=data.find(x=>x.id===edit?.ob);if(!o)return;
  let next;
  if(edit.kind==='ob'){const title=$('#edit-title').value.trim(),party=$('#edit-party').value.trim(),candidate=$('#edit-provider')?.value||'',providerId=providerById(candidate)?.id||'';if(title.length<2||title.length>100||party.length>100){toast('عنوان باید بین ۲ تا ۱۰۰ نویسه باشد.','error');return;}next=data.map(x=>x.id===o.id?{...x,title,party,...(providerId?{providerId}:{}),...(providerId?{}:{providerId:undefined}),changes:[...(x.changes||[]),{id:id(),date:todayISO,summary:'ویرایش عنوان یا طرف حساب',before:{title:x.title,party:x.party},after:{title,party}}]}:x);}
  else {const i=o.installments.find(x=>x.id===edit.inst),amount=number($('#edit-amount').value),due=jParse(state.edit?.due??jText(i.due,true));if(!i||left(o,i)<=0||!Number.isSafeInteger(amount)||amount<paid(o,i)||amount<1||amount>1e12||!due){toast('مبلغ یا تاریخ معتبر نیست یا مبلغ از پرداخت قبلی کمتر است.','error');return;}if(!window.confirm('مبلغ یا تاریخ سررسید قسط ویرایش شود؟ این تغییر بر گزارش‌های آینده تأثیر می‌گذارد.'))return;next=data.map(x=>x.id===o.id?{...x,installments:x.installments.map(y=>y.id===i.id?{...y,amount,due}:y),changes:[...(x.changes||[]),{id:id(),date:todayISO,summary:`اصلاح مبلغ یا سررسید قسط ${fnum(i.number)}`,before:{amount:i.amount,due:i.due},after:{amount,due}}]}:x);}
  if(!commit(next))return;state.edit=null;render();toast('تغییرات با موفقیت ثبت شدند.');
 }
});
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action]');if(!el)return;const action=el.dataset.action;
 if(action==='cash-transfer-open'){cashTransferOpen();return;}
 if(action==='cash-transfer-close'){if(el.classList.contains('cash-transfer-backdrop')&&e.target.closest('.cash-transfer-modal'))return;state.cashTransferModal=null;state.datePicker=null;render();return;}
 if(action==='cash-transfer-save'){cashTransferSave();return;}
 if(action==='cash-transfer-reverse'){reverseCashTransfer(el.dataset.id);return;}
 if(action==='cash-category-kind'){cashCategoryKindChange(el.dataset.kind);return;}
 if(action==='cash-category-add'){state.cashCategoryModal={id:'',kind:state.categoryKind==='income'?'income':'expense',name:''};render();document.getElementById('cash-category-name')?.focus();return;}
 if(action==='cash-category-edit'){const category=cashCategoryById(el.dataset.id);if(!category||category.isDefault)return;state.cashCategoryModal={id:category.id,kind:category.kind,name:category.name};render();document.getElementById('cash-category-name')?.focus();return;}
 if(action==='cash-category-delete'){const category=cashCategoryById(el.dataset.id);if(!category||category.isDefault)return;state.cashCategoryDeleteModal={id:category.id};render();return;}
 if(action==='cash-category-save'){cashCategorySave();return;}
 if(action==='cash-category-modal-close'){if(el.classList.contains('cash-category-backdrop')&&e.target.closest('.cash-category-modal'))return;state.cashCategoryModal=null;render();return;}
 if(action==='cash-category-delete-confirm'){cashCategoryDeleteConfirm();return;}
 if(action==='cash-category-delete-close'){if(el.classList.contains('cash-category-backdrop')&&e.target.closest('.cash-category-modal'))return;state.cashCategoryDeleteModal=null;render();return;}
 if(action==='cash-category-report-kind'){state.categoryReportKind=el.dataset.kind==='income'?'income':'expense';render();return;}
 if(action==='cash-entry-open'){cashEntryOpen(el.dataset.kind||'expense');return;}
 if(action==='cash-entry-edit'){cashEntryOpen('expense',el.dataset.id);return;}
 if(action==='cash-entry-close'){if(el.classList.contains('cash-entry-backdrop')&&e.target.closest('.cash-entry-modal'))return;state.cashEntryModal=null;state.datePicker=null;render();return;}
 if(action==='cash-entry-kind'){saveOpenFields();if(state.cashEntryModal){state.cashEntryModal.kind=el.dataset.kind==='income'?'income':'expense';state.cashEntryModal.categoryId=cashCategories.find(c=>c.kind===state.cashEntryModal.kind)?.id||'';render();}return;}
 if(action==='cash-entry-save'){cashEntrySave();return;}
 if(action==='cash-entry-delete'){const item=cashEntries.find(x=>x.id===el.dataset.id);if(!item)return;if(!confirm(`«${item.title}» از دفتر درآمد و هزینه حذف شود؟`))return;if(!commit(data,cashEntries.filter(x=>x.id!==item.id),cashSettings))return;render();toast('مورد از دفتر مالی حذف شد.');return;}
 
});
document.addEventListener('change',e=>{if(e.target.id==='cash-category-report-month'){const value=Number(e.target.value);if(Number.isSafeInteger(value)){state.cashCategoryReportMonth=value;render();}return;}if(e.target.id==='edit-provider'){const p=providerById(e.target.value);if(p){document.getElementById('edit-party').value=p.name;}return;}if(e.target.id==='cash-transfer-from'||e.target.id==='cash-transfer-to'){saveOpenFields();if(e.target.id==='cash-transfer-from'&&state.cashTransferModal?.toAccountId===state.cashTransferModal.fromAccountId){const alternative=cashTransferEligibleAccounts().find(a=>a.id!==state.cashTransferModal.fromAccountId);if(alternative)state.cashTransferModal.toAccountId=alternative.id;}render();return;}if(e.target.id==='backup-file'){const file=e.target.files?.[0];e.target.value='';importBackup(file);}});

document.addEventListener('click',e=>{const type=e.target.closest('[data-draft-type]');if(type){state.draft.type=type.dataset.draftType;if(state.draft.type!=='loan')state.draft.mode='manual';state.draft.providerId='';state.draft.rows=[];render();}const mode=e.target.closest('[data-draft-mode]');if(mode){state.draft.mode=mode.dataset.draftMode;state.draft.rows=[];render();}const loan=e.target.closest('[data-loan-kind]');if(loan){state.draft.loanKind=loan.dataset.loanKind;state.draft.rate=loan.dataset.loanKind==='qard'?'4':'18';state.draft.rows=[];render();}const tab=e.target.closest('[data-tab]');if(tab){state.detailTab=tab.dataset.tab;render();}});
document.addEventListener('change',e=>{if(e.target.dataset.draft){const field=e.target.dataset.draft;state.draft[field]=e.target.value;if(field==='providerId'){const p=providerById(e.target.value);if(p)state.draft.party=p.name;}else if(field==='party'&&providerById(state.draft.providerId)?.name!==e.target.value){state.draft.providerId='custom';}state.draft.rows=[];if(field==='providerId')render();else{const next=document.querySelector('[data-action="wizard-next"]');if(next)next.disabled=!draftValid();}}if(e.target.dataset.row!==undefined){const idx=+e.target.dataset.row,prop=e.target.dataset.prop;if(prop==='amount'){const value=number(e.target.value);state.draft.rows[idx].amount=value;}else if(prop==='due'){state.draft.rows[idx].due=jParse(e.target.value);}if(state.draft.rows[idx].due===null)toast('تاریخ شمسی این ردیف معتبر نیست.','error');}});
document.addEventListener('change',e=>{const setting=e.target.dataset.reminderSetting;if(!setting)return;const before=reminderSettings();const next={...before};if(setting==='lead')next.lead=[0,1,3,7].includes(Number(e.target.value))?Number(e.target.value):3;else next[setting]=Boolean(e.target.checked);if(!next.enabled)next.system=false;if(writeReminder('settings',next)){render();toast('تنظیمات یادآوری ذخیره شد.');syncBackgroundPushPrefs();}});
let reminderUiDay=todayISO;
function refreshCurrentDay(){
 const now=currentLocalISO();if(now===todayISO)return false;
 todayISO=now;todayJ=jalali(now);reminderUiDay=now;
 // Preserve a deliberately selected calendar day; the «today» action always uses the new date.
 render();return true;
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)return;
 refreshCurrentDay();maybeSystemReminder();
 if(cloud.user&&!cloud.dirty&&!hasUnfinishedEntry())cloudCheckUpdates();
});
setInterval(()=>{if(document.hidden)return;refreshCurrentDay();maybeSystemReminder();},60000);
navigator.serviceWorker?.addEventListener('message',e=>{if(e.data?.type==='ghestyar-reminder-open')nav('reminders');});
document.addEventListener('input',e=>{if(e.target.matches('[data-money-input]'))formatMoneyOnInput(e.target);if(e.target.id==='provider-search'){state.providerQuery=e.target.value;const target=document.getElementById('provider-list');if(target)target.innerHTML=providerListHTML();}if(e.target.dataset.draft&&state.draft){state.draft[e.target.dataset.draft]=e.target.value;state.draft.rows=[];const next=document.querySelector('[data-action="wizard-next"]');if(next)next.disabled=!draftValid();}if(e.target.id==='ob-search'){const pos=e.target.selectionStart;state.query=e.target.value;const holder=$('.ob-grid')||$('.empty');const matches=data.filter(o=>{const st=obligationStatus(o);return (state.filter==='all'||(state.filter==='active'?st!=='paid':st===state.filter))&&(`${o.title} ${o.party}`.toLowerCase().includes(state.query.toLowerCase()));});if(holder)holder.outerHTML=matches.length?`<div class="ob-grid">${matches.map(obCard).join('')}</div>`:`<div class="panel empty">نتیجه‌ای پیدا نشد.</div>`;}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&state.cashCategoryModal){state.cashCategoryModal=null;render();return;}if(e.key==='Escape'&&state.cashCategoryDeleteModal){state.cashCategoryDeleteModal=null;render();return;}if(e.key==='Escape'&&state.cashTransferModal){state.cashTransferModal=null;state.datePicker=null;render();return;}if(e.key==='Escape'&&state.cashEntryModal){state.cashEntryModal=null;state.datePicker=null;render();return;}if(e.key==='Escape'&&state.providerOpen){state.providerOpen=false;render();return;}if(e.key==='Escape'&&state.datePicker){closePersianPicker();return;}if(e.key==='Escape'&&state.restoreCandidate){state.restoreCandidate=null;render();return;}if(e.key==='Escape'&&state.deleteTarget){state.deleteTarget=null;render();return;}if(e.key==='Escape'&&state.settleTarget){state.settleTarget=null;render();return;}if(e.key==='Escape'&&state.financeAuditOpen){state.financeAuditOpen=false;render();return;}if(e.key==='Escape'&&(state.payment||state.edit)){state.payment=null;state.edit=null;render();}if(e.key==='Enter'&&e.target.matches('[data-action="view"]')){state.selectedId=e.target.dataset.ob;state.detailTab='schedule';state.scheduleFilter='open';nav('detail');}});
window.addEventListener('hashchange',()=>{if(location.hash==='#reminders')nav('reminders');});
/* 4.9.1 — ask the browser to keep this app's local data persistent (best effort) and track storage pressure for the safety banner. */
async function initStoragePersistence(){try{if(!navigator.storage)return;if(navigator.storage.persisted)storagePersisted=await navigator.storage.persisted();if(storagePersisted===false&&navigator.storage.persist)storagePersisted=await navigator.storage.persist();if(navigator.storage.estimate){const est=await navigator.storage.estimate();if(est&&est.quota)storageUsageRatio=(est.usage||0)/est.quota;}}catch(_e){}}
initStoragePersistence();
render();if(storageRecoveryNeeded)toast('اطلاعات قبلی قابل بازیابی نیستند. برای جلوگیری از ازدست‌رفتن اطلاعات، فعلاً تغییری ایجاد نشده است. اگر نسخه پشتیبان داری، از بخش تنظیمات آن را بازیابی کن.','error');
