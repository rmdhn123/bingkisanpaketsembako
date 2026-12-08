/* ========== PENGATURAN (edit di sini) ========== */
const WA_NUMBER = "6281234567890";          // format 62..., tanpa + dan tanpa 0 di depan
const KONTAK_TELP = "+62 812-3456-7890";
const KONTAK_EMAIL = "info@sembakobarokah.id";

const KEMASAN = [
  { nama: "Dus karton segel amanah", biaya: 0 },
  { nama: "Gift box hampers", biaya: 15000 }
];

// Diskon kuantitas: dicek dari yang terbesar. Total paket >= min, maka potongan persen.
const DISKON_QTY = [ { min: 10, persen: 10 }, { min: 5, persen: 5 } ];

// 6 paket. harga = harga jual per paket, stok = jumlah tersedia, gambar = file di folder images.
const PAKET = [
  { id: "murah", nama: "Paket Sembako Murah", harga: 235700, stok: 25, gambar: "images/paket-1.jpg",
    isi: ["Beras 5 kg", "Minyak goreng 1 lt", "Kecap Bango 265 ml", "Gula lokal 500 gr", "Indomie goreng 3 pcs", "Indomie ayam bawang 3 pcs", "Teh Sariwangi isi 25", "Blue Band margarin 220 gr", "Mama Lemon cair 650 gr", "Tisu 250 sheet 3 ply"] },
  { id: "komplit", nama: "Paket Sembako Murah Komplit", harga: 319500, stok: 25, gambar: "images/paket-2.jpg",
    isi: ["Beras 5 kg", "Minyak goreng 1 lt", "Gula 1 kg", "Indomie 6 pcs", "Sarden 155 gr", "Terigu 500 gr", "Kopi Kapal Api 5 sachet", "Energen 5 sachet", "Saos botol 155 ml", "Teh Sariwangi isi 25", "Susu Frisian Flag 280 gr", "Margarin Blueband", "Kecap Bango 265 ml"] },
  { id: "bulanan", nama: "Paket Sembako Murah Belanja Bulanan", harga: 235700, stok: 25, gambar: "images/paket-3.jpg",
    isi: ["Beras Rojolele 5 kg", "Minyak goreng 1 lt", "Kopi Kapal Api (5 sachet)", "Teh Sariwangi isi 25", "Gula pasir lokal 500 gr", "Susu Bendera", "Indomie goreng 2 pcs", "Indomie soto 2 pcs", "Indomie bawang 2 pcs", "Saos botol 135 ml"] },
  { id: "hemat-murah", nama: "Paket Hemat Sembako Murah", harga: 214800, stok: 25, gambar: "images/paket-4.jpg",
    isi: ["Beras Rojolele 5 kg", "Indomie goreng 3 pcs", "Indomie soto ayam 3 pcs", "Gula 1 kg", "Minyak goreng 1 lt", "Kecap Bango 265 ml"] },
  { id: "lengkap", nama: "Paket Sembako Murah Lengkap", harga: 292300, stok: 25, gambar: "images/paket-5.jpg",
    isi: ["Beras 5 kg", "Tepung Segitiga Biru 1 kg", "Gula lokal 500 gr", "Teh Sariwangi isi 25", "Saos sambal 135 ml", "Energen sereal rasa cokelat / vanila 5 sachet", "Masako 100 gr", "Indomie soto 2 pcs", "Indomie kari ayam 2 pcs", "Minyak goreng 1 lt", "Kecap Bango 265 ml", "Santan Sun Kara 1 pcs", "Indocafe Coffeemix 5 sachet", "Sunlight / Mama Lemon"] },
  { id: "hemat", nama: "Paket Sembako Hemat", harga: 139200, stok: 25, gambar: "images/paket-6.jpg",
    isi: ["Minyak goreng 1 lt", "Gula lokal 500 gr", "Tepung Segitiga Biru 1 kg", "Kecap refill 265 ml", "Indomie goreng 3 pcs", "Indomie ayam bawang 3 pcs", "Indomie soto 3 pcs", "Teh Sariwangi isi 25"] }
];
/* ================================================ */

const rp = n => "Rp " + Math.round(n).toLocaleString("id-ID");
const hargaAkhir = p => p.harga;
const $ = id => document.getElementById(id);
let cart = {};
try { cart = JSON.parse(localStorage.getItem("sb_cart") || "{}"); } catch (e) { cart = {}; }
let dlgId = null;

for (const id in cart) {
  const p = PAKET.find(x => x.id === id);
  if (!p) delete cart[id]; else cart[id] = Math.min(cart[id], p.stok);
}

function save() { try { localStorage.setItem("sb_cart", JSON.stringify(cart)); } catch (e) {} }
function toast(t) { const el = $("toast"); el.textContent = t; el.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 1800); }

function renderKatalog() {
  const termurah = Math.min(...PAKET.filter(p => p.harga).map(p => p.harga));
  const terlengkap = Math.max(...PAKET.map(p => p.isi.length));
  $("katalogGrid").innerHTML = PAKET.map(p => {
    if (!p.harga) return `<article class="card soon"><h3>${p.nama}</h3><p class="mut">Isi dan harga paket ini segera hadir.</p><div class="btns"><button class="btn" disabled>Segera hadir</button></div></article>`;
    const flag = p.harga === termurah ? '<span class="flag">Paling hemat</span>' : p.isi.length === terlengkap ? '<span class="flag hijau">Paling lengkap</span>' : "";
    return `<article class="card">
      <div class="pic"><img src="${p.gambar}" alt="${p.nama}" loading="lazy">${flag}</div>
      <div class="row"><span class="ok">● Stok tersedia</span><span class="mut">Sisa ${p.stok} paket</span></div>
      <h3>${p.nama}</h3>
      <p class="mut">Berisi ${p.isi.length} item kebutuhan pokok</p>
      <div class="price">${rp(hargaAkhir(p))} <small>/paket</small></div>
      <div class="btns"><button class="btn alt" data-det="${p.id}">Detail isi</button><button class="btn" data-add="${p.id}">+ Keranjang</button></div>
    </article>`;
  }).join("");
}

function add(id, n = 1) {
  const p = PAKET.find(x => x.id === id);
  const next = (cart[id] || 0) + n;
  if (next > p.stok) { toast("Stok maksimal " + p.stok + " paket"); return false; }
  if (next <= 0) delete cart[id]; else cart[id] = next;
  save(); renderCart();
  return true;
}

function hitung() {
  let sub = 0, qty = 0;
  for (const id in cart) { const p = PAKET.find(x => x.id === id); if (p) { sub += hargaAkhir(p) * cart[id]; qty += cart[id]; } }
  const d = DISKON_QTY.find(x => qty >= x.min);
  const potong = d ? sub * d.persen / 100 : 0;
  const kem = KEMASAN[$("kemasan").selectedIndex] || KEMASAN[0];
  const biayaKem = kem.biaya * qty;
  return { sub, qty, potong, persen: d ? d.persen : 0, kem, biayaKem, total: sub - potong + biayaKem };
}

function renderCart() {
  const ids = Object.keys(cart).filter(id => PAKET.some(p => p.id === id));
  $("badge").textContent = ids.reduce((a, id) => a + cart[id], 0);
  $("cartList").innerHTML = ids.length ? ids.map(id => {
    const p = PAKET.find(x => x.id === id);
    return `<div class="line"><div><b>${p.nama}</b><div class="mut">${rp(hargaAkhir(p))} per paket</div></div>
      <div class="qty"><button data-min="${id}" aria-label="Kurangi">−</button><b>${cart[id]}</b><button data-plus="${id}" aria-label="Tambah">+</button></div></div>`;
  }).join("") : `<p class="empty">Keranjang masih kosong. Pilih paket di katalog untuk mulai.</p>`;
  const h = hitung();
  $("sum").innerHTML = `<div><span>Subtotal</span><span>${rp(h.sub)}</span></div>
    <div><span>Potongan kuantitas${h.persen ? " (" + h.persen + "%)" : ""}</span><span>− ${rp(h.potong)}</span></div>
    <div><span>Biaya kemasan</span><span>${rp(h.biayaKem)}</span></div>
    <div class="tot"><span>Estimasi total</span><span>${rp(h.total)}</span></div>`;
  $("kirim").disabled = !ids.length;
}

function kirimWA() {
  const h = hitung();
  if (!h.qty) return toast("Pilih paket dulu");
  if (!$("alamat").value.trim()) { $("alamat").focus(); return toast("Isi alamat pengiriman dulu"); }
  const baris = Object.keys(cart).map(id => { const p = PAKET.find(x => x.id === id); return p ? `- ${p.nama} x${cart[id]} (${rp(hargaAkhir(p))})` : ""; }).filter(Boolean).join("\n");
  const teks = `Halo Sembako Barokah, saya ingin memesan:\n${baris}\n\nKemasan: ${h.kem.nama}\nUcapan kartu: ${$("ucapan").value.trim() || "-"}\nAlamat: ${$("alamat").value.trim()}\n\nEstimasi total: ${rp(h.total)}`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(teks)}`, "_blank", "noopener");
}

document.addEventListener("click", e => {
  const t = e.target.closest("button"); if (!t) return;
  if (t.dataset.add && add(t.dataset.add)) toast("Ditambahkan ke keranjang");
  if (t.dataset.plus) add(t.dataset.plus, 1);
  if (t.dataset.min) add(t.dataset.min, -1);
  if (t.dataset.det) {
    const p = PAKET.find(x => x.id === t.dataset.det); dlgId = p.id;
    $("dlgTitle").textContent = p.nama;
    $("dlgList").innerHTML = p.isi.map(i => `<li>${i}</li>`).join("");
    $("dlg").showModal();
  }
});
$("dlgAdd").onclick = () => { if (add(dlgId)) toast("Ditambahkan ke keranjang"); $("dlg").close(); };
$("dlgClose").onclick = () => $("dlg").close();
$("cartBtn").onclick = () => $("pesanan").scrollIntoView({ behavior: "smooth" });
$("kemasan").onchange = renderCart;
$("kirim").onclick = kirimWA;

$("kemasan").innerHTML = KEMASAN.map(k => `<option>${k.nama}${k.biaya ? " (+" + rp(k.biaya) + " per paket)" : " (gratis)"}</option>`).join("");
$("waKonsul").href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Halo Sembako Barokah, saya ingin konsultasi paket custom.")}`;
$("ftTel").textContent = "Telepon: " + KONTAK_TELP;
$("ftMail").textContent = "Email: " + KONTAK_EMAIL;
renderKatalog();
renderCart();

/* ===== Navbar responsif ===== */
const burger = $("burger");
const menu = $("menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
}

burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
$("cartBtn").addEventListener("click", () => setMenu(false));
document.addEventListener("click", e => { if (!e.target.closest("header")) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
window.matchMedia("(min-width: 760px)").addEventListener("change", () => setMenu(false));
$("minHarga").textContent = rp(Math.min(...PAKET.filter(p => p.harga).map(p => p.harga)));
$("waFloat").href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Halo Sembako Barokah, saya ingin bertanya tentang paket sembako.")}`;
