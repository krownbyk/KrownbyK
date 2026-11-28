
const products = [
  {id:1,name:"The Signature Body Wave Wig",category:"Wigs",price:129,symbol:"♛",seller:"Sample Seller"},
  {id:2,name:"Silky Straight Bundle Set",category:"Bundles",price:89,symbol:"〰",seller:"Sample Seller"},
  {id:3,name:"Luxe Curly Clip-In Extensions",category:"Extensions",price:64,symbol:"✧",seller:"Sample Seller"},
  {id:4,name:"Hydrating Hair Care Set",category:"Hair Care",price:32,symbol:"❀",seller:"Sample Seller"},
  {id:5,name:"Everyday Styling Tool",category:"Tools",price:45,symbol:"◇",seller:"Sample Seller"},
  {id:6,name:"The Glam Wave Wig",category:"Wigs",price:149,symbol:"♕",seller:"Sample Seller"},
  {id:7,name:"Natural Texture Bundles",category:"Bundles",price:105,symbol:"〰",seller:"Sample Seller"},
  {id:8,name:"Curl Defining Care Duo",category:"Hair Care",price:28,symbol:"❀",seller:"Sample Seller"}
];

let activeFilter = "All";
let cart = JSON.parse(localStorage.getItem("krownCart") || "[]");
const $ = s => document.querySelector(s);
const money = n => "$" + n.toFixed(2);

const db = window.supabaseClient;

function renderProducts(){
  const term = $("#searchInput").value.trim().toLowerCase();
  const shown = products.filter(p =>
    (activeFilter === "All" || p.category === activeFilter) &&
    (p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term))
  );

  $("#productGrid").innerHTML = shown.length ? shown.map(p => `
    <article class="product-card">
      <div class="product-visual"><span>${p.symbol}</span></div>
      <div class="product-info">
        <div class="product-category">${p.category.toUpperCase()}</div>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-meta">
          <strong>${money(p.price)}</strong>
          <button class="add-button" data-add="${p.id}" type="button">Add to bag +</button>
        </div>
      </div>
    </article>
  `).join("") : `<p>No matching products. Try another search.</p>`;
}

function saveCart(){
  localStorage.setItem("krownCart",JSON.stringify(cart));
  renderCart();
}

function addToCart(id){
  const item = cart.find(x => x.id === id);
  if(item) item.qty++;
  else cart.push({id,qty:1});
  saveCart();
  openCart();
}

function changeQty(id,delta){
  const item = cart.find(x => x.id === id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0) cart = cart.filter(x => x.id !== id);
  saveCart();
}

function renderCart(){
  const count = cart.reduce((n,x) => n+x.qty,0);
  const total = cart.reduce((n,x) => {
    const p = products.find(p => p.id === x.id);
    return n+(p ? p.price*x.qty : 0);
  },0);

  $("#cartCount").textContent = count;
  $("#drawerCount").textContent = `(${count})`;
  $("#cartSubtotal").textContent = money(total);

  $("#cartItems").innerHTML = cart.length ? cart.map(x => {
    const p = products.find(p => p.id === x.id);
    return `<div class="cart-line">
      <div><strong>${p.name}</strong><span>${money(p.price)} each</span>
      <div class="qty-controls">
        <button data-qty="${p.id}" data-delta="-1">−</button>
        <span>${x.qty}</span>
        <button data-qty="${p.id}" data-delta="1">+</button>
      </div></div><b>${money(p.price*x.qty)}</b>
    </div>`;
  }).join("") : `<p class="empty-cart">Your bag is waiting for a little luxury.</p>`;
}

function openCart(){
  $("#cartDrawer").classList.add("open");
  $("#cartDrawer").setAttribute("aria-hidden","false");
  $("#cartBackdrop").classList.add("show");
}

function closeCart(){
  $("#cartDrawer").classList.remove("open");
  $("#cartDrawer").setAttribute("aria-hidden","true");
  $("#cartBackdrop").classList.remove("show");
}

function openModal(type){
  const seller = type === "seller";
  $("#modalEyebrow").textContent = seller ? "SELL WITH KROWN BY K" : "CORPORATE PARTNERSHIPS";
  $("#modalTitle").textContent = seller ? "Apply to Sell With Us" : "Let's Build a Partnership";
  $("#modalText").textContent = seller
    ? "Tell us about your beauty business and the products you'd like to list."
    : "Tell us about your brand and the advertising opportunity you're interested in.";
  $("#formFeedback").textContent = "";
  $("#modalBackdrop").classList.add("show");
}

function closeModal(){
  $("#modalBackdrop").classList.remove("show");
}

/* CUSTOMER ACCOUNTS */

function openAccount(){
  let panel = document.getElementById("accountPanel");

  if(!panel){
    panel = document.createElement("div");
    panel.id = "accountPanel";
    panel.style.cssText = `
      position:fixed;inset:0;z-index:9999;background:#0008;
      display:flex;align-items:center;justify-content:center;padding:18px;
    `;

    panel.innerHTML = `
      <section style="background:white;color:#222;padding:25px;
        border-radius:16px;width:100%;max-width:400px;max-height:90vh;
        overflow:auto;font-family:Arial,sans-serif;">
        <button id="accountClose" style="float:right">✕</button>
        <h2 style="color:#bd4385">KROWN BY K</h2>
        <h3 id="accountHeading">Create your account</h3>

        <div id="accountForms">
          <form id="signupForm">
            <input name="name" placeholder="Full name" required
              style="width:100%;padding:12px;margin:8px 0">
            <input name="email" type="email" placeholder="Email address" required
              style="width:100%;padding:12px;margin:8px 0">
            <input name="password" type="password" placeholder="Password (minimum 8 characters)" minlength="8" required
              style="width:100%;padding:12px;margin:8px 0">
            <button style="width:100%;padding:13px;background:#bd4385;color:white;border:0;border-radius:8px">Create Account</button>
          </form>

          <form id="loginForm" style="display:none">
            <input name="email" type="email" placeholder="Email address" required
              style="width:100%;padding:12px;margin:8px 0">
            <input name="password" type="password" placeholder="Password" required
              style="width:100%;padding:12px;margin:8px 0">
            <button style="width:100%;padding:13px;background:#bd4385;color:white;border:0;border-radius:8px">Log In</button>
          </form>
        </div>

        <p id="accountMessage" role="status" aria-live="polite"></p>
        <button id="showLogin" type="button">Already have an account? Log in</button>
        <button id="showSignup" type="button" style="display:none">Create an account</button>
        <button id="forgotPassword" type="button">Forgot password?</button>
        <button id="accountLogout" type="button" style="display:none">Log out</button>
      </section>
    `;

    document.body.appendChild(panel);

    $("#accountClose").onclick = () => panel.remove();

    $("#showLogin").onclick = () => {
      $("#signupForm").style.display = "none";
      $("#loginForm").style.display = "block";
      $("#accountHeading").textContent = "Welcome Back";
      $("#showLogin").style.display = "none";
      $("#showSignup").style.display = "inline-block";
      $("#accountMessage").textContent = "";
    };

    $("#showSignup").onclick = () => {
      $("#signupForm").style.display = "block";
      $("#loginForm").style.display = "none";
      $("#accountHeading").textContent = "Create your account";
      $("#showLogin").style.display = "inline-block";
      $("#showSignup").style.display = "none";
      $("#accountMessage").textContent = "";
    };

    $("#signupForm").onsubmit = async e => {
      e.preventDefault();
      const form = new FormData(e.target);
      const name = form.get("name");
      const email = form.get("email");
      const password = form.get("password");

      $("#accountMessage").textContent = "Creating your account...";

      const {data,error} = await db.auth.signUp({
  email,
  password,
  options: {
    emailRedirectTo: "https://krownbyk.github.io/KrownbyK/",
    data: { full_name: name }
  }
});

      if(error){
        $("#accountMessage").textContent = error.message;
        return;
      }

      if(data.user){
        const {error:profileError} = await db.from("profiles").upsert({
          id:data.user.id,
          full_name:name,
          email,
          account_type:"customer"
        });

        if(profileError){
          $("#accountMessage").textContent =
            "Account created, but profile setup needs attention: " + profileError.message;
          return;
        }
      }

      $("#accountMessage").textContent =
        "Account created! Check your email for a confirmation link if email confirmation is enabled.";
    };

    $("#loginForm").onsubmit = async e => {
      e.preventDefault();
      const form = new FormData(e.target);

      $("#accountMessage").textContent = "Logging in...";

      const {error} = await db.auth.signInWithPassword({
        email:form.get("email"),
        password:form.get("password")
      });

      if(error){
        $("#accountMessage").textContent = error.message;
        return;
      }

      $("#accountMessage").textContent = "You're logged in!";
      await showAccountStatus();
    };

    $("#forgotPassword").onclick = async () => {
      const email = $("#loginForm").elements.email.value;
      if(!email){
        $("#accountMessage").textContent = "Enter your email address in the login form first.";
        return;
      }

      const {error} = await db.auth.resetPasswordForEmail(email,{
        redirectTo:location.origin + location.pathname
      });

      $("#accountMessage").textContent = error
        ? error.message
        : "If the email is registered, a password reset link will be sent.";
    };

    $("#accountLogout").onclick = async () => {
      const {error} = await db.auth.signOut();
      $("#accountMessage").textContent = error ? error.message : "You have logged out.";
      $("#accountLogout").style.display = "none";
    };
  }

  document.body.appendChild(panel);
  showAccountStatus();
}

async function showAccountStatus(){
  const {data} = await db.auth.getUser();
  if(data.user){
    $("#accountHeading").textContent = "My Krown Account";
    $("#accountForms").style.display = "none";
    $("#showLogin").style.display = "none";
    $("#showSignup").style.display = "none";
    $("#forgotPassword").style.display = "none";
    $("#accountLogout").style.display = "inline-block";
    $("#accountMessage").textContent = "Signed in as " + data.user.email;
  }
}

/* BUTTONS AND PAGE EVENTS */

$("#productGrid").addEventListener("click",e=>{
  const b=e.target.closest("[data-add]");
  if(b)addToCart(Number(b.dataset.add));
});

$("#cartItems").addEventListener("click",e=>{
  const b=e.target.closest("[data-qty]");
  if(b)changeQty(Number(b.dataset.qty),Number(b.dataset.delta));
});

$("#filterRow").addEventListener("click",e=>{
  const b=e.target.closest("[data-filter]");
  if(!b)return;
  activeFilter=b.dataset.filter;
  document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("active",x===b));
  renderProducts();
});

document.querySelectorAll(".category-tile").forEach(a=>a.addEventListener("click",()=>{
  activeFilter=a.dataset.category;
  document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));
  renderProducts();
}));

$("#clearFilter").addEventListener("click",()=>{
  activeFilter="All";
  $("#searchInput").value="";
  document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("active",x.dataset.filter==="All"));
  renderProducts();
});

$("#searchInput").addEventListener("input",renderProducts);
document.querySelectorAll(".cart-open").forEach(b=>b.addEventListener("click",openCart));
$("#closeCart").addEventListener("click",closeCart);
$("#cartBackdrop").addEventListener("click",closeCart);

document.querySelectorAll("[data-open-modal]").forEach(b=>
  b.addEventListener("click",()=>openModal(b.dataset.openModal==="sellerModal"?"seller":"partner"))
);

$("#closeModal").addEventListener("click",closeModal);
$("#modalBackdrop").addEventListener("click",e=>{
  if(e.target===$("#modalBackdrop"))closeModal();
});

$("#interestForm").addEventListener("submit",e=>{
  e.preventDefault();
  $("#formFeedback").textContent =
    "Thanks! Application submission is not connected yet.";
});

$("#accountButton").addEventListener("click",openAccount);

$("#checkoutButton").addEventListener("click",()=>{
  alert("Checkout is not connected yet. No payment has been collected.");
});

$("#year").textContent=new Date().getFullYear();

renderProducts();
renderCart();

if(db){
  db.auth.onAuthStateChange((_event,session)=>{
    if(session) console.log("Krown customer signed in.");
  });
}
