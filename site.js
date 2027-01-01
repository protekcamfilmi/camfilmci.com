(function(){
var d=document,b=d.body,$=function(i){return d.getElementById(i)},all=function(q,r){return [].slice.call((r||d).querySelectorAll(q))};
var WA='https://wa.me/905404500034?text=';
// Mobil menü
var m=d.querySelector('.bg');
if(m)m.onclick=function(){var o=b.classList.toggle('M');m.setAttribute('aria-expanded',o)};
all('.mr>button').forEach(function(x){x.onclick=function(){var o=x.parentNode.classList.toggle('o'),s=x.nextElementSibling;if(s.id==='sh'&&!s.firstChild)s.innerHTML=d.querySelector('.i81').innerHTML;x.setAttribute('aria-expanded',o)}});
// Masaüstü açılır menüler
var t;function shut(){b.classList.remove('S1','S2','S3')}function later(){clearTimeout(t);t=setTimeout(shut,180)}
[['.n1','.g1','S1'],['.n2','.g2','S2'],['.n3','.g3','S3']].forEach(function(r){var a=d.querySelector(r[0]),p=d.querySelector(r[1]);if(!a||!p)return;
  var open=function(){clearTimeout(t);shut();b.classList.add(r[2])};
  a.addEventListener('mouseenter',open);a.addEventListener('focus',open);a.addEventListener('mouseleave',later);
  p.addEventListener('mouseenter',function(){clearTimeout(t)});p.addEventListener('mouseleave',later)});
all('nav a:not(.n1):not(.n2):not(.n3)').forEach(function(a){a.addEventListener('focus',shut)});
d.addEventListener('keydown',function(e){if(e.key==='Escape')shut()});
// Yukarı çık oku
var yk=d.createElement('button'),yb=0;yk.type='button';yk.className='yk';yk.setAttribute('aria-label','Sayfanın başına dön');yk.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5.500 11.500L12 5l6.500 6.500" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>';
yk.onclick=function(){scrollTo(0,0)};b.appendChild(yk);
addEventListener('scroll',function(){var g=pageYOffset>600;if(g!==yb){yb=g;yk.classList.toggle('g',g)}},{passive:true});
// Sık sorulan sorular (mobilde aç / kapat)
all('.fq2 li').forEach(function(l,i){var q=l.querySelector('button');if(!i)l.classList.add('op');q.setAttribute('aria-expanded',!i);q.onclick=function(){q.setAttribute('aria-expanded',l.classList.toggle('op'))}});
// Galeri ve blog süzgeci
all('.fl').forEach(function(f){var it=all('.gg>div,.pt>div',f.parentNode);all('button',f).forEach(function(x){x.onclick=function(){all('button',f).forEach(function(y){y.className=y===x?'on':''});var k=x.textContent.toLocaleLowerCase('tr');
  it.forEach(function(e){var c=(e.querySelector('.k1')||e.querySelector('span')).textContent.toLocaleLowerCase('tr');e.hidden=!(k==='tümü'||c===k||(e.parentNode.className==='gg'&&(c.indexOf(k+',')===0||(k==='buzlu'&&c.indexOf(k)>-1))))})}})});
// Fiyat hesabı: film 152 cm enli rulodan kesilir, tutar = film boyu x 1,52 m x m² fiyatı (fire dahil)
var h=$('hesap');
function filmBoyu(en,boy,n){ // cm
  if(en<=152)return Math.ceil(n/Math.floor(152/en))*boy;      // dar camlar yan yana
  if(boy<=152)return Math.ceil(n/Math.floor(152/boy))*en;     // film yatay döner
  return Math.ceil(en/152)*boy*n;                             // geniş cam ekli kaplanır
}
if(h){var nf=function(x,k){return x.toLocaleString('tr-TR',{minimumFractionDigits:k,maximumFractionDigits:k})};
  var hes=function(){var net=0,uz=0,l=[];all('.g',h).forEach(function(g){var v=all('input',g).map(function(i){return parseFloat(i.value.replace(',','.'))||0}),n=Math.floor(v[2]);if(v[0]>0&&v[1]>0&&n>0){net+=v[0]*v[1]*n/1e4;uz+=filmBoyu(v[0],v[1],n)/100;l.push(v[0]+' x '+v[1]+' cm, '+n+' adet')}});
    var s=$('film'),f=s.options[s.selectedIndex].text,p=s.value.split('-').map(Number),al=uz*1.52,r=function(k){return p.map(function(x){return nf(x*k,0)}).join(' – ')+' TL'};
    $('net').textContent=nf(net,2)+' m²';$('uz').textContent=nf(uz,2)+' m';$('fire').textContent=nf(al,2)+' m²';$('tn').textContent=nf(al,2)+' m² film, fire dahil';
    $('bf').textContent=p[0]?r(1):'Fiyat sorun';var tu=p[0]?r(al):'Fiyat sorun';$('tut').textContent=tu;$('tut').style.fontSize=p[1]?'22px':'';
    $('hw').href=WA+encodeURIComponent('Merhaba, teklif almak istiyorum.\nFilm: '+f+'\nCamlar:\n'+l.join('\n')+'\nFire dahil film alanı: '+nf(al,2)+' m²\nSitede hesaplanan tutar: '+tu)};
  h.addEventListener('input',hes);h.addEventListener('submit',function(e){e.preventDefault()});
  $('ekle').onclick=function(){var g=all('.g',h),c=g[g.length-1].cloneNode(true),k=g.length+1;all('input',c).forEach(function(i){i.id=i.id[0]+k;i.value=''});all('label',c).forEach(function(l){l.htmlFor=l.htmlFor[0]+k});$('camlar').appendChild(c);c.querySelector('input').focus()};hes()}
// Teklif formu: WhatsApp mesajı olarak açılır
var q=$('teklif');if(q)q.onsubmit=function(e){e.preventDefault();var v=function(n){return q.elements[n].value.trim()},s='Merhaba, teklif almak istiyorum.\nAd: '+v('ad')+(v('tel')?'\nTelefon: '+v('tel'):'')+(v('ilce')?'\nİlçe: '+v('ilce'):'')+'\nFilm: '+v('film')+(v('not')?'\nNot: '+v('not'):'');location.href=WA+encodeURIComponent(s)};
// Bölge arama
var a=$('ara');if(a)a.onsubmit=function(e){e.preventDefault();var k=a.querySelector('input').value.trim(),L=k.toLocaleLowerCase('tr');if(!k)return;var x=all('.il .l2 a,.g6 a,.bg7 li a').filter(function(y){return y.textContent.trim().toLocaleLowerCase('tr')===L})[0];location.href=x?x.href:WA+encodeURIComponent('Merhaba, '+k+' için cam filmi fiyatı almak istiyorum.')};
})();
// Video: tıklanınca yüklenir
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a.vp');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.v+'?autoplay=1&rel=0&playsinline=1';f.title=a.dataset.t;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.className='vf';a.replaceWith(f);f.focus()});

// Sarı düğmelerin yanıp sönmesi ilk harekette ya da 9 sn sonra başlar
(function(){function b(){document.documentElement.classList.add('hrk')}['pointerdown','touchstart','scroll','keydown','mousemove'].forEach(function(e){addEventListener(e,b,{once:true,passive:true})});setTimeout(b,9000)})();

// Google Analytics: sayfa hızını etkilememesi için ilk harekette ya da 11 sn sonra yüklenir. Gizlilik sayfasından kapatılabilir.
(function(){var G='G-DGKGCYXDE1',K='cerez',d=document;if(location.hostname.indexOf('camfilmci.com')<0)return;
var L=window.dataLayer=window.dataLayer||[],ok;function g(){L.push(arguments)}
function kapali(){try{var v=JSON.parse(localStorage.getItem(K));return !!v&&v.c==='hayir'}catch(e){return false}}
function yaz(c){try{localStorage.setItem(K,JSON.stringify({c:c,t:Date.now()}))}catch(e){}}
function y(){if(ok||kapali())return;ok=1;g('js',new Date());g('config',G);var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+G;d.head.appendChild(s)}
function sil(){d.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(n.indexOf('_ga')===0)['',';domain=.camfilmci.com'].forEach(function(x){d.cookie=n+'=;path=/;max-age=0'+x})})}
['pointerdown','touchstart','scroll','keydown','mousemove'].forEach(function(e){addEventListener(e,y,{once:true,passive:true})});setTimeout(y,11000);
var t=d.getElementById('cerez-tercih');if(t){var k=kapali();t.innerHTML='<p>'+(k?'Bu cihazda ziyaret ölçümü kapalı.':'Bu cihazda ziyaret ölçümü açık.')+'</p><button type="button" class="btn">'+(k?'Ölçümü aç':'Ölçümü kapat')+'</button>';t.querySelector('button').onclick=function(){if(k)yaz('evet');else{window['ga-disable-'+G]=true;yaz('hayir');sil()}location.reload()}}
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||kapali())return;y();var h=a.getAttribute('href');
if(h.indexOf('tel:')==0)g('event','telefon_tiklama',{numara:h.slice(4)});else if(h.indexOf('wa.me')>0)g('event','whatsapp_tiklama')},true)})();
