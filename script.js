// عدّل هذه المعلومات قبل نشر المتجر
const STORE_WHATSAPP = ""; // ضع رقم واتساب المتجر مع مفتاح الدولة، دون +
// ضع هنا مفتاح Web3Forms لتصلك الطلبات على بريدك (فارغ = واتساب)
const WEB3FORMS_KEY = "1cf7101d-378a-4c1d-b6bc-62ee1d551998";
const CURRENCY = "دج";
const products = [
 {id:5,name:"Gaara Hoodie",category:"هوديز",price:4000,image:"images/gaara-hoodie.jpg",sizes:["S","M","L","XL"]},
 {id:6,name:"Bloom In Silence Long Sleeve",category:"تيشيرتات",price:3000,image:"images/bloom-longsleeve.jpg",sizes:["S","M","L","XL"]},
 {id:7,name:"White Anime T-Shirt",category:"تيشيرتات",price:2600,image:"images/anime-tee.jpg",sizes:["S","M","L","XL"]},
 {id:8,name:"Baggy Dark Jeans",category:"سراويل",price:4500,image:"images/baggy-dark-jeans.jpg",sizes:["S","M","L","XL"]},
];
const $=id=>document.getElementById(id), find=id=>products.find(p=>p.id===id);
const load=k=>{try{const v=JSON.parse(localStorage.getItem(k));return Array.isArray(v)?v:[]}catch{return []}};
const save=()=>{try{localStorage.setItem("gz_cart",JSON.stringify(cart));localStorage.setItem("gz_wish",JSON.stringify(wish))}catch{}};
// only id, size and qty are stored: prices always come from the products list
let cart=load("gz_cart").filter(i=>i&&find(i.id)?.sizes.includes(i.size)&&Number.isInteger(i.qty)&&i.qty>0);
let wish=load("gz_wish").filter(find), filter="الكل", view="cart";
const money=n=>Number(n).toLocaleString("fr-DZ")+" "+CURRENCY;
const total=()=>cart.reduce((s,i)=>s+find(i.id).price*i.qty,0);
const shapes={"تيشيرتات":"M35 25L50 20Q60 30 70 20L85 25L105 50L90 62L82 52V130H38V52L30 62L15 50Z","سراويل":"M38 20H82L96 140H70L60 62L50 140H24Z","هوديز":"M42 35Q60 0 78 35L96 45L110 125L94 128L86 75V132H34V75L26 128L10 125L24 45Z"};
const art=p=>p.image?`<img src="${p.image}" alt="${p.name}" loading="lazy">`:`<svg viewBox="0 0 120 160" role="img" aria-label="${p.name}"><path fill="#101010" stroke="#B5B5B5" d="${shapes[p.category]||shapes["تيشيرتات"]}"/></svg>`;
const heart=p=>`<button class="heart ${wish.includes(p.id)?"active":""}" data-wish="${p.id}" aria-label="المفضلة" aria-pressed="${wish.includes(p.id)}">♥</button>`;
function renderProducts(f=filter){filter=f;
 $("products").innerHTML=products.filter(p=>f==="الكل"||p.category===f).map(p=>`<article class="product"><button class="productImage" data-view="${p.id}">${art(p)}</button>${heart(p)}<h3>${p.name}</h3><div class="meta"><span>${p.category}</span><b>${money(p.price)}</b></div><button class="full" data-view="${p.id}">اختر المقاس</button></article>`).join("");
 document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===f));}
function renderDrawer(){
 const rows=view==="cart"?cart.map((i,n)=>`<div class="row"><span>${find(i.id).name} (${i.size})<br>${money(find(i.id).price*i.qty)}</span><span><button data-q="${n}" data-d="1" aria-label="زيادة">+</button> ${i.qty} <button data-q="${n}" data-d="-1" aria-label="إنقاص">−</button> <button data-del="${n}">حذف</button></span></div>`):wish.map(id=>`<div class="row"><button data-view="${id}">${find(id).name}</button>${`<button data-wish="${id}">حذف</button>`}</div>`);
 $("drawer").innerHTML=`<button data-close aria-label="إغلاق">✕</button><h2>${view==="cart"?"سلة التسوق":"المفضلة"}</h2>${rows.join("")||"<p>لا توجد قطع بعد. اختر من المنتجات.</p>"}${view==="cart"&&cart.length?`<div class="total"><span>المجموع</span><strong>${money(total())}</strong></div><button class="primary full" id="checkoutBtn">إتمام الطلب</button>`:""}`;}
function update(){save();$("cartCount").textContent=cart.reduce((s,i)=>s+i.qty,0);$("wishCount").textContent=wish.length;renderDrawer();}
function openDrawer(v){view=v;renderDrawer();if(!$("drawer").open)$("drawer").showModal();}
function addToCart(id,size){const old=cart.find(i=>i.id===id&&i.size===size);old?old.qty++:cart.push({id,size,qty:1});update();openDrawer("cart");}
function showProduct(id){const p=find(id);$("drawer").close();
 $("detail").innerHTML=`<button data-close aria-label="إغلاق">✕</button><div class="productImage">${art(p)}</div><h2>${p.name}</h2><p>${p.category} — <b>${money(p.price)}</b></p><div class="sizes">${p.sizes.map(s=>`<button data-size="${s}" aria-pressed="false">${s}</button>`).join("")}</div><p class="note" role="alert"></p><button class="primary full" data-add="${id}">أضف إلى السلة</button>`;
 $("detail").showModal();}
document.addEventListener("click",e=>{
 const t=e.target.closest("button,a");if(!t)return;const d=t.dataset;
 if("close" in d)t.closest("dialog").close();
 else if(d.view)showProduct(+d.view);
 else if(d.wish){const id=+d.wish;wish=wish.includes(id)?wish.filter(x=>x!==id):[...wish,id];update();renderProducts();}
 else if(d.size){t.parentNode.querySelectorAll("button").forEach(b=>{b.classList.toggle("active",b===t);b.setAttribute("aria-pressed",b===t)});}
 else if(d.add){const s=$("detail").querySelector(".sizes .active");if(!s)return $("detail").querySelector(".note").textContent="اختر المقاس أولاً.";$("detail").close();addToCart(+d.add,s.dataset.size);}
 else if(d.q){const i=cart[d.q];i.qty+=+d.d;if(i.qty<1)cart.splice(d.q,1);update();}
 else if(d.del){cart.splice(d.del,1);update();}
 else if(d.filter)renderProducts(d.filter);
 else if(t.id==="allProducts")renderProducts("الكل");
 else if(t.id==="cartOpen")openDrawer("cart");
 else if(t.id==="wishOpen")openDrawer("wish");
 else if(t.id==="checkoutBtn"){$("drawer").close();$("checkout").showModal();}
 else if(t.id==="menuBtn")$("nav").classList.toggle("show");
 else if(t.hash){$("nav").classList.remove("show");const c=document.querySelector(".curtain");c.classList.remove("go");void c.offsetWidth;c.classList.add("go");}
});
$("orderForm").onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target)),note=t=>$("note").textContent=t;
 if(!cart.length)return note("السلة فارغة.");
 if(!/^(0|\+213)[567]\d{8}$/.test(f.phone.replace(/\s/g,"")))return note("أدخل رقماً صحيحاً، مثل 0551234567.");
 const msg=["طلب جديد من المتجر:",`الاسم: ${f.name}`,`الهاتف: ${f.phone}`,`الولاية: ${f.wilaya}`,`البلدية: ${f.city}`,`العنوان: ${f.address}`,"المنتجات:",...cart.map(i=>`${find(i.id).name} (${i.size}) × ${i.qty}`),"المجموع: "+money(total())].join("\n");
 if(!WEB3FORMS_KEY)return note("المتجر لا يستقبل الطلبات بعد.");
  const btn=e.target.querySelector(".primary"),form=e.target;btn.disabled=true;note("جارٍ إرسال الطلب…");
 fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:WEB3FORMS_KEY,subject:"طلب جديد — GENZY SHOP",message:msg})})
 .then(r=>r.json()).then(r=>{if(!r.success)throw 0;cart=[];update();form.reset();note("تم إرسال طلبك. سنتصل بك لتأكيده.");})
 .catch(()=>note("لم يتم إرسال الطلب. تحقق من الإنترنت وحاول مرة أخرى."))
 .finally(()=>btn.disabled=false);};
if(WEB3FORMS_KEY)$("orderForm").querySelector(".primary").textContent="تأكيد الطلب";
if(matchMedia("(prefers-reduced-motion:no-preference)").matches){
 const io=new IntersectionObserver(es=>es.forEach(x=>x.isIntersecting&&x.target.classList.add("in")));
 document.querySelectorAll("[data-r]").forEach(s=>{s.classList.add("reveal");io.observe(s)});
 addEventListener("scroll",()=>document.querySelector(".heroVisual").style.setProperty("--p",Math.min(scrollY*.04,12)+"px"),{passive:true});
 document.querySelectorAll(".primary").forEach(b=>{b.onpointermove=e=>{if(e.pointerType!=="mouse")return;const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.x-r.width/2)*.2}px,${(e.clientY-r.y-r.height/2)*.3}px)`};b.onpointerleave=()=>b.style.transform=""});
}
renderProducts();update();
