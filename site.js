(function(){
var d=document,b=d.body,$=function(i){return d.getElementById(i)},all=function(q,r){return [].slice.call((r||d).querySelectorAll(q))};
var WA='https://wa.me/905404500034?text=';
// Mobil menü
var m=d.querySelector('.bg');
if(m)m.onclick=function(){var o=b.classList.toggle('M');m.setAttribute('aria-expanded',o)};
all('.mr>button').forEach(function(x){x.onclick=function(){var o=x.parentNode.classList.toggle('o');x.setAttribute('aria-expanded',o)}});
// Masaüstü açılır menüler
var t;function shut(){b.classList.remove('S1','S2')}function later(){clearTimeout(t);t=setTimeout(shut,180)}
[['.n1','.g1','S1'],['.n2','.g2','S2']].forEach(function(r){var a=d.querySelector(r[0]),p=d.querySelector(r[1]);if(!a||!p)return;
  var open=function(){clearTimeout(t);shut();b.classList.add(r[2])};
  a.addEventListener('mouseenter',open);a.addEventListener('focus',open);a.addEventListener('mouseleave',later);
  p.addEventListener('mouseenter',function(){clearTimeout(t)});p.addEventListener('mouseleave',later)});
all('nav a:not(.n1):not(.n2)').forEach(function(a){a.addEventListener('focus',shut)});
d.addEventListener('keydown',function(e){if(e.key==='Escape')shut()});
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
var a=$('ara');if(a)a.onsubmit=function(e){e.preventDefault();var k=a.querySelector('input').value.trim(),L=k.toLocaleLowerCase('tr');if(!k)return;var x=all('.il .l2 a,.g6 a').filter(function(y){return y.textContent.trim().toLocaleLowerCase('tr')===L})[0];location.href=x?x.href:WA+encodeURIComponent('Merhaba, '+k+' için cam filmi fiyatı almak istiyorum.')};
})();

// Çerez onayı ve Google Analytics: ziyaretçi "Kabul et" demeden hiçbir ölçüm yüklenmez
(function(){var G='G-DGKGCYXDE1',K='cerez',d=document;if(location.hostname.indexOf('camfilmci.com')<0&&!window.GATEST)return;
var L=window.dataLayer=window.dataLayer||[],ok,k;function g(){L.push(arguments)}
function oku(){try{var v=JSON.parse(localStorage.getItem(K));return v&&Date.now()-v.t<31536e6?v.c:null}catch(e){return null}}
function yaz(c){try{localStorage.setItem(K,JSON.stringify({c:c,t:Date.now()}))}catch(e){}}
function y(){if(ok||oku()!=='evet')return;ok=1;g('js',new Date());g('config',G);var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+G;d.head.appendChild(s)}
function sil(){d.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(n.indexOf('_ga')===0)['',';domain=.camfilmci.com'].forEach(function(x){d.cookie=n+'=;path=/;max-age=0'+x})})}
function kapat(){if(k){k.remove();k=null}}
function sor(){kapat();var r=d.querySelector('.logo').getAttribute('href')||'./';k=d.createElement('div');k.className='cz';k.setAttribute('role','region');k.setAttribute('aria-label','Çerez tercihi');
k.innerHTML='<p>Siteyi kaç kişinin gezdiğini görmek için Google Analytics çerezi kullanmak istiyoruz. İzin vermezseniz site aynı şekilde çalışır. <a href="'+r+'gizlilik-politikasi/">Gizlilik ve çerezler</a></p><div><button type="button">Reddet</button><button type="button">Kabul et</button></div>';
var b=k.querySelectorAll('button');b[0].onclick=function(){var v=ok;yaz('hayir');sil();kapat();if(v)location.reload()};b[1].onclick=function(){yaz('evet');kapat();y()};d.body.appendChild(k)}
var s=d.createElement('style');s.textContent='.cz{position:fixed;left:20px;bottom:20px;z-index:60;max-width:440px;background:#fff;color:#1d1f22;border:1px solid #c9ccd1;border-radius:4px;padding:20px;box-shadow:0 8px 30px rgba(0,0,0,.16)}.cz p{margin:0 0 14px;font-size:15px;line-height:1.5}.cz a{text-decoration:underline;color:#1d1f22}.cz div{display:flex;gap:10px}.cz button{flex:1;height:46px;font-family:inherit;font-weight:700;font-size:15px;text-align:center;justify-content:center;display:block;border:1px solid #1d1f22;border-radius:4px;background:#1d1f22;color:#fff;cursor:pointer}@media(max-width:1000px){.cz{left:12px;right:12px;bottom:86px;padding:16px;max-width:none}}';d.head.appendChild(s);
var c=oku();if(c===null)setTimeout(sor,1200);else if(c==='evet'){['pointerdown','touchstart','scroll','keydown','mousemove'].forEach(function(e){addEventListener(e,y,{once:true,passive:true})});setTimeout(y,8000)}
var t=d.getElementById('cerez-tercih');if(t){t.innerHTML='<p>Verdiğiniz izni istediğiniz zaman değiştirebilirsiniz.</p><button type="button" class="btn">Çerez tercihimi değiştir</button>';t.querySelector('button').onclick=sor}
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||oku()!=='evet')return;y();var h=a.getAttribute('href');
if(h.indexOf('tel:')==0)g('event','telefon_tiklama',{numara:h.slice(4)});else if(h.indexOf('wa.me')>0)g('event','whatsapp_tiklama')},true)})();
