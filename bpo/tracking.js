const measurementId = 'G-SBD6L6QFZ4';
const adsId = 'AW-17685104013';
const preference = 'iroha-analytics-disabled';
let disabled = true;
try { disabled = localStorage.getItem(preference) === 'true'; } catch {}
const toggle = document.querySelector('#analytics-toggle');
if (toggle) {
  toggle.textContent = disabled ? 'アクセス解析を有効にする' : 'アクセス解析を停止する';
  toggle.onclick = () => {
    try { localStorage.setItem(preference, String(!disabled)); location.reload(); }
    catch { toggle.textContent = 'ブラウザの保存設定をご確認ください'; }
  };
}
if (!disabled && location.protocol === 'https:' && ['iroha-bpo-consult.irohapj-inc.chatgpt.site','irohacs.com','www.irohacs.com'].includes(location.hostname)) {
  window.dataLayer = window.dataLayer || [];
  function gtag(){window.dataLayer.push(arguments);}
  gtag('js',new Date());
  const page = new URL(location.origin + location.pathname);
  const incoming = new URLSearchParams(location.search);
  for (const key of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid']) {
    if (incoming.has(key)) page.searchParams.set(key,incoming.get(key));
  }
  gtag('config',adsId,{allow_ad_personalization_signals:false});
  gtag('config',measurementId,{page_location:page.href,allow_google_signals:false,allow_ad_personalization_signals:false});
  document.addEventListener('click',event=>{
    const link=event.target.closest('a');
    if (!link) return;
    if (link.hash==='#contact') gtag('event','contact_open',{service_id:'bpo'});
    if (['google_form','line'].includes(link.dataset.channel)) {
      gtag('event','contact_click',{service_id:'bpo',contact_channel:link.dataset.channel,transport_type:'beacon'});
      gtag('event','conversion',{
        send_to: adsId + '/fRkpCPiHi8odEI2L9fBB',
        value: 1.0,
        currency: 'JPY',
        transport_type: 'beacon'
      });
    }
  });
  const tag=document.createElement('script');
  tag.async=true;
  tag.src='https://www.googletagmanager.com/gtag/js?id='+measurementId;
  document.head.append(tag);
}
