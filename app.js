const products = [
  {id:1,name:"The Signature Body Wave Wig",category:"Wigs",price:129.00,symbol:"♛",seller:"Sample Seller"},
  {id:2,name:"Silky Straight Bundle Set",category:"Bundles",price:89.00,symbol:"〰",seller:"Sample Seller"},
  {id:3,name:"Luxe Curly Clip-In Extensions",category:"Extensions",price:64.00,symbol:"✧",seller:"Sample Seller"},
  {id:4,name:"Hydrating Hair Care Set",category:"Hair Care",price:32.00,symbol:"❀",seller:"Sample Seller"},
  {id:5,name:"Everyday Styling Tool",category:"Tools",price:45.00,symbol:"◇",seller:"Sample Seller"},
  {id:6,name:"The Glam Wave Wig",category:"Wigs",price:149.00,symbol:"♕",seller:"Sample Seller"},
  {id:7,name:"Natural Texture Bundles",category:"Bundles",price:105.00,symbol:"〰",seller:"Sample Seller"},
  {id:8,name:"Curl Defining Care Duo",category:"Hair Care",price:28.00,symbol:"❀",seller:"Sample Seller"}
];
let activeFilter = "All";
let cart = JSON.parse(localStorage.getItem("krownCart") || "[]");
const $ = (s) => document.querySelector(s);
const money = n => "$" + n.toFixed(2);

function renderProducts(){
  const term = $("#searchInput").value.trim().toLowerCase();
  const shown = products.filter(p => (activeFilter === "All" || p.category === activeFilter) &&
    (p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)));
  $("#productGrid").innerHTML = shown.length ? shown.map(p => `
    <article class="product-card">
      <div class="product-visual"><span>${p.symbol}</span></div>
      <div class="product-info">
        <div class="product-category">${p.category.toUpperCase()}</div>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-meta"><strong>${money(p.price)}</strong><button class="add-button" data-add="${p.id}" type="button">Add to bag +</button></div>
      </div>
    </article>`).join("") : `<p>No matching products. Try another search.</p>`;
}
function saveCart(){localStorage.setItem("krownCart",JSON.stringify(cart));renderCart()}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();openCart()}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart()}
function renderCart(){
  const count=cart.reduce((n,x)=>n+x.qty,0);
  const total=cart.reduce((n,x)=>{const p=products.find(p=>p.id===x.id);return n+(p?p.price*x.qty:0)},0);
  $("#cartCount").textContent=count;$("#drawerCount").textContent=`(${count})`;$("#cartSubtotal").textContent=money(total);
  $("#cartItems").innerHTML=cart.length?cart.map(x=>{const p=products.find(p=>p.id===x.id);return `<div class="cart-line"><div><strong>${p.name}</strong><span>${money(p.price)} each</span><div class="qty-controls"><button data-qty="${p.id}" data-delta="-1" aria-label="Remove one">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Add one">+</button></div></div><b>${money(p.price*x.qty)}</b></div>`}).join(""):`<p class="empty-cart">Your bag is waiting for a little luxury.</p>`;
}
function openCart(){$("#cartDrawer").classList.add("open");$("#cartDrawer").setAttribute("aria-hidden","false");$("#cartBackdrop").classList.add("show")}
function closeCart(){$("#cartDrawer").classList.remove("open");$("#cartDrawer").setAttribute("aria-hidden","true");$("#cartBackdrop").classList.remove("show")}
function openModal(type){
  const seller=type==="seller";
  $("#modalEyebrow").textContent=seller?"SELL WITH KROWN BY K":"CORPORATE PARTNERSHIPS";
  $("#modalTitle").textContent=seller?"Apply to Sell With Us":"Let's Build a Partnership";
  $("#modalText").textContent=seller?"Tell us about your beauty business and the products you'd like to list. This preview form does not send or save your information.":"Tell us about your brand and the advertising opportunity you're interested in. This preview form does not send or save your information.";
  $("#formFeedback").textContent="";$("#modalBackdrop").classList.add("show");
}
function closeModal(){$("#modalBackdrop").classList.remove("show")}
$("#productGrid").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)addToCart(Number(b.dataset.add))});
$("#cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-qty]");if(b)changeQty(Number(b.dataset.qty),Number(b.dataset.delta))});
$("#filterRow").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
document.querySelectorAll(".category-tile").forEach(a=>a.addEventListener("click",()=>{activeFilter=a.dataset.category;document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));renderProducts()}));
$("#clearFilter").addEventListener("click",()=>{activeFilter="All";$("#searchInput").value="";document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("active",x.dataset.filter==="All"));renderProducts()});
$("#searchInput").addEventListener("input",renderProducts);
document.querySelectorAll(".cart-open").forEach(b=>b.addEventListener("click",openCart));
$("#closeCart").addEventListener("click",closeCart);$("#cartBackdrop").addEventListener("click",closeCart);
document.querySelectorAll("[data-open-modal]").forEach(b=>b.addEventListener("click",()=>openModal(b.dataset.openModal==="sellerModal"?"seller":"partner")));
$("#closeModal").addEventListener("click",closeModal);
$("#modalBackdrop").addEventListener("click",e=>{if(e.target===$("#modalBackdrop"))closeModal()});
$("#interestForm").addEventListener("submit",e=>{e.preventDefault();$("#formFeedback").textContent="Thanks! This is only a design preview. Connect a form service or backend before collecting applications."});
$("#accountButton").addEventListener("click",()=>alert("Customer accounts will be added when the website is connected to a secure backend."));
$("#checkoutButton").addEventListener("click",()=>alert("Checkout is not connected yet. This demo will not collect payment or place an order."));
$("#year").textContent=new Date().getFullYear();
renderProducts();renderCart();
