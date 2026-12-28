(()=>{
const D=document,H=D.documentElement,Q=s=>D.querySelector(s),all=s=>[...D.querySelectorAll(s)],ar=()=>H.lang==='ar',say=(en,a)=>ar()?a:en,params=new URLSearchParams(location.search),media=matchMedia('(prefers-color-scheme:dark)'),file=location.protocol==='file:';
function read(k){try{return localStorage.getItem(k)}catch{}}
function save(k,v){try{localStorage.setItem(k,v)}catch{}}
const key='wc21-theme';let mode=(file&&params.get('tone'))||read(key);
function set(v){H.dataset.theme=v==='dark'||v==='light'?v:media.matches?'dark':'light';H.style.colorScheme=H.dataset.theme;Q('#wc-tone')?.setAttribute('aria-pressed',String(H.dataset.theme==='dark'))}
set(mode);media.onchange=()=>{if(!mode)set()};window.addEventListener('storage',e=>{if(e.key===key){set(mode=e.newValue);window.syncShop?.(mode)}})
const paths={theme:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',home:'M3 11 12 3l9 8v10h-7v-7h-4v7H3Z',work:'M3 7h18v13H3zM8 7V4h8v3M3 12h18M12 11v3',service:'M3 3h7v7H3zM14 14h7v7h-7zM17 3v7m-3-3.5h7M3 17h7',contact:'M3 4h18v13H9l-6 4zM7 9h10M7 13h6',story:'M4 4h16v17H4zM8 9h8M8 13h5',menu:'M4 3v7h6V3M7 3v18M19 21V3q-5 4-4 10h4',bag:'M4 7h16l1 14H3zM8 10V6a4 4 0 0 1 8 0v4',gallery:'M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M15 8h1',price:'M3 3h10l9 9-10 10-9-9zM8 8h1'};
const icon=k=>'<svg class="wc-icon" aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"><path d="'+paths[k]+'"/></svg>';
D.addEventListener('DOMContentLoaded',()=>{
const dock=D.createElement('aside');dock.id='wc-dock';dock.innerHTML='<button id="wc-tone" type="button">'+icon('theme')+'</button>';D.body.append(dock);
const toggle=Q('#wc-tone'),native=Q('[data-theme-toggle]');if(native)toggle.hidden=true;
function flip(){mode=H.dataset.theme==='dark'?'light':'dark';save(key,mode);set(mode);window.syncShop?.(mode);if(file){let u=new URL(location.href);u.searchParams.set('tone',mode);try{history.replaceState(history.state,'',u)}catch{}}}
const language=Q('body.studio .nav .language-toggle,body.case .case-nav .language-toggle');
if(language){const group=D.createElement('div');group.className='preferences07';language.before(group);group.append(language,dock);dock.setAttribute('role','presentation')}
toggle.onclick=flip;if(native)native.addEventListener('click',flip);set(mode);
function nav(){
for(let n of all('.proposal')){let label=say('Proposed launch · First five qualifying clients only','عرض مقترح لأول خمسة عملاء تنطبق عليهم الشروط فقط');if(n.textContent!==label)n.textContent=label}

let label=say('Dark mode','الوضع الداكن');if(toggle.title!==label){toggle.title=label;toggle.setAttribute('aria-label',label)}
for(let a of all('nav a,header a,.case-back,.sample-bar a:first-child,.concept-bar a,.foot a,.nav-links a,.mobile-menu a')){
 if(a.querySelector('svg,img')||a.matches('.logo,.brand,[lang],.language-toggle'))continue;
 let h=a.getAttribute('href')||'',k=/service/.test(h)?'service':/work/.test(h)?'work':/packages|price/.test(h)?'price':/contact|visit|wa.me/.test(h)?'contact':/menu/.test(h)?'menu':/gallery/.test(h)?'gallery':/catalog|shop|collection/.test(h)?'bag':/story|about|process|studio|experiences/.test(h)?'story':'home';a.insertAdjacentHTML('afterbegin',icon(k))
}}
nav();let pending=false;new MutationObserver(()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;nav()})}}).observe(D.body,{subtree:true,childList:true});
const page=location.pathname.split('/').pop(),project=page==='concept.html'?(params.get('project')||'sahab'):page==='qahwa-time-demo.html'?'single':location.pathname.match(/\/(qahwa|the-couch|salt-sage)\//)?.[1],storage='wc21-'+project;
let cart=[];try{cart=JSON.parse(read(storage)||'[]');if(!Array.isArray(cart))cart=[]}catch{}
D.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.getAttribute('href').startsWith('#'))return;let u=new URL(a.href);if(u.origin!==location.origin||u.protocol!==location.protocol)return;if(file){u.searchParams.set('tone',H.dataset.theme);if(project&&/menu|index|gallery|about|experiences|contact|concept|qahwa-time/.test(u.pathname.split('/').pop())&&!(u.hash==='#work'))u.searchParams.set('tray',cart.map(i=>[i.id,i.opt,i.qty].join('.')).join('-'))}a.href=u.href},true);
if(!project)return;
const catalog={"qahwa":[["Espresso","",2],["Americano","",2.25],["Cappuccino","",3],["Flat White","",3.25],["Spanish Latte","",3.5],["Iced Latte","",3.25],["Cold Brew","",3.5],["Matcha Latte","",3.75],["Fresh Lemonade","",2.75],["Avocado Toast","",4.5],["Eggs & Toast","",4.75],["Granola Bowl","",4.25],["Classic Croissant","",1.75],["Chocolate Cake","",3.25],["Cinnamon Roll","",2.75]],"salt-sage":[["Charred Halloumi","",5.5],["Roasted Beetroot","",4.75],["Fire-Roasted Mushrooms","",5.25],["Citrus Prawns","",7.5],["Burrata","",6.5],["Charred Chicken","",9.5],["Truffle Rigatoni","",8.5],["Seared Sea Bass","",12.5],["Slow-Roasted Beef","",13.5],["Green Herb Salad","",5.25],["Roasted Pumpkin","",5.75],["Sage Crème Brûlée","",4.25],["Dark Chocolate Tart","",4.5],["House Lemon Spritz","",3.25],["Cold Brew Tonic","",3.75]],"the-couch":[["Espresso","",2],["Cappuccino","",3],["Iced Latte","",3.25],["Fresh Lemonade","",2.75],["Vanilla Frappe","",3.5],["Matcha Latte","",3.75],["Club Sandwich","",5.5],["Waffle Plate","",4],["Cheesecake","",3.25],["Friends Platter","",9.5],["Dessert Board","",7]],"single":[["Espresso","",2],["Americano","",2.25],["Cappuccino","",3],["Spanish Latte","",3.5],["Iced Latte","",3.25],["Cold Brew","",3.5],["Matcha Latte","",3.75],["Fresh Lemonade","",2.75],["Avocado Toast","",4.5],["Eggs & Toast","",4.75],["Classic Croissant","",1.75],["Chocolate Cake","",3.25]]};
let items=window.menu21||catalog[project]||[];
const localName=n=>ar()?window.placesArabic?.[n]||window.WebCraftI18n?.translate(n)||n:n;
if(items.length){if(file&&params.has('tray'))cart=params.get('tray').split('-').map(x=>x.split('.').map(Number)).filter(([id,opt,q])=>items[id]&&[0,1].includes(opt)&&q>0&&q<=99).map(([id,opt,qty])=>({id,opt,qty,name:items[id][0],price:Math.round(items[id][2]*100)}))}
const bag=D.createElement('button'),dialog=D.createElement('dialog');dialog.id='wc-tray';dock.append(bag);D.body.append(dialog);
const tag=(s,txt,fn)=>{let el=D.createElement(s);el.textContent=txt;if(fn)el.onclick=fn;return el},btn=(txt,fn)=>tag('button',txt,fn),tr=localName,price=n=>(n/100).toFixed(2)+' '+say('JOD','د.أ'),opt=i=>i?say('Takeaway','سفري'):say('Dine in','محلي');
function count(){if(file){let u=new URL(location.href);u.searchParams.delete('tray');try{history.replaceState(history.state,'',u)}catch{}}save(storage,JSON.stringify(cart));bag.innerHTML=icon('bag')+say('Demo','تجربة')+' · '+cart.reduce((s,x)=>s+x.qty,0)}
function show(step=0,id){
dialog.replaceChildren(btn(say('Close ×','إغلاق ×'),()=>dialog.close()),tag('h2',[say('Your tray','سلّتك'),say('Review sample','راجع التجربة'),say('Demo complete','اكتملت التجربة'),items[id]?.[0]].map(x=>x?tr(x):"")[step]),tag('p',say('Simulation only. No order or payment.','محاكاة فقط. لا طلب حقيقي ولا دفع.')));
if(step===3){let select=tag('select','');select.setAttribute('aria-label',say('Serving','التقديم'));select.append(new Option(opt(0),'0'),new Option(opt(1),'1'));dialog.append(select,btn(say('Add to tray · ','أضف للسلة · ')+price(Math.round(items[id][2]*100)),()=>{let o=+select.value,x=cart.find(v=>v.id===id&&v.opt===o);if(x)x.qty=Math.min(99,x.qty+1);else cart.push({id,opt:o,qty:1,name:items[id][0],price:Math.round(items[id][2]*100)});count();show()}))}
else if(step<2){
for(let x of cart){let row=tag('div','');row.append(tag('p',tr(items[x.id]?.[0]||x.name)+' · '+opt(x.opt)+' × '+x.qty+' · '+price(x.qty*x.price)));if(!step)for(let delta of [-1,1]){let b=btn(delta===1?'+':'−',()=>{x.qty=Math.min(99,x.qty+delta);cart=cart.filter(v=>v.qty);count();show()});b.setAttribute('aria-label',(delta>0?say('Increase ','زيادة '):say('Decrease ','تقليل '))+x.name);row.append(b)}dialog.append(row)}
if(cart.length){dialog.append(tag('h3',say('Total ','المجموع ')+price(cart.reduce((s,x)=>s+x.price*x.qty,0))),btn(step?say('Confirm simulation','تأكيد المحاكاة'):say('Demo checkout','إتمام تجريبي'),()=>{if(step){cart=[];count()}show(step+1)}));if(step)dialog.append(btn(say('Edit','تعديل'),()=>show()))}
else {let link=tag('a',say('Explore the menu','تصفّح القائمة'));link.href=page==='concept.html'?'?project='+project+'&page=menu&lang='+H.lang:page==='qahwa-time-demo.html'?'#menu':'menu.html?lang='+H.lang;link.onclick=()=>dialog.close();dialog.append(link)}
}
if(!dialog.open)dialog.showModal();dialog.querySelector('button').focus()}
bag.onclick=()=>show();count();
all('.menu-item,.menu-category .item').forEach((node,i)=>{i=items.findIndex(row=>localName(row[0])===node.querySelector('h4')?.textContent.trim()||row[0]===node.querySelector('h4')?.textContent.trim());if(Number.isFinite(items[i]?.[2])){let b=btn('+',()=>show(3,i));b.className='wc-add';b.title=say('Add ','أضف ')+items[i][0];node.append(b)}})
D.addEventListener('click',e=>{let card=e.target.closest('.product[data-product]');if(card){let id=+card.dataset.product;let b=btn(say('Add to demo tray','أضف للسلة التجريبية'),()=>{Q('dialog[open]')?.close();show(3,id)});b.className='wc-add';Q('#detail-content .detail-copy')?.append(b)}})
let lastLang=H.lang;new MutationObserver(()=>{if(lastLang!==H.lang){lastLang=H.lang;count()}}).observe(H,{attributes:true,attributeFilter:['lang']})
})
})();

