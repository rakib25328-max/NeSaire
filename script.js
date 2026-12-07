// IMPORTANT: Replace the example contact details below before publishing.
const CONFIG = {
  whatsappNumber: "8801787742120", // Bangladesh format: 8801XXXXXXXXX, no + sign
  facebookUrl: "https://www.facebook.com/",
  instagramUrl: "https://www.instagram.com/"
};

const products = [
  {id:1,category:"letters",en:"Handmade Letter",bn:"হ্যান্ডমেড চিঠি",descEn:"A heartfelt note, beautifully presented.",descBn:"সুন্দরভাবে সাজানো মনের কথা।",price:120,image:"https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=700&q=80",tagEn:"CUSTOM MADE",tagBn:"কাস্টম তৈরি"},
  {id:2,category:"letters",en:"Decorative Envelope",bn:"ডেকোরেটিভ খাম",descEn:"A lovely way to send your words.",descBn:"আপনার চিঠি পাঠানোর সুন্দর আয়োজন।",price:50,image:"https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=700&q=80",tagEn:"BESTSELLER",tagBn:"জনপ্রিয়"},
  {id:3,category:"gifts",en:"Nikah Nama Set",bn:"নিকাহ নামা সেট",descEn:"A keepsake for a meaningful day.",descBn:"বিশেষ দিনের জন্য স্মরণীয় আয়োজন।",price:650,image:"https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80",tagEn:"MADE TO ORDER",tagBn:"অর্ডার অনুযায়ী"},
  {id:4,category:"stationery",en:"Custom Stickers",bn:"কাস্টম স্টিকার",descEn:"Add a personal touch to your parcels.",descBn:"আপনার পার্সেলে যোগ করুন ব্যক্তিগত ছোঁয়া।",price:150,image:"https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=80",tagEn:"PERSONALIZED",tagBn:"নিজের পছন্দমতো"},
  {id:5,category:"gifts",en:"Custom Calendar",bn:"কাস্টম ক্যালেন্ডার",descEn:"Keep your favourite moments close.",descBn:"প্রিয় মুহূর্তগুলো রাখুন কাছে।",price:350,image:"https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=700&q=80",tagEn:"PERSONALIZED",tagBn:"নিজের পছন্দমতো"},
  {id:6,category:"gifts",en:"Gift Bag",bn:"গিফট ব্যাগ",descEn:"A thoughtful finish to your gift.",descBn:"উপহারের সুন্দর পরিপূর্ণতা।",price:220,image:"https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=80",tagEn:"GIFT FAVOURITE",tagBn:"উপহারের পছন্দ"}
];
let lang = "en";
let cart = [];
let activeCategory = "all";
const money = n => "৳" + n.toLocaleString("en-US");
const t = (en,bn) => lang === "en" ? en : bn;

function renderProducts(){
  const list = products.filter(p => activeCategory === "all" || p.category === activeCategory);
  document.getElementById("productGrid").innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${t(p.en,p.bn)}" loading="lazy" onerror="this.style.display='none';this.parentElement.style.background='linear-gradient(135deg,#e9ddd4,#c9b4a7)'"><span class="product-tag">${t(p.tagEn,p.tagBn)}</span></div>
      <div class="product-info"><div><h3>${t(p.en,p.bn)}</h3><p>${t(p.descEn,p.descBn)}</p><button class="add-button" onclick="addToCart(${p.id})">${t("＋ Add to bag","＋ ব্যাগে যোগ করুন")}</button></div><span class="product-price">${money(p.price)}</span></div>
    </article>`).join("");
}
function addToCart(id){const found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({id,qty:1});renderCart();openCart();}
function renderCart(){
  const count=cart.reduce((s,x)=>s+x.qty,0), total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
  document.getElementById("cartCount").textContent=count;document.getElementById("subtotal").textContent=money(total);
  document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><strong>${t(p.en,p.bn)}</strong><small>${money(p.price)} × ${x.qty}</small><div class="qty"><button onclick="changeQty(${p.id},-1)">−</button><span>${x.qty}</span><button onclick="changeQty(${p.id},1)">+</button></div></div><button class="remove" onclick="removeItem(${p.id})">${t("Remove","বাদ দিন")}</button></div>`}).join(""):`<div class="empty-cart">${t("Your bag is waiting for something lovely.","আপনার ব্যাগে এখনো কিছু যোগ করা হয়নি।")}</div>`;
}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(item)item.qty+=delta;cart=cart.filter(x=>x.qty>0);renderCart();}
function removeItem(id){cart=cart.filter(x=>x.id!==id);renderCart();}
function openCart(){document.getElementById("cartOverlay").classList.add("open");document.getElementById("cartOverlay").setAttribute("aria-hidden","false");}
function closeCart(){document.getElementById("cartOverlay").classList.remove("open");document.getElementById("cartOverlay").setAttribute("aria-hidden","true");}
function setLanguage(next){lang=next;document.body.classList.toggle("bn",lang==="bn");document.querySelectorAll("[data-en][data-bn]").forEach(el=>{const value=el.dataset[lang];if(value!==undefined){if(value.includes("<"))el.innerHTML=value;else el.textContent=value;}});document.getElementById("languageToggle").textContent=lang==="en"?"বাংলা":"English";renderProducts();renderCart();}
document.getElementById("languageToggle").addEventListener("click",()=>setLanguage(lang==="en"?"bn":"en"));
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
document.getElementById("openCart").addEventListener("click",openCart);
["closeCart","closeCartX"].forEach(id=>document.getElementById(id).addEventListener("click",closeCart));
document.getElementById("checkout").addEventListener("click",()=>{
  if(!cart.length){alert(t("Your bag is empty.","আপনার ব্যাগ খালি।"));return;}
  const lines=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `${t(p.en,p.bn)} × ${x.qty} — ${money(p.price*x.qty)}`;});
  const total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
  const message=t("Hello NeSaire! I would like to order:","আসসালামু আলাইকুম NeSaire! আমি অর্ডার করতে চাই:")+"\n"+lines.join("\n")+"\n"+t("Subtotal: ","সর্বমোট: ")+money(total)+"\n"+t("Please confirm availability and delivery charge.","পণ্যের প্রাপ্যতা ও ডেলিভারি চার্জ জানাবেন।");
  if(!/^8801\d{9}$/.test(CONFIG.whatsappNumber)){alert(t("Please add your NeSaire WhatsApp number in script.js first.","প্রথমে script.js ফাইলে NeSaire-এর WhatsApp নম্বর যোগ করুন।"));return;}
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`,"_blank","noopener");
});
document.getElementById("whatsappLink").href="#";document.getElementById("whatsappLink").addEventListener("click",e=>{if(!/^8801\d{9}$/.test(CONFIG.whatsappNumber)){e.preventDefault();alert("Add your WhatsApp number in script.js first.");}else e.currentTarget.href=`https://wa.me/${CONFIG.whatsappNumber}`;});
document.getElementById("facebookLink").href=CONFIG.facebookUrl;document.getElementById("instagramLink").href=CONFIG.instagramUrl;
document.getElementById("menuToggle").addEventListener("click",()=>document.body.classList.toggle("menu-open"));
document.querySelectorAll(".desktop-nav a").forEach(a=>a.addEventListener("click",()=>document.body.classList.remove("menu-open")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
