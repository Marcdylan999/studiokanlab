(function(){
var logo=document.getElementById('logo'),intro=document.getElementById('intro'),
letters=[].slice.call(logo.querySelectorAll('.c')),
reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,
AC=window.AudioContext||window.webkitAudioContext,ctx=null,nb=null,timers=[],started=false,done=false,
EV=['pointerdown','keydown','touchend','click'];

function at(fn,ms){timers.push(setTimeout(fn,ms))}
function audio(){
if(!AC||reduce||done)return null;
if(!ctx){try{ctx=new AC()}catch(e){return null}}
return ctx;
}
function drop(){EV.forEach(function(e){document.removeEventListener(e,unlock,true)})}
function stopAll(){
done=true;timers.forEach(clearTimeout);timers=[];drop();
if(ctx&&ctx.close){try{ctx.close()}catch(e){}}ctx=null;
}
function noise(c){
if(nb&&nb.sampleRate===c.sampleRate)return nb;
var n=Math.floor(c.sampleRate*.08),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);
for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);
return nb=b;
}
function hit(c,t,type,f,q,v,d){
var s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();
s.buffer=noise(c);s.playbackRate.value=.9+Math.random()*.2;
fl.type=type;fl.frequency.value=f;fl.Q.value=q;
g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);
s.connect(fl);fl.connect(g);g.connect(c.destination);s.start(t);
}
function body(c,t,f1,f2,v,d){
var o=c.createOscillator(),g=c.createGain();o.type='sine';
o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);
g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);
o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.02);
}
// Touche de clavier mécanique (switch « clicky ») : clic aigu + fond « thock » + relâchement
function key(big){
var c=ctx;if(!c||c.state!=='running')return;
var t=c.currentTime,r=Math.random();
hit(c,t,'highpass',3500+r*1500,.7,.7,.012);
hit(c,t+.004,'bandpass',900+r*300,1.2,big?1.3:.9,.05);
body(c,t+.002,(big?170:230)+r*40,90,big?.8:.55,.07);
hit(c,t+.075,'highpass',4000+r*1200,.7,.3,.01);
body(c,t+.077,320+r*40,180,.12,.03);
}
function reset(){
timers.forEach(clearTimeout);timers=[];
letters.forEach(function(l){l.classList.remove('on','cur','blink')});
}
function run(){
reset();
if(reduce){letters.forEach(function(l){l.classList.add('on')});at(function(){intro.classList.add('out')},1400);return}
var t=500;
letters.forEach(function(l){
t+=170+Math.random()*50;
at(function(){
letters.forEach(function(x){x.classList.remove('cur')});
l.classList.add('on','cur');key();
},t);
});
var last=letters[letters.length-1];
t+=300;at(function(){last.classList.remove('cur');last.classList.add('blink')},t);
t+=700;at(function(){key(true)},t);
t+=900;at(function(){intro.classList.add('out')},t);
}
// Son bloqué par le navigateur : le premier contact (clic, touche, toucher) l'active et relance la saisie
function unlock(){
var c=audio();if(!c)return;
if(c.state==='running'){drop();return}
c.resume().then(function(){
if(c.state==='running'&&!done){drop();started=true;run()}
},function(){});
}
function start(){
if(started)return;started=true;
var c=audio();
if(c&&c.state!=='running'){try{c.resume()}catch(e){}}
run();
}
EV.forEach(function(e){document.addEventListener(e,unlock,true)});
new MutationObserver(function(){
if(intro.classList.contains('out'))stopAll();
}).observe(intro,{attributes:true,attributeFilter:['class']});

var lk=document.querySelector('link[href*="fonts.googleapis.com/css2"]');
var css=new Promise(function(r){
if(!lk||lk.sheet)return r();
lk.addEventListener('load',r);lk.addEventListener('error',r);
});
css.then(function(){
return document.fonts&&document.fonts.load?Promise.all([
document.fonts.load('600 1em Bricolage Grotesque'),
document.fonts.load('italic 600 1em Bricolage Grotesque')
]):0;
}).then(start,start);
setTimeout(start,5000);
})();;

(function(){

var IMG={
  'hero':'./images/Hero.png',
  'hero-mobile':'./images/Hero Mobile.png',
  'presentation':'./images/presentation.jpg',

  'apercu-identite':'./images/apercu-identite.jpg',
  'apercu-contenu':'./images/apercu-contenu.jpg',
  'apercu-supports':'./images/apercu-supports.jpg',
  'apercu-merch':'./images/apercu-merch.jpg',
  'apercu-direction':'./images/apercu-direction.jpg',

  'identite-1':'./images/identite-1.jpg',
  'identite-2':'./images/identite-2.jpg',
  'identite-3':'./images/identite-3.jpg',

  'contenu-1':'./images/contenu-1.jpg',
  'contenu-2':'./images/contenu-2.jpg',
  'contenu-3':'./images/contenu-3.jpg',

  'supports-1':'./images/supports-1.jpg',
  'supports-2':'./images/supports-2.jpg',
  'supports-3':'./images/supports-3.jpg',

  'merch-1':'./images/merch-1.jpg',
  'merch-2':'./images/merch-2.jpg',
  'merch-3':'./images/merch-3.jpg',

  'direction-1':'./images/direction-1.jpg',
  'direction-2':'./images/direction-2.jpg',
  'direction-3':'./images/direction-3.jpg',
  'direction-4':'./images/direction-4.jpg',

  'about':'./images/about.jpg',

  'store-tshirt-1':'./images/store-tshirt-1.jpg',
  'store-tshirt-2':'./images/store-tshirt-2.jpg',
  'store-tshirt-3':'./images/store-tshirt-3.jpg',
  'store-tshirt-4':'./images/store-tshirt-4.jpg',

  'store-tshirt-oversize-1':'./images/store-tshirt-oversize-1.jpg',
  'store-tshirt-oversize-2':'./images/store-tshirt-oversize-2.jpg',
  'store-tshirt-oversize-3':'./images/store-tshirt-oversize-3.jpg',
  'store-tshirt-oversize-4':'./images/store-tshirt-oversize-4.jpg',

  'store-polo-1':'./images/store-polo-1.jpg',
  'store-polo-2':'./images/store-polo-2.jpg',
  'store-polo-3':'./images/store-polo-3.jpg',
  'store-polo-4':'./images/store-polo-4.jpg',

  'store-debardeur-1':'./images/store-debardeur-1.jpg',
  'store-debardeur-2':'./images/store-debardeur-2.jpg',
  'store-debardeur-3':'./images/store-debardeur-3.jpg',
  'store-debardeur-4':'./images/store-debardeur-4.jpg',

  'store-sweat-1':'./images/store-sweat-1.jpg',
  'store-sweat-2':'./images/store-sweat-2.jpg',
  'store-sweat-3':'./images/store-sweat-3.jpg',
  'store-sweat-4':'./images/store-sweat-4.jpg',

  'store-hoodie-1':'./images/store-hoodie-1.jpg',
  'store-hoodie-2':'./images/store-hoodie-2.jpg',
  'store-hoodie-3':'./images/store-hoodie-3.jpg',
  'store-hoodie-4':'./images/store-hoodie-4.jpg',

  'store-veste-1':'./images/store-veste-1.jpg',
  'store-veste-2':'./images/store-veste-2.jpg',
  'store-veste-3':'./images/store-veste-3.jpg',
  'store-veste-4':'./images/store-veste-4.jpg',

  'store-jogging-1':'./images/store-jogging-1.jpg',
  'store-jogging-2':'./images/store-jogging-2.jpg',
  'store-jogging-3':'./images/store-jogging-3.jpg',
  'store-jogging-4':'./images/store-jogging-4.jpg',

  'store-short-1':'./images/store-short-1.jpg',
  'store-short-2':'./images/store-short-2.jpg',
  'store-short-3':'./images/store-short-3.jpg',
  'store-short-4':'./images/store-short-4.jpg',

  'store-casquette-1':'./images/store-casquette-1.jpg',
  'store-casquette-2':'./images/store-casquette-2.jpg',
  'store-casquette-3':'./images/store-casquette-3.jpg',
  'store-casquette-4':'./images/store-casquette-4.jpg',

  'store-bob-1':'./images/store-bob-1.jpg',
  'store-bob-2':'./images/store-bob-2.jpg',
  'store-bob-3':'./images/store-bob-3.jpg',
  'store-bob-4':'./images/store-bob-4.jpg',

  'store-bonnet-1':'./images/store-bonnet-1.jpg',
  'store-bonnet-2':'./images/store-bonnet-2.jpg',
  'store-bonnet-3':'./images/store-bonnet-3.jpg',
  'store-bonnet-4':'./images/store-bonnet-4.jpg',

  'store-bandana-1':'./images/store-bandana-1.jpg',
  'store-bandana-2':'./images/store-bandana-2.jpg',
  'store-bandana-3':'./images/store-bandana-3.jpg',
  'store-bandana-4':'./images/store-bandana-4.jpg',

  'store-chaussettes-1':'./images/store-chaussettes-1.jpg',
  'store-chaussettes-2':'./images/store-chaussettes-2.jpg',
  'store-chaussettes-3':'./images/store-chaussettes-3.jpg',
  'store-chaussettes-4':'./images/store-chaussettes-4.jpg',

  'store-tote-bag-1':'./images/store-tote-bag-1.jpg',
  'store-tote-bag-2':'./images/store-tote-bag-2.jpg',
  'store-tote-bag-3':'./images/store-tote-bag-3.jpg',
  'store-tote-bag-4':'./images/store-tote-bag-4.jpg',

  'store-sac-a-dos-1':'./images/store-sac-a-dos-1.jpg',
  'store-sac-a-dos-2':'./images/store-sac-a-dos-2.jpg',
  'store-sac-a-dos-3':'./images/store-sac-a-dos-3.jpg',
  'store-sac-a-dos-4':'./images/store-sac-a-dos-4.jpg',

  'store-banane-1':'./images/store-banane-1.jpg',
  'store-banane-2':'./images/store-banane-2.jpg',
  'store-banane-3':'./images/store-banane-3.jpg',
  'store-banane-4':'./images/store-banane-4.jpg',

  'store-mug-1':'./images/store-mug-1.jpg',
  'store-mug-2':'./images/store-mug-2.jpg',
  'store-mug-3':'./images/store-mug-3.jpg',
  'store-mug-4':'./images/store-mug-4.jpg',

  'store-gourde-1':'./images/store-gourde-1.jpg',
  'store-gourde-2':'./images/store-gourde-2.jpg',
  'store-gourde-3':'./images/store-gourde-3.jpg',
  'store-gourde-4':'./images/store-gourde-4.jpg',

  'store-stickers-1':'./images/store-stickers-1.jpg',
  'store-stickers-2':'./images/store-stickers-2.jpg',
  'store-stickers-3':'./images/store-stickers-3.jpg',
  'store-stickers-4':'./images/store-stickers-4.jpg',

  'store-poster-1':'./images/store-poster-1.jpg',
  'store-poster-2':'./images/store-poster-2.jpg',
  'store-poster-3':'./images/store-poster-3.jpg',
  'store-poster-4':'./images/store-poster-4.jpg',

  'store-porte-cles-1':'./images/store-porte-cles-1.jpg',
  'store-porte-cles-2':'./images/store-porte-cles-2.jpg',
  'store-porte-cles-3':'./images/store-porte-cles-3.jpg',
  'store-porte-cles-4':'./images/store-porte-cles-4.jpg',

  'store-pins-1':'./images/store-pins-1.jpg',
  'store-pins-2':'./images/store-pins-2.jpg',
  'store-pins-3':'./images/store-pins-3.jpg',
  'store-pins-4':'./images/store-pins-4.jpg',

  'store-carnet-1':'./images/store-carnet-1.jpg',
  'store-carnet-2':'./images/store-carnet-2.jpg',
  'store-carnet-3':'./images/store-carnet-3.jpg',
  'store-carnet-4':'./images/store-carnet-4.jpg',

  'store-coque-1':'./images/store-coque-1.jpg',
  'store-coque-2':'./images/store-coque-2.jpg',
  'store-coque-3':'./images/store-coque-3.jpg',
  'store-coque-4':'./images/store-coque-4.jpg',

  'store-tapis-souris-1':'./images/store-tapis-souris-1.jpg',
  'store-tapis-souris-2':'./images/store-tapis-souris-2.jpg',
  'store-tapis-souris-3':'./images/store-tapis-souris-3.jpg',
  'store-tapis-souris-4':'./images/store-tapis-souris-4.jpg',

  'store-stylo-1':'./images/store-stylo-1.jpg',
  'store-stylo-2':'./images/store-stylo-2.jpg',
  'store-stylo-3':'./images/store-stylo-3.jpg',
  'store-stylo-4':'./images/store-stylo-4.jpg'
};
var CT={email:'auskane.tafin@gmail.com',phone:'+2250160695171',instagram:'@inkanlab',whatsapp:'+2250160695171'};
var DET={};
var FONT={titres:'Bricolage Grotesque',texte:'Josefin Sans'};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function safeUrl(u){u=String(u||'').trim();
if(/^data:(image\/(png|jpe?g|gif|webp|avif)|video\/(mp4|webm));base64,[A-Za-z0-9+\/=]+$/i.test(u))return u;
if(/^(https:\/\/|\.{0,2}\/|[\w-][\w\/.-]*$)/i.test(u))return u;
return ''}

var S=[
['identite','Identité visuelle',[
'Vous vous lancez enfin et voulez une identité unique qui captive l’attention et reflète l’essence de votre business ? Ou vous souhaitez donner un élan de fraîcheur à l’image de votre business déjà existant ?',
'Ce service est fait pour vous !'
],[['16/10',6],['1/1',3],['1/1',3]]],

['contenu','Création de contenu',[
'Maintenant que vous vous êtes lancés, vous souhaitez communiquer digitalement sur vos offres &amp; produits, votre blog ou vos réseaux sociaux, communiquer sur des événements ou fêtes annuelles avec du contenu pertinent ?',
'Ce service est votre allié !'
],[['4/5',2],['4/5',2],['4/5',2]]],

['supports','Supports de communication',[
'Pour une communication plus étendue &amp; efficace après le digital, vous souhaitez passer au support papier ?',
'Découvrez des supports adaptés à vos besoins qui retransmettront votre message !',
'Vous pouvez choisir d’inclure certains de ces supports dans l’un des packs proposés ou dans un pack personnalisé, fait sur mesure pour votre projet.',
'Vous pouvez également demander un devis pour l’un des supports individuellement.'
],[['1/1',3],['1/1',3],['21/9',6]]],

['merch','Merch',[
'Personnalisez vos produits et fidélisez votre communauté/clientèle avec nos solutions de merchandise.',
'Nous créons des designs originaux et attrayants pour vos textiles, accessoires, et objets promotionnels, tout en garantissant une qualité irréprochable.'
],[['4/5',3],['4/5',3],['16/9',6]]],

['direction','Direction artistique',[
'La direction artistique chez Kanlab est dédiée aux artistes et aux marques de mode.',
'Nous concevons des univers visuels forts pour les projets musicaux (covers, albums, visuels promotionnels...) ainsi que pour les marques de mode (campagne, nouvelle collection...).'
],[['3/2',6],['4/5',2],['4/5',2],['4/5',2]]]
];

var SZ=['S','M','L','XL'];
function M(id,name,cat,sizes){return{id:id,name:name,cat:cat,price:0,sizes:sizes||[]}}
var PRODUCTS=[
M('tshirt','T-shirt','Textiles',SZ),
M('tshirt-oversize','T-shirt oversize','Textiles',SZ),
M('polo','Polo','Textiles',SZ),
M('debardeur','Débardeur','Textiles',SZ),
M('sweat','Sweat','Textiles',SZ),
M('hoodie','Hoodie à capuche','Textiles',SZ),
M('veste','Veste','Textiles',SZ),
M('jogging','Jogging','Textiles',SZ),
M('short','Short','Textiles',SZ),
M('casquette','Casquette','Accessoires'),
M('bob','Bob','Accessoires'),
M('bonnet','Bonnet','Accessoires'),
M('bandana','Bandana','Accessoires'),
M('chaussettes','Chaussettes','Accessoires',['36-40','41-45']),
M('tote-bag','Tote bag','Accessoires'),
M('sac-a-dos','Sac à dos','Accessoires'),
M('banane','Sac banane','Accessoires'),
M('mug','Mug','Objets'),
M('gourde','Gourde','Objets'),
M('stickers','Stickers','Objets'),
M('poster','Poster','Objets'),
M('porte-cles','Porte-clés','Objets'),
M('pins','Pin\u2019s','Objets'),
M('carnet','Carnet','Objets'),
M('coque','Coque de téléphone','Objets'),
M('tapis-souris','Tapis de souris','Objets'),
M('stylo','Stylo','Objets')
];
function perPage(){return window.matchMedia&&matchMedia('(min-width:1100px)').matches?12:4}
var CART=loadCart(),SEL={},FILTER='Tous',PAGE=0,PER=perPage();

function loadCart(){
try{
var j=JSON.parse(localStorage.getItem('kanlab-cart')||'[]');
if(!Array.isArray(j))return [];
return j.filter(function(l){
var p=l&&typeof l.id==='string'&&prod(l.id);
return p&&Number.isInteger(l.q)&&l.q>0&&l.q<100&&typeof l.sz==='string'&&(l.sz===''||p.sizes.indexOf(l.sz)>=0);
}).map(function(l){return {id:l.id,sz:l.sz,q:l.q}});
}catch(e){return []}
}
var ICO='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.4a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L21 7H6"/></svg>';
function saveCart(){try{localStorage.setItem('kanlab-cart',JSON.stringify(CART))}catch(e){}}
function cartOpen(o){
document.body.classList.toggle('cart-open',!!o);
if(o)document.querySelector('#cd .cx').focus();
}

function storeChips(){
var c=['Tous'];
PRODUCTS.forEach(function(p){if(p.cat&&c.indexOf(p.cat)<0)c.push(p.cat)});
return c.length>2?'<div class="fl">'+c.map(function(x){
return '<button data-cat="'+esc(x)+'"'+(x===FILTER?' class="on"':'')+'>'+esc(x)+'</button>';
}).join('')+'</div>':'';
}

function storeList(){return PRODUCTS.filter(function(p){return FILTER==='Tous'||p.cat===FILTER})}

function storePager(){
var n=Math.ceil(storeList().length/PER);
if(n<2)return '';
return '<button data-pg="-1"'+(PAGE<1?' disabled':'')+' aria-label="Précédent">‹</button><span>'+(PAGE+1)+' / '+n+'</span><button data-pg="1"'+(PAGE>=n-1?' disabled':'')+' aria-label="Suivant">›</button>';
}

function renderStore(){
document.getElementById('sg').innerHTML=storeGrid();
document.getElementById('spg').innerHTML=storePager();
document.querySelectorAll('#sg .rv').forEach(function(el){el.classList.add('in')});
}

window.addEventListener('resize',function(){
var n=perPage();
if(n!==PER){PER=n;PAGE=0;if(document.getElementById('sg'))renderStore()}
});

function setPh(a,b){
var fg=a.querySelector('.ph'),im=fg.querySelector('img');
if(!im){var sp=fg.querySelector('span');if(sp)sp.remove();im=document.createElement('img');im.alt='';fg.appendChild(im)}
im.src=b.dataset.th;
a.querySelectorAll('.th').forEach(function(x){x.classList.toggle('on',x===b)});
}

document.addEventListener('keydown',function(e){if(e.key==='Escape'&&document.body.classList.contains('cart-open'))cartOpen(false)});

document.addEventListener('pointerover',function(e){
if(e.pointerType!=='mouse')return;
var b=e.target.closest&&e.target.closest('button.th');
if(b)setPh(b.closest('article'),b);
});

function storeGrid(){
return storeList().slice(PAGE*PER,PAGE*PER+PER).map(function(p){
var th='';
for(var n=1;n<=4;n++){
var u=safeUrl(IMG['store-'+p.id+'-'+n]);
th+=u?'<button class="th'+(n===1?' on':'')+'" data-th="'+esc(u)+'" aria-label="Photo '+n+'"><img src="'+esc(u)+'" alt="" loading="lazy"></button>':'<span class="th e">'+n+'</span>';
}
return '<article class="pd"><div class="pw">'+ph('store-'+p.id+'-1','4/5')+'<div class="ths">'+th+'</div></div><b><span>'+esc(p.name)+'</span><span>'+(p.price?fcfa(p.price):'Prix à renseigner')+'</span></b>'+
(p.sizes.length?'<div class="sz">'+p.sizes.map(function(z){return '<button'+(SEL[p.id]===z?' class="on"':'')+' data-sz="'+esc(p.id)+'" data-v="'+esc(z)+'">'+esc(z)+'</button>'}).join('')+'</div>':'')+
'<button class="add" data-add="'+esc(p.id)+'">Ajouter</button></article>';
}).join('');
}
function fcfa(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' FCFA'}
function prod(id){return PRODUCTS.filter(function(x){return x.id===id})[0]}

function renderCart(){
saveCart();
var qty=0,tot=0,unp=false,msg=['Bonjour kanlab., je souhaite commander :'];
var rows=CART.map(function(l,i){
var p=prod(l.id);if(!p)return '';
var lt=p.price*l.q;qty+=l.q;tot+=lt;if(!p.price)unp=true;
msg.push('- '+l.q+' × '+p.name+(l.sz?' ('+l.sz+')':'')+(p.price?' — '+fcfa(lt):''));
var im=safeUrl(IMG['store-'+p.id+'-1']);
return '<div class="li"><div class="lm">'+(im?'<img src="'+esc(im)+'" alt="">':'')+'</div><div class="ld"><b>'+esc(p.name)+'</b>'+
(l.sz?'<small>Taille '+esc(l.sz)+'</small>':'')+'<small>'+(p.price?fcfa(p.price):'Prix à confirmer')+'</small>'+
'<div class="qt"><button data-qty="-1" data-i="'+i+'" aria-label="Moins">−</button><span>'+l.q+'</span><button data-qty="1" data-i="'+i+'" aria-label="Plus">+</button></div></div>'+
'<div class="lr"><span>'+(p.price?fcfa(lt):'')+'</span><button data-rm="'+i+'" aria-label="Retirer">×</button></div></div>';
}).join('');
var all=tot>0&&!unp;
if(all)msg.push('Total : '+fcfa(tot));
var n=String(CT.whatsapp||'').replace(/\D/g,'');
var href='https://wa.me/'+n+'?text='+encodeURIComponent(msg.join('\n'));
var cn=document.getElementById('cn'),w=document.getElementById('wab');
if(cn){cn.textContent=qty;cn.hidden=!qty}
if(w){w.classList.toggle('has',qty>0);w.innerHTML=ICO+'<span>'+qty+'</span>'}
document.getElementById('cl').innerHTML=qty?rows:'<p class="em">C’est vide pour l’instant.</p>';
document.getElementById('cf').innerHTML=qty?
'<div class="tt"><span>Total</span><span>'+(all?fcfa(tot):'À confirmer sur WhatsApp')+'</span></div>'+
'<a class="wa" target="_blank" rel="noopener noreferrer" href="'+esc(href)+'">Commander sur WhatsApp</a>'+
'<button class="clr" data-clear="1">Tout vider</button>':
'<a class="add" href="#store" data-close="1">Voir le marché</a>';
}

function ph(id,ar,c){
var u=IMG[id],v=u&&/^v:|^data:video|\.(mp4|webm|mov)(\?|$)/i.test(u);
if(v)u=u.replace(/^v:/,'');u=u&&safeUrl(u);
return '<figure class="ph rv '+esc(c||'')+'" style="--ar:'+esc(ar)+'" data-slot="'+esc(id)+'">'+
(u?(v?'<video src="'+esc(u)+'" autoplay muted loop playsinline preload="metadata"></video>':'<img src="'+esc(u)+'" alt="" loading="lazy" decoding="async">'):'<span>Image ou vidéo · '+id+'</span>')+
'</figure>';
}

function ttl(t){return '<div class="ttl"><h1 class="big rv">'+t+'</h1></div>'}

function ex(id,n){
var k=Object.keys(IMG).filter(function(x){
var m=x.match(/^(.+)-(\d+)$/);
return m&&m[1]===id&&+m[2]>n
}).sort(function(a,b){return a.split('-').pop()-b.split('-').pop()});
var pat=[['4/5',2],['4/5',2],['4/5',2],['16/9',6],['1/1',3],['1/1',3]];
return k.map(function(x,i){
var q=pat[i%6];
return ph(x,q[0],'sp'+q[1]);
}).join('');
}

var T1='studio créatif';
var T2='Nous travaillons avec vous, petites &amp; moyennes entreprises, artistes, particuliers dans la réalisation de vos projets.';

var P={
store:function(){
return ttl('Le Marché')+storeChips()+'<section class="stg" id="sg">'+storeGrid()+'</section><div class="spg" id="spg">'+storePager()+'</div>';
},
accueil:function(){
return '<section class="hero">'+ph('hero','16/9',IMG['hero-mobile']?'hd':'')+
(IMG['hero-mobile']?ph('hero-mobile','9/16','hm'):'')+
'<div class="ov"></div><div class="ht"><h1 class="big">kan<i>lab</i>.</h1><p>'+T1+'</p></div></section>'+
'<section class="pv"><h2 class="k">Services</h2>'+
S.map(function(s){
return '<a class="pb" href="#services-'+s[0]+'">'+
ph('apercu-'+s[0],'4/3')+
'<b><span>'+s[1]+'</span><span>→</span></b></a>';
}).join('')+
'</section><section class="pres"><p class="rv">'+T2+'</p>'+ph('presentation','4/5')+'</section>';
},

services:function(){
return ttl('Services')+S.map(function(s,i){
return '<section class="sv" id="s-'+s[0]+'"><div class="t rv"><div class="n">0'+(i+1)+'</div><h3>'+
s[1]+'</h3>'+s[2].map(function(t){return '<p>'+t+'</p>'}).join('')+
'</div><div class="g">'+s[3].map(function(g,j){
return ph(s[0]+'-'+(j+1),g[0],'sp'+g[1]);
}).join('')+ex(s[0],s[3].length)+'</div></section>';
}).join('');
},

about:function(){
return ttl('About')+'<section class="ab"><div class="tx rv"><p>'+T1+'</p><p>'+T2+'</p></div>'+ph('about','4/5')+'</section><div id="s-contact">'+P.contact()+'</div>';
},

contact:function(){
var i=CT.instagram;
var rows=[
['E-mail',CT.email,CT.email&&'mailto:'+encodeURIComponent(CT.email).replace(/%40/g,'@')],
['Téléphone',CT.phone,CT.phone&&'tel:'+CT.phone.replace(/[^\d+]/g,'')],
['Instagram',i,i&&(/^https:\/\/(www\.)?instagram\.com\//i.test(i)?i:'https://instagram.com/'+encodeURIComponent(i.replace(/^@/,'')))],
['WhatsApp',CT.whatsapp,CT.whatsapp&&'https://wa.me/'+CT.whatsapp.replace(/\D/g,'')]
];
return ttl('Contact')+'<section class="ct">'+rows.map(function(r){
return r[1]?'<a class="rv" target="_blank" rel="noopener noreferrer" href="'+esc(r[2])+'"><small>'+r[0]+'</small><span>'+esc(r[1])+'</span></a>':
'<div class="rv e"><small>'+r[0]+'</small><span>À renseigner</span></div>';
}).join('')+'</section>';
}
};

var lb=document.getElementById('lb'),L=[],li=0,op=null;

function nl(t){return t.replace(/\n/g,'<br>')}

function lbShow(i){
li=(i+L.length)%L.length;
var f=L[li],m=f.querySelector('img,video'),d=DET[f.dataset.slot]||{},s=m.getAttribute('src');
lb.querySelector('.med').innerHTML=m.tagName==='VIDEO'?
'<video src="'+esc(s)+'" controls autoplay loop playsinline></video>':
'<img src="'+esc(s)+'" alt="">';
lb.querySelector('aside').innerHTML=
'<small>Note de référence</small><p'+(d.ref?'':' style="opacity:.4"')+'>'+
(d.ref?nl(esc(d.ref)):'À renseigner')+'</p><small>Détails</small><p'+
(d.details?'':' style="opacity:.4"')+'>'+
(d.details?nl(esc(d.details)):'À renseigner')+'</p>';
lb.querySelectorAll('.pr,.nx').forEach(function(b){
b.style.display=L.length>1?'':'none';
});
}

function lbOpen(f){
L=[].filter.call(document.querySelectorAll('#app .ph'),function(x){
return x.querySelector('img,video')&&!x.closest('a,.hero,.pd');
});
op=f;
lbShow(L.indexOf(f));
lb.classList.add('on');
document.body.classList.add('lock');
lb.querySelector('.x').focus();
}

function lbClose(){
lb.classList.remove('on');
lb.querySelector('.med').innerHTML='';
document.body.classList.remove('lock');
if(op)op.focus();
}

document.addEventListener('click',function(e){
var f=e.target.closest('.ph');
if(f&&f.querySelector('img,video')&&!f.closest('a,.hero,.pd'))return lbOpen(f);
if(lb.classList.contains('on')){
if(e.target.closest('.x')||e.target===lb||e.target.classList.contains('med'))lbClose();
else if(e.target.closest('.pr'))lbShow(li-1);
else if(e.target.closest('.nx'))lbShow(li+1);
}
});

document.addEventListener('keydown',function(e){
if(lb.classList.contains('on')){
if(e.key==='Escape')lbClose();
if(e.key==='ArrowLeft')lbShow(li-1);
if(e.key==='ArrowRight')lbShow(li+1);
}else if(e.key==='Enter'&&e.target.classList&&e.target.classList.contains('ph')&&e.target.querySelector('img,video'))lbOpen(e.target);
});

document.addEventListener('click',function(e){
if(e.target.closest&&e.target.closest('[data-close],#cv'))cartOpen(false);
var fg=e.target.closest&&e.target.closest('.pd .ph');
if(fg){
var ar=fg.closest('.pd'),t=[].slice.call(ar.querySelectorAll('button.th'));
ar.classList.add('open');
if(t.length){var k=-1;t.forEach(function(x,j){if(x.classList.contains('on'))k=j});setPh(ar,t[(k+1)%t.length])}
return;
}
var b=e.target.closest&&e.target.closest('button');if(!b)return;
var d=b.dataset;
if(d.sz){
if(SEL[d.sz]===d.v)delete SEL[d.sz];else SEL[d.sz]=d.v;
b.parentNode.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',SEL[d.sz]===x.dataset.v)});
b.closest('article').querySelector('.add').textContent='Ajouter';
}else if(d.add){
var p=prod(d.add);if(!p)return;
if(p.sizes.length&&!SEL[p.id]){b.textContent='Choisissez une taille';return}
var z=SEL[p.id]||'',f=CART.filter(function(l){return l.id===p.id&&l.sz===z})[0];
if(f)f.q++;else CART.push({id:p.id,sz:z,q:1});
renderCart();
b.textContent='Ajouté ✓';
setTimeout(function(){b.textContent='Ajouter'},1200);
}else if(d.cat){
FILTER=d.cat;PAGE=0;
b.parentNode.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});
renderStore();
}else if(d.pg){
PAGE=Math.max(0,PAGE+(+d.pg));
renderStore();
document.getElementById('sg').scrollIntoView({behavior:'smooth',block:'start'});
}else if(d.th){
setPh(b.closest('article'),b);
}else if(d.qty){
var l=CART[+d.i];if(!l)return;
l.q=Math.min(99,l.q+(+d.qty));
if(l.q<1)CART.splice(+d.i,1);
renderCart();
}else if(d.clear){CART=[];renderCart()
}else if(d.cart){cartOpen(d.cart==='open')
}else if(d.rm){CART.splice(+d.rm,1);renderCart()}
});

var routeTimer=null,routeFirst=true,routeToken=0;

function route(){
var h=(location.hash||'#accueil').slice(1),i=h.indexOf('-');
var p=i<0?h:h.slice(0,i),sub=i<0?'':h.slice(i+1);
if(p==='contact'){p='about';sub='contact'}
if(!P[p]){p='accueil';sub=''}
var app=document.getElementById('app'),line=document.getElementById('kan-transition-line');
var token=++routeToken;
if(routeTimer){clearTimeout(routeTimer);routeTimer=null}

function renderPage(enter){
if(token!==routeToken)return;
document.title=({
accueil:'kanlab. – Studio créatif',
services:'Services – kanlab.',
store:'Le Marché – kanlab.',
about:'About & Contact – kanlab.',
contact:'Contact – kanlab.'
})[p];

app.innerHTML='<div class="pg'+(enter?' page-enter':'')+'">'+P[p]()+'</div>';
document.body.classList.toggle('on-store',p==='store');
renderCart();

document.querySelectorAll('#hd nav a').forEach(function(a){
a.classList.toggle('on',a.dataset.r===p);
});

var io=new IntersectionObserver(function(es){
es.forEach(function(e){
if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}
});
},{threshold:.1});

document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});

var vo=new IntersectionObserver(function(es){
es.forEach(function(e){
var v=e.target;
if(e.isIntersecting){
var pl=v.play();
if(pl&&pl.catch)pl.catch(function(){});
}else v.pause();
});
},{threshold:.25});

document.querySelectorAll('#app .ph video').forEach(function(v){vo.observe(v)});

document.querySelectorAll('#app .ph').forEach(function(f){
if(f.querySelector('img,video')&&!f.closest('a,.hero,.pd')){
f.tabIndex=0;
f.setAttribute('role','button');
f.setAttribute('aria-label','Agrandir');
}
});

var el=sub&&document.getElementById('s-'+sub);
setTimeout(function(){
if(token===routeToken){
el?el.scrollIntoView({behavior:'smooth'}):window.scrollTo(0,0);
}
},enter?120:60);
}

if(routeFirst||!app.querySelector('.pg')){
routeFirst=false;
renderPage(false);
return;
}

var current=app.querySelector('.pg');
if(current)current.classList.add('page-exit');
line.classList.remove('run');
void line.offsetWidth;
line.classList.add('run');
routeTimer=setTimeout(function(){
renderPage(true);
routeTimer=null;
},260);
}

function gf(n){
if(n&&n!=='Bricolage Grotesque'&&n!=='Josefin Sans'){
var l=document.createElement('link');
l.rel='stylesheet';
l.href='https://fonts.googleapis.com/css2?family='+encodeURIComponent(n).replace(/%20/g,'+')+'&display=swap';
document.head.appendChild(l);
}
}

FONT.titres=String(FONT.titres).replace(/[^\w ]/g,'');FONT.texte=String(FONT.texte).replace(/[^\w ]/g,'');gf(FONT.titres);
if(FONT.texte!==FONT.titres)gf(FONT.texte);
document.documentElement.style.setProperty('--fh',"'"+FONT.titres+"'");
document.documentElement.style.setProperty('--ft',"'"+FONT.texte+"'");
window.addEventListener('hashchange',route);
route();

// SCROLL PROGRESS
var progress=document.getElementById('kan-scroll-progress');
var scrollTick=false;

function updateScrollProgress(){
var root=document.documentElement,max=root.scrollHeight-root.clientHeight;
progress.style.transform='scaleX('+(max>0?root.scrollTop/max:0)+')';
scrollTick=false;
}

window.addEventListener('scroll',function(){
if(!scrollTick){
scrollTick=true;
requestAnimationFrame(updateScrollProgress);
}
},{passive:true});

window.addEventListener('resize',updateScrollProgress,{passive:true});
updateScrollProgress();

// PAPER PLANE CURSOR — pointe fixée sur le pointeur
(function(){
var plane=document.getElementById('kan-paperplane');

if(!plane||!window.matchMedia||
!window.matchMedia('(pointer:fine)').matches||
window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;

document.body.classList.add('kan-cursor-ready');

var x=-100,y=-100,px=-100,py=-100;
var angle=0,raf=0;

function move(e){
x=e.clientX;
y=e.clientY;
if(!raf)raf=requestAnimationFrame(draw);
}

function draw(){
var dx=x-px,dy=y-py;

if(Math.abs(dx)+Math.abs(dy)>1){
var target=Math.atan2(dy,dx)*180/Math.PI+45;
var diff=((target-angle+540)%360)-180;
angle+=diff*.35;
}

// La pointe SVG (42.2, 5.7) correspond à (33.4, 4.5) en pixels.
// Le transform-origin est exactement cette pointe : elle reste ancrée
// à la position réelle de la souris même pendant la rotation.
plane.style.transform=
'translate3d('+(x-33.4)+'px,'+(y-4.5)+'px,0) rotate('+angle+'deg)';

px=x;
py=y;
raf=0;
}

document.addEventListener('pointermove',function(e){
if(e.pointerType==='touch')return;
plane.classList.add('visible');
move(e);
},{passive:true});

document.addEventListener('pointerleave',function(){
plane.classList.remove('visible');
});

document.addEventListener('pointerover',function(e){
plane.classList.toggle(
'hover',
!!e.target.closest('a,button,[role="button"]')
);
});
})();

document.addEventListener('pointermove',function(e){
if(e.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var c=e.target.closest&&e.target.closest('.pb');
if(!c)return;
var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
c.style.transform='perspective(900px) rotateY('+x*8+'deg) rotateX('+-y*8+'deg)';
},{passive:true});
document.addEventListener('pointerout',function(e){
var c=e.target.closest&&e.target.closest('.pb');
if(c&&!c.contains(e.relatedTarget))c.style.transform='';
});
var intro=document.getElementById('intro');
document.body.classList.add('lock');

new MutationObserver(function(m,o){
if(intro.classList.contains('out')){
document.body.classList.remove('lock');
o.disconnect();
}
}).observe(intro,{attributes:true,attributeFilter:['class']});

var tx=0;

lb.addEventListener('touchstart',function(e){
tx=e.changedTouches[0].clientX;
},{passive:true});

lb.addEventListener('touchend',function(e){
var d=e.changedTouches[0].clientX-tx;
if(L.length>1&&Math.abs(d)>60)lbShow(li+(d<0?1:-1));
},{passive:true});

})();
