// Edit this array to manage listings. Swap "image" for your own photo paths.
const listings = [
  {title:"Linden House",    area:"Westbrook", mode:"sale", price:1250000, beds:4, baths:3, size:2650, image:"assets/home-1.svg"},
  {title:"The Garden Level",area:"Old Town",  mode:"rent", price:3400,    beds:2, baths:1, size:980,  image:"assets/home-2.svg"},
  {title:"Harbour Tower 9B",area:"Riverside", mode:"sale", price:785000,  beds:2, baths:2, size:1120, image:"assets/home-3.svg"},
  {title:"Maple Court",     area:"Westbrook", mode:"sale", price:945000,  beds:3, baths:2, size:2100, image:"assets/home-4.svg"},
  {title:"Studio Row",      area:"Old Town",  mode:"rent", price:2600,    beds:1, baths:1, size:640,  image:"assets/home-5.svg"},
  {title:"Cedar Lane",      area:"Hillcrest", mode:"rent", price:4800,    beds:4, baths:3, size:2400, image:"assets/home-6.svg"}
];

const $ = id => document.getElementById(id);
const money = (n, mode) => "$" + n.toLocaleString("en-US") + (mode === "rent" ? " / month" : "");

// Fill the area filter from the data
[...new Set(listings.map(l => l.area))].sort().forEach(a => {
  const o = document.createElement("option"); o.value = o.textContent = a; $("f-area").append(o);
});

function render() {
  const mode = $("f-mode").value, area = $("f-area").value, beds = +$("f-beds").value;
  const list = listings.filter(l =>
    (mode === "all" || l.mode === mode) && (area === "all" || l.area === area) && l.beds >= beds);
  $("grid").innerHTML = list.map(l => `
    <article class="card">
      <figure><img src="${l.image}" alt="${l.title}, ${l.area}" loading="lazy">
        <span class="tag">${l.mode === "sale" ? "For sale" : "For rent"}</span></figure>
      <div class="price">${money(l.price, l.mode)}</div>
      <h3>${l.title}, ${l.area}</h3>
      <div class="meta"><span>${l.beds} bed</span><span>${l.baths} bath</span><span>${l.size.toLocaleString()} sq ft</span></div>
    </article>`).join("");
  $("empty").hidden = list.length > 0;
  $("count").textContent = list.length + (list.length === 1 ? " home" : " homes");
}

["f-mode", "f-area", "f-beds"].forEach(id => $(id).addEventListener("change", render));
$("search").addEventListener("submit", e => { e.preventDefault(); render(); $("listings").scrollIntoView(); });

// Contact form: front-end validation only. Connect to your backend or a form service.
$("contact-form").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, msg = $("form-msg");
  let ok = true;
  [...f.elements].filter(x => x.required).forEach(x => {
    const bad = !x.value.trim() || (x.type === "email" && !/^\S+@\S+\.\S+$/.test(x.value));
    x.setAttribute("aria-invalid", bad); if (bad) ok = false;
  });
  msg.textContent = ok ? "Request sent. We will reply within one working day." : "Enter your name, a valid email and a message.";
  if (ok) f.reset();
});

render();
