{
const D = window.DETAILS, MENU = window.MENU, GROUPS = window.GROUPS;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const digits = s => s.replace(/\D/g, "");
const le = n => "Le " + n.toLocaleString("en-GB");
const clock = h => (h % 12 || 12) + (h < 12 ? "am" : "pm");

/* ---- restaurant details ---- */
const hours = `${clock(D.opens)} to ${clock(D.closes)}`;
const text = {
  hours, address: D.address, "address-short": D.address.replace(", Sierra Leone", ""),
  payment: D.payment || "Please ask which ways of paying we accept when you call or book.",
  parking: D.parking || "Coming by car? Call ahead and we will tell you the best place to park.",
  deliveryArea: D.deliveryArea || "Tell us where you are and we will say whether we can reach you.",
  deliveryFee: D.deliveryFee || "Depends on where you are. We agree it with you before we cook."
};
$$("[data-d]").forEach(e => e.textContent = text[e.dataset.d]);
$$(".tel").forEach(a => { a.href = "tel:+" + digits(D.phone); a.textContent = D.phone; });
$$(".telbtn").forEach(a => { a.href = "tel:+" + digits(D.phone); a.textContent = "Call " + D.phone; });
$$(".mail").forEach(a => { a.href = "mailto:" + D.email; a.textContent = D.email; });
$$(".dir").forEach(a => a.href = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(D.address));
if (D.whatsapp) { $("#wa-row").hidden = false; $$(".wa").forEach(a => { a.href = "https://wa.me/" + digits(D.whatsapp); a.textContent = D.whatsapp; }); }
$("#sendhow").textContent = `Send it ${D.whatsapp ? "on WhatsApp, " : ""}by email or read it to us on the phone. The website writes it out for you.`;
$("#offer").hidden = !D.offer;
$("#social").innerHTML = Object.entries(D.social).filter(([, u]) => /^https:\/\//.test(u)).map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join("");
$("#reviews").innerHTML = D.reviews.length
  ? D.reviews.map(r => `<blockquote><p>${esc(r.text)}</p><footer>${esc(r.name)}, ${esc(r.date)} (${esc(r.source)})</footer></blockquote>`).join("")
  : `<blockquote><p>No reviews published yet.</p><footer>Eaten with us? Yours could be the first. Tell us what you had and how it was.</footer></blockquote>`;

/* Freetown is on GMT all year, so UTC is local time there */
const freetown = () => new Date();
function status() {
  const h = freetown().getUTCHours() + freetown().getUTCMinutes() / 60, open = h >= D.opens && h < D.closes;
  $$(".status").forEach(e => e.innerHTML = open ? `<b>Open now</b> until ${clock(D.closes)}` : `<b>Closed now.</b> We open at ${clock(D.opens)}`);
}
status(); setInterval(status, 60000);

const ld = document.createElement("script"); ld.type = "application/ld+json";
ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "Restaurant", name: D.name, servesCuisine: "Sierra Leonean", telephone: D.phone, email: D.email, address: D.address,
  openingHours: `Mo-Su ${String(D.opens).padStart(2, 0)}:00-${D.closes}:00` }); document.head.append(ld);

/* ---- menu ---- */
const pic = (m, s) => m.photo ? `<img src="${esc(m.photo)}" width="${s}" height="${s}" loading="lazy" alt="${esc(m.alt || m.name)}">` : "<span></span>";
const price = m => m.price ? `<b>${le(m.price)}</b>` : `<b class="ask">Ask for price</b>`;
$("#featured").innerHTML = ["jollof", "palm", "grilled", "cassava"].map(i => MENU.find(m => m.id === i)).map(m =>
  `<article>${pic(m, 640)}<h3>${esc(m.name)}</h3><p class="p">${m.price ? le(m.price) : "Ask for price"}</p><a class="link" href="#menu" data-dish="${m.id}">View<span style="position:absolute;clip-path:inset(50%)"> ${esc(m.name)}</span></a></article>`).join("");
$("#menulist").innerHTML = GROUPS.map(g => `<section class="grp" data-g="${g.id}"><header><h2>${esc(g.name)}</h2><p>${esc(g.intro)}</p></header><div>${MENU.filter(m => m.group === g.id).map(m =>
  `<article class="item" id="d-${m.id}">${pic(m, 132)}<div><div class="nm"><h3>${esc(m.name)}</h3><i></i>${price(m)}</div><p>${esc(m.about)}</p><div class="meta">${m.label ? `<span class="tag ${/Spicy/.test(m.label) ? "hot" : ""}">${esc(m.label)}</span>` : ""}<span>${esc(m.choices.map((c, i) => i ? c.toLowerCase() : c).join(" or "))}</span><button class="btn" type="button" data-add="${m.id}" aria-label="Add ${esc(m.name)} to order">Add</button></div></div></article>`).join("")}</div></section>`).join("");
$("#tabs").innerHTML = [{ id: "", name: "Everything" }, ...GROUPS].map(g => `<button type="button" data-tab="${g.id}" aria-pressed="${!g.id}">${esc(g.name)}</button>`).join("");
function tab(id, scroll) {
  $$("#tabs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.tab === id));
  $$(".grp").forEach(g => g.hidden = !!id && g.dataset.g !== id);
  if (scroll) scrollTo(0, $("#tabs").previousElementSibling.offsetTop + $("#tabs").previousElementSibling.offsetHeight - $("body>header").offsetHeight);
}

const LIC = { "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/", "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/", CC0: "https://creativecommons.org/publicdomain/zero/1.0/" };
$("#credits").innerHTML = window.PHOTO_CREDITS.map(([t, who, l, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a> by ${esc(who)}, <a href="${LIC[l]}" target="_blank" rel="license noopener">${esc(l)}</a></li>`).join("");

/* ---- order ---- */
let order = [];
try { order = JSON.parse(localStorage.getItem("tsl-order") || "[]").filter(o => MENU.some(m => m.id === o.id) && o.n > 0); } catch { order = []; }
const dish = o => MENU.find(m => m.id === o.id);
const PEPPER = ["Usual pepper", "Less pepper"];
function total() {
  const sum = order.reduce((s, o) => s + (dish(o).price || 0) * o.n, 0), ask = order.some(o => !dish(o).price);
  return { sum, ask, n: order.reduce((s, o) => s + o.n, 0), txt: sum ? le(sum) + (ask ? " +" : "") : "To confirm" };
}
function draw() {
  try { localStorage.setItem("tsl-order", JSON.stringify(order)); } catch {}
  const t = total();
  $$(".cnt").forEach(e => e.textContent = t.n ? `(${t.n})` : "");
  const show = t.n > 0 && view === "menu";
  $("#mbar").hidden = !show; document.body.classList.toggle("has-order", show);
  $("#mtot").textContent = `${t.n} ${t.n === 1 ? "dish" : "dishes"}, ${t.txt}`;
  $("#o-empty").hidden = t.n > 0; $("#o-full").hidden = !t.n;
  $("#o-tot").textContent = t.txt;
  $("#o-note").textContent = (t.ask ? "Some dishes are priced when we confirm. " : "") + "Delivery fee not included." + (D.offer ? " Any 10% offer is taken off when we confirm." : "");
  $("#o-list").innerHTML = order.map((o, i) => { const m = dish(o); const sel = (k, list, lab) => `<select data-i="${i}" data-k="${k}" aria-label="${lab} for ${esc(m.name)}">${list.map(c => `<option ${o[k] === c ? "selected" : ""}>${esc(c)}</option>`).join("")}</select>`;
    return `<div class="li"><div class="nm"><h3>${esc(m.name)}</h3><i></i><b>${m.price ? le(m.price * o.n) : "Ask"}</b></div><div class="c"><div class="q"><button type="button" data-q="-1" data-i="${i}" aria-label="One less ${esc(m.name)}">−</button><span>${o.n}</span><button type="button" data-q="1" data-i="${i}" aria-label="One more ${esc(m.name)}">+</button></div>${sel("c", m.choices, "Serving")}${sel("p", PEPPER, "Pepper")}</div></div>`; }).join("");
  $("#f-order .done")?.remove();
}

/* ---- pages ---- */
const PAGES = {
  home: ["Taste of Sierra Leone", "Home-style Sierra Leonean food in Freetown: cassava leaf, jollof rice, pepper soup and grilled fish. Open every day, " + hours + "."],
  about: ["About us | Taste of Sierra Leone", "How we cook at Taste of Sierra Leone in Freetown: pounded leaves, palm oil, fresh fish and traditional recipes."],
  menu: ["Menu and prices | Taste of Sierra Leone", "Cassava leaf, potato leaf, jollof rice, groundnut soup, okra soup, pepper soup and grilled fish, with prices in Leones."],
  services: ["Reservations, delivery and catering | Taste of Sierra Leone", "Book a table, order food for delivery or collection, or ask about catering in Freetown."],
  contact: ["Contact and directions | Taste of Sierra Leone", "Opening hours, phone number, address and directions for Taste of Sierra Leone in Freetown."]
};
const PARTS = { book: "services", delivery: "services", write: "contact" };
let view = "home", target = null;
function go(first) {
  const h = location.hash.slice(1), part = PARTS[h] && h;
  if (h === "main-content") return;
  view = PARTS[h] || (PAGES[h] ? h : "home");
  $$(".view").forEach(v => { v.hidden = v.dataset.view !== view; v.classList.toggle("in", !v.hidden); });
  $$("#nav a").forEach(a => a.hash === "#" + view ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  document.title = PAGES[view][0]; $('meta[name=description]').content = PAGES[view][1];
  menuOpen(false); draw();
  $$(".lit").forEach(e => e.classList.remove("lit"));
  const to = target || (part && $("#" + part)); target = null;
  if (to) { if (to.classList.contains("item")) { tab(""); to.classList.add("lit"); }
    const r = to.getBoundingClientRect(); scrollTo(0, r.top + scrollY - (to.classList.contains("item") ? 190 : 74)); }
  else if (!first) { scrollTo(0, 0); $(`[data-view=${view}] h1`).focus({ preventScroll: true }); }
}
function menuOpen(o) { $("#nav").classList.toggle("open", o); $("#burger").setAttribute("aria-expanded", o); $("#burger").setAttribute("aria-label", o ? "Close navigation" : "Open navigation"); }
addEventListener("hashchange", () => go());
$("#burger").onclick = () => menuOpen(!$("#nav").classList.contains("open"));
addEventListener("keydown", e => { if (e.key === "Escape") menuOpen(false); });

const dlg = $("#order");
document.addEventListener("click", e => {
  const b = e.target.closest("button,a"); if (!b) return;
  const d = b.dataset;
  if (b.id === "skip") { e.preventDefault(); $(`[data-view=${view}] h1`).focus(); }
  if ("tab" in d) tab(d.tab, true);
  if (d.dish) target = $("#d-" + d.dish);
  if (d.topic) { $("#c-topic").value = d.topic; target = $("#write"); if (location.hash === "#contact") go(); }
  if (d.add) {
    const m = MENU.find(x => x.id === d.add), same = order.find(o => o.id === m.id && o.c === m.choices[0] && o.p === PEPPER[0]);
    same ? same.n++ : order.push({ id: m.id, n: 1, c: m.choices[0], p: PEPPER[0] });
    draw(); b.textContent = "Added"; clearTimeout(b.t); b.t = setTimeout(() => b.textContent = "Add", 1400);
  }
  if (d.q) { const o = order[d.i]; o.n += +d.q; if (o.n < 1) order.splice(d.i, 1); draw(); ($(`[data-i="${d.i}"][data-q="${d.q}"]`) || $("#o-x")).focus(); }
  if ("openOrder" in d) { draw(); dlg.showModal(); }
  if (b.id === "o-x") dlg.close();
  if (b.id === "o-menu") { dlg.close(); location.hash = "menu"; }
  // a link to the page already open does not fire hashchange
  if (b.hash && b.hash === location.hash && b.getAttribute("href")[0] === "#" && b.id !== "skip" && !d.topic) go();
});
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
$("#o-list").addEventListener("change", e => { order[e.target.dataset.i][e.target.dataset.k] = e.target.value; draw(); });
$("#o-how").addEventListener("change", e => { const on = e.target.value === "Delivery"; $("#o-areaw").hidden = !on; $("#o-area").required = on; });

/* ---- forms ---- */
const pad = n => String(n).padStart(2, "0"), today = () => { const t = freetown(); return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`; };
$("#b-date").min = today();
for (let m = D.opens * 60; m < D.closes * 60; m += 30) { const h = Math.floor(m / 60), o = document.createElement("option"); o.value = pad(h) + ":" + pad(m % 60); o.textContent = `${h % 12 || 12}:${pad(m % 60)} ${h < 12 ? "am" : "pm"}`; $("#b-time").append(o); }
function problem(f) {
  const v = f.value.trim(), lab = f.labels[0].firstChild.textContent.trim().toLowerCase();
  if (f.closest("[hidden]")) return "";
  if (f.type === "number" && f.validity.badInput) return "Please enter a number.";
  if (f.required && !v) return { "your name": "Please tell us your name.", "phone number": "We need a number to call you back on.", email: "We need your email so we can reply.", message: "Please write your message.", date: "Please choose a date.", time: "Please choose a time.", "delivery address": "Please tell us where to bring the food.", "how many people?": "Please tell us how many people." }[lab] || "Please fill this in.";
  if (f.type === "tel" && v && (!/^[+\d\s()-]+$/.test(v) || digits(v).length < 8 || digits(v).length > 15)) return "That number does not look right. Example: 076 123 456.";
  if (f.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Check the email address, for example name@example.com.";
  if (f.type === "number" && v && (+v < 1 || +v > 200 || +v % 1)) return "Enter a whole number from 1 to 200.";
  if (f.id === "b-date" && v && v < today()) return "That date has passed. Choose today or later.";
  if (f.id === "b-time" && v && $("#b-date").value === today()) { const n = freetown(); if (v <= pad(n.getUTCHours()) + ":" + pad(n.getUTCMinutes())) return "That time has passed today. Choose a later one."; }
  return "";
}
function check(f) {
  let e = f.parentNode.querySelector(".err");
  if (!e) { e = document.createElement("div"); e.className = "err"; e.id = f.id + "-e"; f.after(e); f.setAttribute("aria-describedby", e.id); }
  const p = problem(f); e.textContent = p; f.setAttribute("aria-invalid", !!p); return !p;
}
$$("form").forEach(form => {
  const fields = $$("input,select,textarea", form);
  fields.forEach(f => f.addEventListener("input", () => { if (f.getAttribute("aria-invalid") === "true") check(f); $(".done", form)?.remove(); }));
  form.addEventListener("submit", ev => {
    ev.preventDefault(); $(".done", form)?.remove();
    const bad = fields.filter(f => !check(f)); if (bad.length) { bad[0].focus(); return; }
    const kind = form.dataset.kind, t = total();
    const nice = f => f.id === "b-date" ? new Date(f.value + "T12:00Z").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : f.id === "b-time" ? f.selectedOptions[0].text : f.value.trim();
    const lines = fields.filter(f => f.value.trim() && !f.closest("[hidden]")).map(f => `${f.name}: ${nice(f)}`);
    if (kind === "order") lines.unshift(...order.map(o => `${o.n} x ${dish(o).name} (${o.c}, ${o.p.toLowerCase()}): ${dish(o).price ? le(dish(o).price * o.n) : "price to confirm"}`), `Food total: ${t.sum ? le(t.sum) : ""}${t.ask ? (t.sum ? " plus " : "") + "dishes to be priced" : ""}`, "");
    const title = { order: "Food order", booking: "Table booking", message: "Message: " + ($("#c-topic").value) }[kind], body = `${title}\n\n${lines.join("\n")}`;
    const box = document.createElement("div"); box.className = "done"; box.tabIndex = -1;
    box.innerHTML = `<h3>${{ order: "Your order is written out", booking: "Your booking request is ready", message: "Your message is ready" }[kind]}. Now send it.</h3><p>It has not reached us yet. Choose how to send it${kind === "message" ? "" : ", and we will call you back to confirm"}.</p><pre></pre>
    <div class="row">${D.whatsapp ? `<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${digits(D.whatsapp)}?text=${encodeURIComponent(body)}">Send on WhatsApp</a>` : ""}<a class="btn ${D.whatsapp ? "line" : ""}" href="mailto:${esc(D.email)}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}">Send by email</a><a class="btn line" href="tel:+${digits(D.phone)}">Call ${esc(D.phone)}</a><button class="btn line" type="button">Copy text</button></div><p>If the email button does nothing on your phone, copy the text and send it to ${esc(D.email)}.</p>`;
    $("pre", box).textContent = body;
    $("button", box).onclick = async e => { const b = e.target; try { await navigator.clipboard.writeText(body); b.textContent = "Copied"; } catch { getSelection().selectAllChildren($("pre", box)); b.textContent = "Selected, now copy"; } };
    form.append(box); box.focus(); box.scrollIntoView({ block: "nearest" });
  });
});
go(true);
}
