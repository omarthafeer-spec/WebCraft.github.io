(()=>{
const params=new URL(location.href),ar=params.searchParams.get('lang')==='ar';
const lang=ar?'ar':'en',root=document.body.classList.contains('single')?'':'../';
const nav=document.querySelector('header nav'),menu=document.querySelector('#menuBtn'),panel=nav.querySelector('ul');
const i18n=window.placesArabic;
document.documentElement.lang=lang;
document.documentElement.dir=ar?'rtl':'ltr';
if(ar){
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
  const n=walker.currentNode;
  if(n.parentElement.closest('style,script'))continue;
  const t=n.data.trim().replace(/\s+/g,' ');
  if(i18n[t])n.data=n.data.replace(n.data.trim(),i18n[t]);
  else if(t.endsWith(' JD'))n.data=t.replace(' JD',' د.أ');
  else if(t==='A few moments from the café.')n.data='لحظات من المقهى.';
 }
 document.title=document.title.split('|')[0]+' | '+(panel.querySelector('.active')?.textContent||'الرئيسية');
}
for(const a of document.querySelectorAll('a[href]')){
 const url=new URL(a.href);
 if(url.origin===location.origin&&!a.getAttribute('href').startsWith('#')){url.searchParams.set('lang',lang);a.href=url.href}
 if(url.hostname==='wa.me'){a.textContent=ar?'راسل WebCraft':'Message WebCraft';a.setAttribute('aria-label',a.textContent);if(a.classList.contains('wa'))a.textContent='↗'}
}
params.searchParams.set('lang',ar?'en':'ar');
const strip=document.createElement('aside');
strip.className='sample-bar';
strip.innerHTML='<a href="'+root+'work.html?lang='+lang+'#work">↗ WebCraft</a><span>'+(ar?'نموذج تجريبي · لا يستقبل حجوزات':'Design concept · No live reservations')+'</span><a lang="'+(ar?'en':'ar')+'">'+(ar?'English':'العربية')+'</a>';
strip.lastElementChild.href=params.href;
document.body.prepend(strip);
menu.setAttribute('aria-label',ar?'قائمة التنقل':'Navigation menu');
menu.setAttribute('aria-controls',panel.id);
function update(){menu.setAttribute('aria-expanded',String(panel.classList.contains('open')))}
update();new MutationObserver(update).observe(panel,{attributes:true,attributeFilter:['class']});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('open')){panel.classList.remove('open');menu.focus()}});
document.querySelectorAll('img').forEach(img=>{img.loading=img.closest('.hero')?'eager':'lazy';if(ar)img.alt=i18n[img.alt]||img.closest('figure')?.innerText||''});
})();


(()=>{
 const ar=document.documentElement.lang==='ar',grid=document.querySelector('.menu-grid');
 if(grid){
 const box=document.createElement('div');box.className='dish-filter';
 box.innerHTML='<input type="search"><output aria-live="polite"></output>';grid.before(box);
 const input=box.firstChild,items=[...grid.querySelectorAll('.menu-item,.item')];if(!items.length){box.remove()}else{
 input.placeholder=ar?'ابحث في القائمة':'Search this menu'; input.setAttribute('aria-label',input.placeholder);
 input.oninput=()=>{let count=0;for(const el of items){el.hidden=!el.textContent.toLowerCase().includes(input.value.toLowerCase().trim());if(!el.hidden)count++}
 for(const group of grid.querySelectorAll('.category,.menu-category'))group.hidden=!group.querySelector('.menu-item:not([hidden]),.item:not([hidden])');
 box.lastChild.textContent=count+(ar?' صنف':' items')};input.oninput();
 }}
 const photos=[...document.querySelectorAll('.gallery figure')];if(!photos.length)return;
 const modal=document.createElement('dialog');modal.className='legacy-photo';modal.innerHTML='<button type="button">×</button><img alt=""><p></p>';
 modal.querySelector("img").src=photos[0].querySelector("img").src;document.body.append(modal);modal.firstChild.setAttribute('aria-label',ar?'إغلاق':'Close');modal.firstChild.onclick=()=>modal.close();
 for(const figure of photos){
 const img=figure.querySelector('img'),title=figure.innerText.trim();if(!img)continue;
 const open=document.createElement('button');open.type='button';open.className='zoom';open.setAttribute('aria-label',(ar?'تكبير ':'Enlarge ')+title);open.textContent='↗';figure.append(open);
 open.onclick=()=>{modal.querySelector('img').src=img.src;modal.querySelector('p').textContent=title;modal.showModal()}
 }
})();;(()=>{
const ar=document.documentElement.lang==='ar',say=(e,a)=>ar?a:e;
document.querySelectorAll('.event-body').forEach((el,i)=>{
 const open=document.createElement('button');open.className='wc-add';open.textContent=say('Preview a visit','جرّب تخطيط زيارة');el.append(open);
 open.onclick=()=>{
 let dlg=document.createElement('dialog');dlg.id='wc-tray';document.body.append(dlg);dlg.onclose=()=>{dlg.remove();open.focus()};
 const name=el.querySelector('h3').innerText;
 dlg.innerHTML='<button>×</button><h2></h2><p>'+say('Preview only. No reservation or message.','تجربة فقط. لا حجز ولا إرسال.')+'</p><label>'+say('Guests ','عدد الضيوف ')+'<select><option>2</option><option>4</option><option>6</option></select></label><button>'+say('Review','مراجعة')+'</button>';
 dlg.querySelector('h2').textContent=name;dlg.firstChild.title=say('Close','إغلاق');dlg.firstChild.onclick=()=>dlg.close();
 dlg.lastChild.onclick=()=>{const n=dlg.querySelector('select').value;dlg.querySelector('label').textContent=say('Guests ','عدد الضيوف ')+n;let b=dlg.lastChild;b.textContent=say('Confirm preview','تأكيد التجربة');b.onclick=()=>{dlg.querySelector('p').textContent=say('Preview complete. Nothing was booked or sent.','اكتملت التجربة. لم يتم الحجز أو الإرسال.');b.remove();dlg.firstChild.focus()}};
 dlg.showModal()
 }
})
})();
