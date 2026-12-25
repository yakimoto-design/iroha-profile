(() => {
'use strict';
const data=window.IROHA_CATALOG||{services:[],contents:[],categories:[],site:{}};
const services=data.services.filter(s=>s.status==='published');
const contents=data.contents.filter(c=>c.status==='published');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safePath=v=> typeof v==='string' && /^(?:assets\/[a-zA-Z0-9_./-]+|(?:video|bpo|sales|zoom-phone|cost)\/(?:#[a-zA-Z0-9_-]+)?|[a-zA-Z0-9_-]+\.html(?:[?#][a-zA-Z0-9_=&%#-]+)?)$/.test(v)&&!v.includes('..')?v:'';
const safeUrl=v=>{try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return safePath(v)}};
const serviceUrl=s=>safeUrl(s.href)||`service.html?service=${encodeURIComponent(s.id)}`;
const contentUrl=c=>safeUrl(c.href)||`content.html?item=${encodeURIComponent(c.id)}`;
const contact=safeUrl(data.site.contactUrl)||'contact.html';
const serviceContact=s=>`${contact}${contact.includes('?')?'&':'?'}service=${encodeURIComponent(s.id)}`;
const cover=s=>{const src=safePath(s.image);if(src&&Number.isInteger(s.imageTile)&&s.imageTile>=0&&s.imageTile<9)return `<div class="cover service-photo tile-${s.imageTile}" role="img" aria-label="${esc(s.imageAlt)}"></div>`;return `<div class="cover photo">${src?`<img src="${esc(src)}" alt="${esc(s.imageAlt)}" loading="lazy">`:''}</div>`;};
const card=s=>`<a class="product-card" href="${esc(serviceUrl(s))}">${cover(s)}<div class="card-copy"><span class="category">${esc(s.categoryLabel)}</span><h3>${esc(s.name)}</h3><p>${esc(s.summary)}</p><span class="card-action">${s.id==='service-video'?'制作例・料金を見る':'サービス内容を見る'}</span></div></a>`;
const resource=c=>`<a class="resource-card" href="${esc(contentUrl(c))}"><span class="category">${esc(c.typeLabel)}</span><h3>${esc(c.title)}</h3><p>${esc(c.summary)}</p><span class="resource-tags">${c.serviceIds.map(id=>services.find(s=>s.id===id)).filter(Boolean).map(s=>`<span>${esc(s.name)}</span>`).join('')}</span><span class="text-link">詳しく見る</span></a>`;
const grid=document.getElementById('service-grid');
if(grid){
const priority = new Map([['sales-support',0],['ai-training',1],['line-account',2],['zoom-phone',3],['ads-management',4],['bpo',5],['web-lp',6],['service-video',7]]);
const menuServices = grid.dataset.supplemental ? services.filter(s=>s.id!=='sales-support') : services;
const orderedServices = [...menuServices].sort((a, b) =>
  (priority.get(a.id) ?? 8) - (priority.get(b.id) ?? 8)
);
const filters=document.querySelector('[aria-label="サービスカテゴリー"]');if(filters)filters.innerHTML=data.categories.map(c=>`<button type="button" class="filter${c.id==='all'?' active':''}" data-filter="${esc(c.id)}" aria-pressed="${c.id==='all'?'true':'false'}">${esc(c.label)}</button>`).join('');const render=filter=>{const visible=orderedServices.filter(s=>filter==='all'||s.category===filter);grid.innerHTML=visible.length?visible.map(card).join(''):'<div class="empty"><h3>サービスをご案内する準備をしています</h3></div>';document.getElementById('result-count').textContent=`${visible.length}件のサービス`;};document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});render(button.dataset.filter);}));render('all');}
const contentGrid=document.getElementById('content-grid');
if(contentGrid){const select=document.getElementById('resource-service');if(select)select.innerHTML='<option value="all">すべてのサービス</option>'+services.map(s=>`<option value="${esc(s.id)}">${esc(s.name)}</option>`).join('');const render=()=>{const filter=select?select.value:'all';let visible=contents.filter(c=>filter==='all'||c.serviceIds.includes(filter));const count=document.getElementById('content-count');if(count)count.textContent=`${visible.length}件の関連情報`;if(contentGrid.dataset.limit)visible=visible.slice(0,Number(contentGrid.dataset.limit));contentGrid.innerHTML=visible.length?visible.map(resource).join(''):'<div class="empty"><p>このサービスの関連情報は、これからご紹介します。</p><a class="text-link" href="index.html#services">サービス一覧へ →</a></div>';};if(select)select.addEventListener('change',render);render();}
const zoomPhoneVideo = `<section class="detail-section zoom-service-video" aria-labelledby="zoom-phone-heading">
  <p class="eyebrow">ZOOM PHONE / CLOUD PBX</p>
  <h2 id="zoom-phone-heading">Zoom Phoneとは？会社の電話をクラウドへ</h2>
  <p>Zoom Phone（ズームフォン）は、会社の電話番号でPCやスマートフォンから発信・着信できるクラウドPBXです。録音・履歴の管理、代表電話の受付、AI要約、CRM連携までを動画で紹介します。</p>
  <video controls playsinline preload="none" width="1280" height="720" poster="assets/zoom-phone/zoom-phone-introduction.jpg" aria-label="Zoom Phoneのサービス紹介動画">
    <source src="assets/zoom-phone/zoom-phone-introduction.mp4" type="video/mp4">
    <a href="assets/zoom-phone/zoom-phone-introduction.mp4">Zoom Phone紹介動画を開く</a>
  </video>
  <p class="video-note">約69秒・音声付き。機能の利用条件はプラン・地域・設定によって異なります。 <a href="assets/zoom-phone/zoom-phone-introduction.mp4" target="_blank" rel="noopener">動画を直接開く</a></p>
  <div class="review-actions">
    <a class="button" href="zoom-phone/">Zoom Phoneの機能・導入前の確認事項を見る →</a>
    <a class="button primary" href="contact.html?service=cost-review&amp;topic=zoom-phone#inquiry">Zoom Phoneを相談する</a>
  </div>
</section>`;
const detail=document.getElementById('service-detail');
if(detail){const params=new URLSearchParams(location.search),aliases={'sales-strategy':'sales-support','customer-reactivation':'sales-support','sales-sfa':'sales-support','sales-materials':'sales-support','cost-review':'zoom-phone'};const requested=params.get('service')||params.get('product');const s=services.find(s=>s.id===(aliases[requested]||requested));if(!s){detail.innerHTML='<h1 class="page-title">サービスが見つかりません</h1><p>現在ご案内しているサービスを、一覧からお選びください。</p><a class="button primary" href="index.html#services">サービス一覧へ</a>';return;}const dedicatedPage = { bpo: 'bpo/', 'zoom-phone': 'zoom-phone/' }[s.id];
if (dedicatedPage) {
  const target = new URL(dedicatedPage + location.hash, location.href);
  document.querySelector('link[rel="canonical"]').href = target.origin + target.pathname;
  location.replace(target.href);
  return;
}
const canonical = document.querySelector('link[rel="canonical"]');
if (canonical) {
  const target = new URL('service.html', location.href);
  target.searchParams.set('service', s.id);
  canonical.href = target.href;
}
const description = document.querySelector('meta[name="description"]');
if (description) description.content = s.summary;
document.title=`${s.name} | irohaコンサルティング`;const related=contents.filter(c=>c.serviceIds.includes(s.id)),others=s.relatedServiceIds.map(id=>services.find(s=>s.id===id)).filter(Boolean);detail.innerHTML=`<section class="detail-hero">${cover(s)}<div><p class="eyebrow">IROHA SERVICES</p><span class="category">${esc(s.categoryLabel)}</span><h1>${esc(s.tagline)}</h1><p class="lead">${esc(s.summary)}</p><a class="button primary" href="${esc(s.id==='service-video'?serviceUrl(s):serviceContact(s))}">${s.id==='service-video'?'動画制作のLPを見る':'この仕事を相談する'}</a></div></section><section class="detail-section"><h2>こんなお困りごとに</h2><ul>${s.audience.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></section><section class="detail-section"><p class="eyebrow">SUPPORT</p><h2>${esc(s.name)}で、お手伝いできること</h2><ul>${s.scope.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><p class="terms">${esc(s.terms)}</p></section>${s.id==='cost-review'?zoomPhoneVideo:''}<section class="detail-section"><p class="eyebrow">RELATED CONTENTS</p><h2>事例・関連情報</h2>${related.length?`<div class="resource-grid">${related.map(resource).join('')}</div>`:'<p>関連する事例や活用情報を、今後ご紹介していきます。</p>'}</section>${others.length?`<section class="detail-section"><h2>こんな仕事も、irohaに。</h2><div class="product-grid">${others.map(card).join('')}</div></section>`:''}<section class="contact-band"><p class="eyebrow">LET’S TALK</p><h2>必要なところから、ご相談ください。</h2><p>${esc(s.terms)}</p><a class="button primary" href="${esc(serviceContact(s))}">相談してみる</a></section>`;}
const contentDetail=document.getElementById('content-detail');
if(contentDetail){const c=contents.find(c=>c.id===new URLSearchParams(location.search).get('item'));if(!c){contentDetail.innerHTML='<h1 class="page-title">関連情報が見つかりません</h1><a class="button" href="resources.html">関連情報一覧へ</a>';return;}document.title=`${c.title} | irohaコンサルティング`;const related=c.serviceIds.map(id=>services.find(s=>s.id===id)).filter(Boolean);contentDetail.innerHTML=`<article class="content-article"><span class="category">${esc(c.typeLabel)}</span><h1 class="page-title">${esc(c.title)}</h1><p class="section-lead">${esc(c.summary)}</p>${(c.sections||[]).map(b=>`<section class="detail-section"><h2>${esc(b.heading)}</h2>${b.paragraphs.map(t=>`<p>${esc(t)}</p>`).join('')}</section>`).join('')}${safeUrl(c.href)?`<a class="button primary" href="${esc(safeUrl(c.href))}">詳しい内容を見る →</a>`:''}</article><section class="detail-section"><h2>関連するサービス</h2><div class="product-grid">${related.map(card).join('')}</div></section>`;}
})();
