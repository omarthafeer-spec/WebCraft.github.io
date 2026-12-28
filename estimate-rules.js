// Pure pricing rules: detailed requirements never silently imply a fixed quote.
window.WebCraftEstimate = function(a, d, selected, plans, extras) {
  const warnings=[], review=[], included=[];
  const get=key=>d[key]||'';
  const count=Number(get('Exact page count (optional)'));
  const validCount=Number.isInteger(count)&&count>0&&count<=100;
  const pages=validCount?count:({one:1,small:3,medium:5,large:6})[a.size];
  let plan=a.type==='store'?'store':pages>3||['whatsapp','catalogue'].includes(a.type)?'premium':pages>1?'professional':'basic';
  if(pages>5)review.push('Pages beyond five require a separate quote.');
  if(validCount&&a.size!==(count===1?'one':count<=3?'small':count<=5?'medium':'large'))warnings.push('The exact page count overrides the page range when choosing the base package.');
  const ids=new Set([...(a.functions||[]),...selected]);
  ids.delete('ecommerce');
  if(ids.delete('payment_gateway')||['I already have an approved account','I need help choosing a provider'].includes(get('Payment provider status')))review.push('Payment integration and provider fees require a separate quote.');
  if((ids.delete('booking') || get('Booking workflow')) && get('Booking workflow')!=='WhatsApp reservation enquiry')review.push('Reservations and calendar automation require a separate quote.');
  if(a.language==='bilingual')ids.add('bilingual');
  if(a.content==='writing')ids.add('content_writing');
  if(a.seo==='advanced')ids.add('advanced_seo');
  if(a.delivery==='priority')ids.add('priority_delivery');
  const editing=get('Content editing needs');
  if(editing==='Edit text and photos')ids.add('cms');
  if(editing==='Manage products or menu')review.push('Inventory, custom product management and staff roles require separate scoping.');
  let upgraded=false;
  if(plan==='basic'&&(ids.has('bilingual')||ids.has('cms'))){plan='professional';upgraded=true}
  if(plan==='professional'||plan==='premium')for(const k of ['bilingual','cms']){ids.delete(k);included.push(k)}
  
  if(plan!=='premium'&&plan!=='store'&&get('Approximate product count')&&get('Approximate product count')!=='No products')review.push('Product listings require Catalog or a separate quote.');
  if(editing==='Multiple staff accounts')review.push('Staff roles and permissions need a separate quote.');
  const fulfil=get('Order fulfilment');
  if(a.type==='store'&&['Display only; no orders','Enquiries through WhatsApp'].includes(fulfil))warnings.push('Full store selected, but fulfilment is display or WhatsApp only. Choose catalogue or WhatsApp requests if you do not need a cart. The store setup is still counted until you change that choice.');
  if(a.type!=='store'&&['Pickup','Local delivery','Shipping to multiple countries'].includes(fulfil))review.push('Confirm whether you need a cart and order management or only manual WhatsApp requests.');
  if(a.functions?.includes('payment_gateway')&&get('Payment provider status')==='No online payment needed')warnings.push('Online payment setup conflicts with no online payment needed. Remove the payment option or change the provider answer; setup is outside this subtotal.');
  if(get('External integrations').trim())review.push('External integrations need a technical review and are not priced in this subtotal.');
  if(get('External integrations').trim()&&get('Payment provider status')==='No online payment needed')warnings.push('An external integration was requested while online payment is not needed. Confirm whether the integration involves payments.');
  if(get('Translation readiness')==='I need translation help')review.push('Content translation is not included in language setup; translation needs a separate quote.');
  if(a.language==='single'&&get('Translation readiness')==='I will provide both languages')warnings.push('One language was selected but two-language content was requested. Confirm the required languages.');
  if(a.language==='bilingual'&&get('Translation readiness')==='Only one language needed')warnings.push('Two languages were selected but only one is needed in the details. Confirm the required languages.');
  if(['11–25 products','26–100 products','More than 100 products'].includes(get('Approximate product count')))review.push('Catalogue size, product entry and variants require a separate review.');
  if(fulfil==='Shipping to multiple countries')review.push('International shipping, taxes and delivery rules are not included in this subtotal.');
  if(['I need image sourcing','I need a photo shoot'].includes(get('Photos')))review.push('Image sourcing or photography needs a separate quote.');
  if(get('Existing site / migration')==='Migrate content and URLs')review.push('Content and URL migration needs a separate quote.');
  if(get('Logo and brand assets')==='Need a new visual direction'&&!ids.has('brand_system'))review.push('The requested brand work is not included; confirm its deliverables and price.');
  if(get('Other requirements').trim())review.push('Additional notes require scope confirmation and may change the price.');
  const total=plans[plan].price+[...ids].reduce((sum,id)=>sum+(extras[id]?.price||0),0);
  const cap={'Under 300':299,'300–600':600,'600–1,000':1000}[get('Budget range (JOD)')];
  if(cap && total>cap)warnings.push('The priced subtotal exceeds your selected budget. Reduce the scope or discuss a phased launch; the budget does not automatically change our prices.');
  return {plan,upgraded,ids:[...ids],included,total,warnings:[...new Set(warnings)],review:[...new Set(review)]};
};
