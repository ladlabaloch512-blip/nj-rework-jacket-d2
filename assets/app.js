/* NJ Rework Jacket - Design 2 store engine. State key prefix njd2_ (variant-isolated). */
(function(){
'use strict';
var K={set:'njd2_settings',prod:'njd2_products',cat:'njd2_categories',cart:'njd2_cart',wish:'njd2_wish',orders:'njd2_orders',msgs:'njd2_msgs',news:'njd2_news',last:'njd2_last_order'};
function ls(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var settings=Object.assign({},DEFAULT_SETTINGS,ls(K.set,{}));
settings.payments=Object.assign({},DEFAULT_SETTINGS.payments,settings.payments||{});
var products=ls(K.prod,null)||DEFAULT_PRODUCTS.slice();
var categories=ls(K.cat,null)||DEFAULT_CATEGORIES.slice();
var cart=ls(K.cart,[]);
var wish=ls(K.wish,[]);
function money(n){return 'PKR '+Number(n).toLocaleString('en-PK')}
function waNum(){return String(settings.whatsapp||'').replace(/\D/g,'')}
function waLink(text){return 'https://wa.me/'+waNum()+(text?('?text='+encodeURIComponent(text)):'')}
function catName(id){var c=categories.find(function(x){return x.id===id});return c?c.name:id}
function prod(id){return products.find(function(p){return p.id===id})}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
var ICON={
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
 heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7.5-4.9-10-9.3C.4 8.6 2.3 5 5.7 5c2 0 3.4 1.1 4.3 2.4h4C15 6.1 16.4 5 18.4 5c3.4 0 5.3 3.6 3.6 6.7C19.5 16.1 12 21 12 21z" transform="scale(.92) translate(1,0)"/></svg>',
 bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 8h14l-1.2 12.2a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3L5 8z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg>',
 menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
 wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.3.8-1.7 1.6-2.4 1.6-.6.1-1.4.2-4.7-1-4-1.6-6.5-5.6-6.7-5.9-.2-.3-1.6-2.1-1.6-4s.9-2.8 1.3-3.2c.3-.4.7-.5 1-.5h.7c.2 0 .5 0 .8.7l1 2.4c.1.2.1.4 0 .6l-.4.6-.5.5c-.2.2-.3.4-.1.7.1.3.7 1.2 1.6 1.9 1.1.9 2 1.2 2.3 1.3.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2.3 1.1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2z"/></svg>'};
function cartCount(){return cart.reduce(function(a,i){return a+i.qty},0)}
var RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var toastTimer=null;
function showToast(msg){var t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');if(toastTimer)clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove('show')},2400)}
function popBadge(){var b=document.getElementById('cart-badge');if(b){b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}}
function renderChrome(){
 var h=document.getElementById('site-header'),f=document.getElementById('site-footer');
 if(h){h.innerHTML=
  '<div class="announce"><span class="ann-full">'+esc(settings.announcement)+'</span><span class="ann-short">Premium Quality Jackets, Wholesale Supplier</span></div>'+
  '<header class="site"><div class="wrap header-row">'+
  '<a class="brand" href="index.html"><img src="assets/logo.jpg" alt="NJ Rework Jacket logo"><span><span class="bname">NJ Rework Jacket</span><br><span class="btag">Premium Quality Jackets</span></span></a>'+
  '<nav class="main" aria-label="Main"><a href="index.html">Home</a><a href="shop.html">Shop</a><a href="shop.html">Categories</a><a href="wholesale.html">Wholesale</a><a href="process.html">Our Process</a><a href="gallery.html">Gallery</a><a href="about.html">About</a><a href="contact.html">Contact</a></nav>'+
  '<div class="head-actions">'+
  '<button class="icon-btn" id="h-search" aria-label="Search jackets">'+ICON.search+'</button>'+
  '<a class="icon-btn wish-btn" href="wishlist.html" aria-label="Wishlist">'+ICON.heart+(wish.length?'<span class="count-badge" id="wish-badge">'+wish.length+'</span>':'')+'</a>'+
  '<a class="icon-btn" href="cart.html" aria-label="Cart">'+ICON.bag+(cartCount()?'<span class="count-badge" id="cart-badge">'+cartCount()+'</span>':'')+'</a>'+
  '<button class="icon-btn burger" id="h-burger" aria-label="Open menu">'+ICON.menu+'</button>'+
  '</div></div>'+
  '<div class="wrap search-row" id="search-row"><form class="search-form" id="search-form"><input type="search" name="q" placeholder="Search jackets, for example leather or bomber" aria-label="Search jackets"><button type="submit">Search</button></form></div>'+
  '</header>'+
  '<div class="drawer" id="drawer"><div class="scrim" id="drawer-scrim"></div><div class="panel"><div style="display:flex;align-items:center;padding:0 8px 0 20px"><strong style="font-family:var(--serif);font-size:19px">Menu</strong><button class="icon-btn dclose" id="drawer-close" aria-label="Close menu">&#10005;</button></div>'+
  '<a class="dlink" href="index.html">Home</a><a class="dlink" href="shop.html">Shop All Jackets</a>'+
  '<div class="dhead">Categories</div>'+categories.map(function(c){return '<a class="dlink" href="category.html?cat='+c.id+'">'+esc(c.name)+'</a>'}).join('')+
  '<div class="dhead">The House</div><a class="dlink" href="wholesale.html">Wholesale</a><a class="dlink" href="process.html">Our Process</a><a class="dlink" href="quality.html">Quality &amp; Materials</a><a class="dlink" href="gallery.html">Gallery</a><a class="dlink" href="about.html">About</a>'+
  '<div class="dhead">Help</div><a class="dlink" href="size-guide.html">Size Guide</a><a class="dlink" href="care-guide.html">Jacket Care Guide</a><a class="dlink" href="faq.html">FAQ</a><a class="dlink" href="contact.html">Contact</a><a class="dlink" href="wishlist.html">Wishlist</a><a class="dlink" href="cart.html">Cart</a>'+
  '</div></div>';
  var d=document.getElementById('drawer');
  document.getElementById('h-burger').addEventListener('click',function(){d.classList.add('open')});
  document.getElementById('drawer-close').addEventListener('click',function(){d.classList.remove('open')});
  document.getElementById('drawer-scrim').addEventListener('click',function(){d.classList.remove('open')});
  d.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){d.classList.remove('open')})});
  document.getElementById('h-search').addEventListener('click',function(){var r=document.getElementById('search-row');r.classList.toggle('open');if(r.classList.contains('open'))r.querySelector('input').focus()});
  document.getElementById('search-form').addEventListener('submit',function(e){e.preventDefault();var q=this.q.value.trim();location.href='shop.html'+(q?('?q='+encodeURIComponent(q)):'')});
  var hs=h.querySelector('header.site');
  window.addEventListener('scroll',function(){if(hs)hs.classList.toggle('scrolled',window.scrollY>8)},{passive:true});
  var curPage=(location.pathname.split('/').pop()||'index.html');
  var curDone=false;
  h.querySelectorAll('nav.main a').forEach(function(a){if(!curDone&&a.getAttribute('href')===curPage){a.classList.add('cur');curDone=true}});
 }
 if(f){var pays=[];if(settings.payments.cod&&settings.payments.cod.on)pays.push('Cash on Delivery');if(settings.payments.bank&&settings.payments.bank.on)pays.push('Bank Transfer');if(settings.payments.whatsappOrder&&settings.payments.whatsappOrder.on)pays.push('Order via WhatsApp');
  f.innerHTML='<footer class="site"><div class="wrap"><div class="foot-main">'+
  '<div><h3>NJ Rework Jacket</h3><p class="muted" style="max-width:40ch">Wholesale supplier of premium quality jackets. Genuine leather, durable and strong construction, premium polyester, top quality finishing.</p>'+
  '<form class="news-form" id="news-form"><input type="email" required placeholder="Your email for catalogue updates" aria-label="Email for updates"><button type="submit">Join</button></form><p class="small" id="news-msg" style="margin-top:8px"></p></div>'+
  '<div><h3>Shop</h3>'+categories.map(function(c){return '<a class="fl" href="category.html?cat='+c.id+'">'+esc(c.name)+'</a>'}).join('')+'<a class="fl" href="shop.html">All Jackets</a><a class="fl" href="wholesale.html">Wholesale</a></div>'+
  '<div><h3>Help and Contact</h3><a class="fl" href="size-guide.html">Size Guide</a><a class="fl" href="care-guide.html">Jacket Care Guide</a><a class="fl" href="faq.html">FAQ</a><a class="fl" href="contact.html">Contact</a><a class="fl" href="'+waLink('Hello NJ Rework Jacket, I have a wholesale enquiry.')+'" target="_blank" rel="noopener">WhatsApp: '+esc(settings.whatsapp)+'</a><span class="fl" style="display:block;color:var(--muted);padding:9px 0">Email: '+(settings.email?esc(settings.email):'to be confirmed')+'</span>'+(pays.length?'<span class="fl" style="display:block;color:var(--muted);padding:9px 0">Payment: '+pays.join(', ')+'</span>':'')+'</div>'+
  '</div><div class="foot-bar"><span>Crafted by ABIZ Global Services</span><span><a href="privacy.html" style="color:var(--faint)">Privacy</a> &nbsp; <a href="terms.html" style="color:var(--faint)">Terms</a> &nbsp; <a href="admin.html" style="color:var(--faint)">Admin</a></span></div></div></footer>'+
  (document.body.getAttribute('data-page')==='admin'?'':'<a class="wa-float" href="'+waLink('Hello NJ Rework Jacket, I have a wholesale enquiry.')+'" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">'+ICON.wa+'</a>')+
  '<button class="to-top" id="to-top" aria-label="Back to top">&#8593;</button>';
  var wf=f.querySelector('.wa-float'),footEl=f.querySelector('footer.site');
  if(wf&&footEl&&'IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(en){wf.classList.toggle('away',en.isIntersecting)})},{rootMargin:'0px 0px -8px 0px'}).observe(footEl)}
  var tt=document.getElementById('to-top');
  window.addEventListener('scroll',function(){tt.classList.toggle('show',window.scrollY>600)},{passive:true});
  tt.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
  document.getElementById('news-form').addEventListener('submit',function(e){e.preventDefault();var em=this.querySelector('input').value;var n=ls(K.news,[]);n.push({email:em,at:Date.now()});sv(K.news,n);var nm=document.getElementById('news-msg');nm.textContent='Thank you, you are on the list.';nm.classList.remove('show');void nm.offsetWidth;nm.classList.add('show');var nb=this.querySelector('button');var nt=nb.textContent;nb.textContent='Joined';nb.disabled=true;setTimeout(function(){nb.textContent=nt;nb.disabled=false},1400);this.reset()});
 }
}
function cardHTML(p){
 var saved=wish.indexOf(p.id)>-1, oos=p.stock==='Out of Stock';
 return '<article class="card"><div class="pic"><a href="product.html?id='+p.id+'" aria-label="'+esc(p.name)+'"><img src="'+p.images[0]+'" alt="'+esc(p.name)+'" loading="lazy"></a>'+
 '<button class="heart'+(saved?' saved':'')+'" data-wish="'+p.id+'" aria-label="Save '+esc(p.name)+' to wishlist">'+(saved?'&#9829;':'&#9825;')+'</button>'+
 (oos?'<span class="oos">Out of Stock</span>':'')+'</div>'+
 '<div class="meta"><span class="cat">'+esc(catName(p.category))+', '+esc(p.material)+'</span>'+
 '<h3><a href="product.html?id='+p.id+'">'+esc(p.name)+'</a></h3>'+
 '<div class="price">'+money(p.price)+'</div>'+
 '<div class="stock"><i></i>'+(p.stock==='Low Stock'?'<span style="color:#d08a2d">Low stock</span>':p.stock)+'</div>'+
 (oos?'<button class="btn add" disabled>Out of Stock</button>':'<button class="btn add" data-add="'+p.id+'">Add to Cart</button>')+
 '</div></article>';
}
function bindCards(root){
 root.querySelectorAll('[data-add]').forEach(function(b){b.addEventListener('click',function(){addToCart(b.getAttribute('data-add'),'M',1);b.textContent='Added to Cart';b.classList.add('added');setTimeout(function(){b.textContent='Add to Cart';b.classList.remove('added')},1400)})});
 root.querySelectorAll('[data-wish]').forEach(function(b){b.addEventListener('click',function(){toggleWish(b.getAttribute('data-wish'))})});
}
function toggleWish(id){var i=wish.indexOf(id);if(i>-1)wish.splice(i,1);else wish.push(id);sv(K.wish,wish);renderChrome();initPage();document.querySelectorAll('[data-wish="'+id+'"]').forEach(function(x){x.classList.add('pop')});var pw=document.getElementById('pd-wish');if(pw){pw.classList.remove('pop');void pw.offsetWidth;pw.classList.add('pop')}}
function addToCart(id,size,qty){var ex=cart.find(function(i){return i.id===id&&i.size===size});if(ex)ex.qty+=qty;else cart.push({id:id,size:size,qty:qty});sv(K.cart,cart);renderChrome();popBadge();var p=prod(id);showToast('Added to cart: '+(p?p.name:'Jacket'));}
function gridInto(el,list){if(!el)return;el.innerHTML=list.length?list.map(cardHTML).join(''):'<div class="empty"><h2>Nothing here yet</h2><p>No jackets match. Try another category or search.</p><a class="btn" href="shop.html">Browse All Jackets</a></div>';bindCards(el)}
/* slider */
var slideTimer=null;
function initSlider(){
 var slides=[].slice.call(document.querySelectorAll('.slide'));if(!slides.length)return;
 var idx=0,dots=document.querySelectorAll('.hero-dots button');
 function show(n){idx=(n+slides.length)%slides.length;slides.forEach(function(s,i){s.classList.toggle('active',i===idx)});dots.forEach(function(d,i){d.classList.toggle('on',i===idx)})}
 var prev=document.getElementById('hero-prev'),next=document.getElementById('hero-next');
 if(prev)prev.addEventListener('click',function(){show(idx-1);restart()});
 if(next)next.addEventListener('click',function(){show(idx+1);restart()});
 dots.forEach(function(d,i){d.addEventListener('click',function(){show(i);restart()})});
 var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 function restart(){if(slideTimer)clearInterval(slideTimer);if(!reduced)slideTimer=setInterval(function(){show(idx+1)},6000)}
 restart();
}
/* page inits */
function initHome(){
 var s=document.getElementById('hero-slides');
 if(s){s.innerHTML=DEFAULT_SLIDES.map(function(sl,i){var tag=i===0?'h1':'div';return '<div class="slide'+(i===0?' active':'')+'"><img src="'+sl.image+'" alt="'+esc(sl.headline)+'"><div class="scrim"></div><div class="caption"><'+tag+' class="slide-title">'+esc(sl.headline)+'</'+tag+'><p>'+esc(sl.line)+'</p><a class="btn" href="'+sl.ctaLink+'">'+esc(sl.ctaText)+'</a></div></div>'}).join('')+
 '<div class="hero-dots">'+DEFAULT_SLIDES.map(function(_,i){return '<button class="'+(i===0?'on':'')+'" aria-label="Go to slide '+(i+1)+'"><span></span></button>'}).join('')+'</div>'+
 '<div class="hero-nav"><button id="hero-prev" aria-label="Previous slide">&#8249;</button><button id="hero-next" aria-label="Next slide">&#8250;</button></div>';
 initSlider();}
 var cl=document.getElementById('cat-list');
 if(cl){cl.innerHTML=categories.map(function(c){return '<a class="cat-row" href="category.html?cat='+c.id+'"><span class="cat-pic"><img src="'+c.image+'" alt="'+esc(c.name)+'"></span><span><h3>'+esc(c.name)+'</h3><p>'+esc(c.description)+'</p></span><span class="go" aria-hidden="true">&#8594;</span></a>'}).join('')}
 var fb=document.getElementById('feat-big'),fs=document.getElementById('feat-side');
 var feat=products.filter(function(p){return p.isFeatured});
 if(fb&&feat.length){fb.innerHTML=cardHTML(feat[0]);bindCards(fb)}
 if(fs){gridInto(fs,feat.slice(1,5))}
 var g=document.getElementById('home-gallery');
 if(g){g.innerHTML=[2,9,17,21].map(function(n){var p=products[n-1];return '<figure><a href="product.html?id='+p.id+'"><img src="'+p.images[0]+'" alt="'+esc(p.name)+'"></a><figcaption>'+esc(p.name)+'</figcaption></figure>'}).join('')}
}
function shopList(base){
 var q=(new URLSearchParams(location.search)).get('q')||'';
 var list=base.slice();
 if(q)list=list.filter(function(p){return (p.name+' '+catName(p.category)+' '+p.material).toLowerCase().indexOf(q.toLowerCase())>-1});
 var fc=document.getElementById('f-cat'),fm=document.getElementById('f-mat'),fs=document.getElementById('f-size'),fp=document.getElementById('f-price'),so=document.getElementById('sort');
 function apply(){
  var out=list.filter(function(p){
   if(fc&&fc.value&&p.category!==fc.value)return false;
   if(fm&&fm.value&&p.material!==fm.value)return false;
   if(fs&&fs.value&&p.sizes.indexOf(fs.value)<0)return false;
   if(fp&&fp.value){var r=fp.value.split('-');if(p.price<+r[0]||p.price>+r[1])return false}
   return true});
  if(so){if(so.value==='low')out.sort(function(a,b){return a.price-b.price});if(so.value==='high')out.sort(function(a,b){return b.price-a.price});if(so.value==='name')out.sort(function(a,b){return a.name.localeCompare(b.name)})}
  var c=document.getElementById('result-count');if(c)c.textContent=out.length+' jackets';
  gridInto(document.getElementById('shop-grid'),out);
 }
 [fc,fm,fs,fp,so].forEach(function(el){if(el)el.addEventListener('change',apply)});
 var ft=document.getElementById('filters-toggle'),fbod=document.getElementById('filters-body');
 if(ft&&fbod)ft.addEventListener('click',function(){var open=fbod.classList.toggle('open');ft.setAttribute('aria-expanded',open?'true':'false')});
 var qi=document.getElementById('shop-q');if(qi&&q)qi.value=q;
 apply();
}
function initCategory(){
 var id=(new URLSearchParams(location.search)).get('cat')||categories[0].id;
 var c=categories.find(function(x){return x.id===id})||categories[0];
 document.title=c.name+' - NJ Rework Jacket';
 var t=document.getElementById('cat-title');if(t)t.textContent=c.name;
 var d=document.getElementById('cat-desc');if(d)d.textContent=c.description;
 var b=document.getElementById('cat-banner');if(b){b.src=c.banner;b.alt=c.name}
 shopList(products.filter(function(p){return p.category===c.id}));
}
function initProduct(){
 var id=(new URLSearchParams(location.search)).get('id')||products[0].id;
 var p=prod(id)||products[0];
 document.title=p.name+' - NJ Rework Jacket';
 var main=document.getElementById('pd-main');if(!main)return;
 main.src=p.images[0];main.alt=p.name;
 var th=document.getElementById('pd-thumbs');
 th.innerHTML=p.images.map(function(im,i){return '<img src="'+im+'" alt="'+esc(p.name)+' view '+(i+1)+'" class="'+(i===0?'sel':'')+'" data-th="'+i+'">'}).join('');
 th.querySelectorAll('img').forEach(function(im){im.addEventListener('click',function(){var src=p.images[+im.getAttribute('data-th')];th.querySelectorAll('img').forEach(function(x){x.classList.remove('sel')});im.classList.add('sel');if(RM){main.src=src;return}main.style.opacity='0';setTimeout(function(){main.src=src;main.style.opacity='1'},180)})});
 document.getElementById('pd-cat').textContent=catName(p.category)+', '+p.material;
 document.getElementById('pd-name').textContent=p.name;
 document.getElementById('pd-sku').textContent='SKU: '+p.sku+' | Colour: '+p.color;
 document.getElementById('pd-price').textContent=money(p.price);
 document.getElementById('pd-stock').innerHTML='<span class="stock"><i></i>'+p.stock+'</span>';
 document.getElementById('pd-desc').textContent=p.description;
 var sizeSel=document.getElementById('pd-size');sizeSel.innerHTML=p.sizes.map(function(s){return '<option>'+s+'</option>'}).join('');
 var oos=p.stock==='Out of Stock';
 var add=document.getElementById('pd-add');if(oos){add.disabled=true;add.textContent='Out of Stock'}
 add.addEventListener('click',function(){addToCart(p.id,sizeSel.value,+document.getElementById('pd-qty').value||1);add.textContent='Added to Cart';add.classList.add('added');setTimeout(function(){if(!oos)add.textContent='Add to Cart';add.classList.remove('added')},1400)});
 var w=document.getElementById('pd-wa');
 var msg='Hello NJ Rework Jacket, I am enquiring about '+p.name+' ('+p.sku+'), '+money(p.price)+'.';
 w.href=waLink(msg);
 var wv=document.getElementById('pd-wish');wv.addEventListener('click',function(){toggleWish(p.id)});
 var rel=products.filter(function(x){return x.category===p.category&&x.id!==p.id}).slice(0,4);
 gridInto(document.getElementById('pd-related'),rel);
}
function cartRowsHTML(){
 if(!cart.length)return '';
 return '<div class="tbl-wrap"><table><thead><tr><th>Jacket</th><th>Size</th><th>Price</th><th>Qty</th><th>Total</th><th></th></tr></thead><tbody>'+
 cart.map(function(i,ix){var p=prod(i.id);if(!p)return '';return '<tr><td><div style="display:flex;gap:12px;align-items:center"><img src="'+p.images[0]+'" alt="'+esc(p.name)+'"><span>'+esc(p.name)+'<br><span class="small">'+p.sku+'</span></span></div></td><td>'+i.size+'</td><td>'+money(p.price)+'</td><td><button class="qty-btn" data-dec="'+ix+'" aria-label="Decrease quantity">-</button> '+i.qty+' <button class="qty-btn" data-inc="'+ix+'" aria-label="Increase quantity">+</button></td><td>'+money(p.price*i.qty)+'</td><td><button class="tlink" data-rem="'+ix+'">Remove</button></td></tr>'}).join('')+'</tbody></table></div>';
}
function cartTotal(){return cart.reduce(function(a,i){var p=prod(i.id);return a+(p?p.price*i.qty:0)},0)}
function bindCartRows(root){
 function refresh(ix){initPage();var inc=document.querySelector('[data-inc="'+ix+'"]');if(inc){var td=inc.closest('td');if(td)td.classList.add('flash')}var tot=document.querySelector('.summary .total');if(tot)tot.classList.add('flash')}
 function removeRow(b,ix){var tr=b.closest('tr');if(tr&&!RM){tr.classList.add('row-out');setTimeout(function(){cart.splice(ix,1);sv(K.cart,cart);initPage()},240)}else{cart.splice(ix,1);sv(K.cart,cart);initPage()}}
 root.querySelectorAll('[data-inc]').forEach(function(b){b.addEventListener('click',function(){var ix=+b.getAttribute('data-inc');cart[ix].qty++;sv(K.cart,cart);refresh(ix)})});
 root.querySelectorAll('[data-dec]').forEach(function(b){b.addEventListener('click',function(){var ix=+b.getAttribute('data-dec');if(cart[ix].qty<=1){removeRow(b,ix);return}cart[ix].qty--;sv(K.cart,cart);refresh(ix)})});
 root.querySelectorAll('[data-rem]').forEach(function(b){b.addEventListener('click',function(){removeRow(b,+b.getAttribute('data-rem'))})});
}
function initCart(){
 var el=document.getElementById('cart-body');if(!el)return;
 if(!cart.length){el.innerHTML='<div class="empty"><h2>Your cart is empty</h2><p>Add jackets from the shop and they will appear here, ready for checkout.</p><a class="btn" href="shop.html">Browse Jackets</a></div>';return}
 el.innerHTML=cartRowsHTML()+'<div class="summary" style="max-width:440px;margin-top:26px"><div class="total"><span>Total</span><span>'+money(cartTotal())+'</span></div><p class="small" style="margin:10px 0 16px">'+esc(settings.deliveryNote)+'</p><a class="btn" href="checkout.html" style="width:100%">Go to Checkout</a></div>';
 bindCartRows(el);
}
function initCheckout(){
 var el=document.getElementById('co-body');if(!el)return;
 if(!cart.length){el.innerHTML='<div class="empty"><h2>Nothing to check out</h2><p>Your cart is empty. Add jackets first, then come back to checkout.</p><a class="btn" href="shop.html">Browse Jackets</a></div>';return}
 var sum=document.getElementById('co-summary');
 sum.innerHTML=cart.map(function(i){var p=prod(i.id);return '<div class="line"><span>'+esc(p.name)+' ('+i.size+') x '+i.qty+'</span><span>'+money(p.price*i.qty)+'</span></div>'}).join('')+'<div class="total"><span>Total</span><span>'+money(cartTotal())+'</span></div><p class="small" style="margin-top:8px">'+esc(settings.deliveryNote)+'</p>';
 var pays=document.getElementById('pay-options');var html='';
 if(settings.payments.cod.on)html+='<label class="pay-row"><input type="radio" name="pay" value="cod" checked><span><strong>Cash on Delivery</strong><p>'+esc(settings.payments.cod.note||'Pay in cash when your order arrives.')+'</p></span></label>';
 if(settings.payments.bank.on)html+='<label class="pay-row"><input type="radio" name="pay" value="bank"><span><strong>Bank Transfer</strong><p>Transfer to the bank details shown, then upload your receipt.</p></span></label><div class="bank-panel" id="bank-panel"><p class="small">Dummy placeholder details, replaceable by the store in Admin. These are not verified client banking details.</p><p style="margin-top:10px">Bank: '+esc(settings.bankName)+'<br>Account Title: '+esc(settings.accountTitle)+'<br>Account Number: <strong id="acc-num">'+esc(settings.accountNumber)+'</strong><br>IBAN: '+esc(settings.iban)+'</p><div class="copyrow" style="margin-top:12px"><button type="button" class="btn" id="copy-acc" style="min-height:48px;padding:10px 22px">Copy Account Number</button><span class="small" id="copy-msg"></span></div><label style="display:block;margin-top:18px;color:var(--muted)">Upload payment receipt<input type="file" id="receipt" accept="image/*,.pdf" style="margin-top:8px;color:var(--ink)"><span class="receipt-name" id="receipt-name"></span></label></div>';
 if(settings.payments.whatsappOrder.on)html+='<label class="pay-row"><input type="radio" name="pay" value="wa"><span><strong>Order via WhatsApp</strong><p>We open WhatsApp with your full order written out, ready to send.</p></span></label>';
 pays.innerHTML=html||'<p class="muted">No payment option is switched on. Please contact us on WhatsApp.</p>';
 pays.querySelectorAll('input[name=pay]').forEach(function(r){r.addEventListener('change',function(){var bp=document.getElementById('bank-panel');if(bp)bp.classList.toggle('show',pays.querySelector('input[name=pay]:checked').value==='bank')})});
 var cb=document.getElementById('copy-acc');
 if(cb)cb.addEventListener('click',function(){var t=settings.accountNumber;if(navigator.clipboard)navigator.clipboard.writeText(t);var m=document.getElementById('copy-msg');m.textContent='Copied: '+t;m.classList.remove('show');void m.offsetWidth;m.classList.add('show');cb.textContent='Copied';setTimeout(function(){cb.textContent='Copy Account Number'},1400)});
 var rf2=document.getElementById('receipt');
 if(rf2)rf2.addEventListener('change',function(){var rn=document.getElementById('receipt-name');if(rn&&rf2.files&&rf2.files[0]){rn.textContent='Receipt attached: '+rf2.files[0].name;rn.classList.remove('show');void rn.offsetWidth;rn.classList.add('show')}});
 document.getElementById('co-form').addEventListener('submit',function(e){
  e.preventDefault();
  var sb=this.querySelector('button[type=submit]');if(sb){sb.disabled=true;sb.textContent='Placing Your Order…'}
  var fd=new FormData(this);
  var pay=(pays.querySelector('input[name=pay]:checked')||{}).value||'cod';
  var num='NJ-'+new Date().toISOString().slice(0,10).replace(/-/g,'')+'-'+Math.floor(1000+Math.random()*9000);
  var receipt='';var rf=document.getElementById('receipt');if(rf&&rf.files&&rf.files[0])receipt=rf.files[0].name;
  var order={number:num,name:fd.get('name'),phone:fd.get('phone'),city:fd.get('city'),address:fd.get('address'),note:fd.get('note')||'',items:cart.slice(),total:cartTotal(),payment:pay==='cod'?'Cash on Delivery':pay==='bank'?'Bank Transfer':'Order via WhatsApp',receipt:receipt,status:'New',at:Date.now()};
  var orders=ls(K.orders,[]);orders.push(order);sv(K.orders,orders);sv(K.last,order);
  if(pay==='wa'){var lines=order.items.map(function(i){var p=prod(i.id);return p.name+' ('+p.sku+'), Size '+i.size+', Qty '+i.qty+', '+money(p.price*i.qty)}).join('\n');var msg='Hello NJ Rework Jacket, my order '+num+'\nName: '+order.name+'\nCity: '+order.city+'\n'+lines+'\nTotal: '+money(order.total);cart=[];sv(K.cart,cart);window.open(waLink(msg),'_blank');location.href='thank-you.html';return}
  cart=[];sv(K.cart,cart);location.href='thank-you.html';
 });
}
function initThankYou(){
 var o=ls(K.last,null);var el=document.getElementById('ty-body');if(!el)return;
 if(!o){el.innerHTML='<div class="empty"><h1>No recent order</h1><p>When you place an order, its confirmation will appear here.</p><a class="btn" href="shop.html">Browse Jackets</a></div>';return}
 el.innerHTML='<h1 style="margin-bottom:10px">Thank You, '+esc(o.name||'')+'</h1><p class="lede">Your order <strong style="color:var(--gold)">'+o.number+'</strong> is received. Payment: '+esc(o.payment)+'. Total: '+money(o.total)+'.</p><p class="muted" style="margin-top:14px;max-width:60ch">What happens next: we reply to confirm your order details, including delivery charges and times, before anything is finalised. '+(o.receipt?('Receipt received: '+esc(o.receipt)+'.'):'')+'</p><div style="margin-top:26px"><a class="btn" href="shop.html">Continue Shopping</a></div>';
}
function initWishlist(){
 var el=document.getElementById('wish-grid');if(!el)return;
 var list=products.filter(function(p){return wish.indexOf(p.id)>-1});
 if(!list.length){el.innerHTML='<div class="empty"><h2>Your wishlist is empty</h2><p>Tap the heart on any jacket to save it here.</p><a class="btn" href="shop.html">Browse Jackets</a></div>';return}
 gridInto(el,list);
}
function initFaq(){
 document.querySelectorAll('.faq-item button').forEach(function(b){b.setAttribute('aria-expanded','false');b.addEventListener('click',function(){var open=b.parentElement.classList.toggle('open');b.setAttribute('aria-expanded',open?'true':'false')})});
}
function initGallery(){
 var sel=document.getElementById('gal-cat'),grid=document.getElementById('gal-grid');if(!grid)return;
 function draw(){var f=sel?sel.value:'';var items=DEFAULT_GALLERY.filter(function(g){return !f||g.category===f});grid.innerHTML=items.map(function(g){return '<figure><img src="'+g.image+'" alt="'+esc(g.caption)+'" data-full="'+g.image+'" data-cap="'+esc(g.caption)+'" style="cursor:pointer"><figcaption>'+esc(g.caption)+'</figcaption></figure>'}).join('');
  grid.querySelectorAll('img').forEach(function(im){im.addEventListener('click',function(){var lb=document.getElementById('lightbox');lb.querySelector('img').src=im.getAttribute('data-full');lb.querySelector('p').textContent=im.getAttribute('data-cap');lb.classList.add('open')})});}
 if(sel)sel.addEventListener('change',draw);draw();
 var lb=document.getElementById('lightbox');if(lb)lb.querySelector('button').addEventListener('click',function(){lb.classList.remove('open')});
}
function initContact(){
 var f=document.getElementById('contact-form');if(!f)return;
 document.getElementById('c-wa').innerHTML='WhatsApp: <a href="'+waLink('Hello NJ Rework Jacket, I have a wholesale enquiry.')+'" target="_blank" rel="noopener">'+esc(settings.whatsapp)+'</a>';
 document.getElementById('c-email').textContent='Email: '+(settings.email||'to be confirmed');
 f.addEventListener('submit',function(e){e.preventDefault();var btn=f.querySelector('button[type=submit]');var bt=btn?btn.textContent:'';if(btn){btn.disabled=true;btn.textContent='Sending…'}var fd=new FormData(f);var m=ls(K.msgs,[]);m.push({name:fd.get('name'),email:fd.get('email'),phone:fd.get('phone'),message:fd.get('message'),at:Date.now()});sv(K.msgs,m);var cd=document.getElementById('c-done');cd.textContent='Thank you, your message is saved. We reply to confirm the details of your enquiry.';cd.classList.remove('show');void cd.offsetWidth;cd.classList.add('show');f.reset();if(btn)setTimeout(function(){btn.disabled=false;btn.textContent=bt},900)});
}
function initPage(){
 var pg=document.body.getAttribute('data-page');
 if(pg==='home')initHome();
 if(pg==='shop')shopList(products);
 if(pg==='category')initCategory();
 if(pg==='product')initProduct();
 if(pg==='cart')initCart();
 if(pg==='checkout')initCheckout();
 if(pg==='thankyou')initThankYou();
 if(pg==='wishlist')initWishlist();
 if(pg==='faq')initFaq();
 if(pg==='gallery')initGallery();
 if(pg==='contact')initContact();
}
window.NJD2={settings:settings,products:products,categories:categories,K:K,ls:ls,sv:sv,money:money,toast:showToast};
document.addEventListener('DOMContentLoaded',function(){renderChrome();initPage();
 /* Round 2: section entrances. Progressive enhancement only - without this
    observer (or under reduced motion) every section is simply visible. */
 if(!RM&&'IntersectionObserver' in window){
  var secs=document.querySelectorAll('main section');
  if(secs.length){
   document.documentElement.classList.add('rv');
   var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('inview');io.unobserve(en.target)}})},{threshold:0,rootMargin:'0px 0px -8% 0px'});
   secs.forEach(function(s){io.observe(s)});
   setTimeout(function(){secs.forEach(function(s){if(s.getBoundingClientRect().top<window.innerHeight)s.classList.add('inview')})},2500);
  }
 }
});
})();
