// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];

const SAKLAMA_ANAHTARI = "basvuracaklarim";
let basvuracaklarim = JSON.parse(
  localStorage.getItem(SAKLAMA_ANAHTARI) ?? "[]"
).map(Number);

function listeSayisiniGuncelle() {
  $("#liste-sayisi").textContent =
    `Başvuracaklarım: ${basvuracaklarim.length}`;
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}


function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const basvur = document.createElement("button");
  basvur.type = "button";
  basvur.className = "basvur";
  basvur.textContent = basvuracaklarim.includes(ilan.id)
  ? "Listemden çıkar"
  : "Listeme ekle";

  li.append(baslik, firma, bilgi, aciklama, basvur);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

function filtreleVeCiz() {
  const secilenAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const sonuc = ilanlar.filter((ilan) => {
    const alanUyuyor = !secilenAlan || ilan.alan === secilenAlan;
    const metin = `${ilan.pozisyon} ${ilan.firma}`.toLocaleLowerCase("tr");
    const aramaUyuyor = !aranan || metin.includes(aranan);
    return alanUyuyor && aramaUyuyor;
  });

  ciz(sonuc);
}

$("#alan").addEventListener("change", filtreleVeCiz);
$("#arama").addEventListener("input", filtreleVeCiz);
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest("button.basvur");
  if (!dugme) return;

  const id = Number(dugme.closest(".kart").dataset.id);

  if (basvuracaklarim.includes(id)) {
    basvuracaklarim = basvuracaklarim.filter((ilanId) => ilanId !== id);
  } else {
    basvuracaklarim.push(id);
  }

  localStorage.setItem(
    SAKLAMA_ANAHTARI,
    JSON.stringify(basvuracaklarim)
  );

  listeSayisiniGuncelle();
  dugme.textContent = basvuracaklarim.includes(id)
    ? "Listemden çıkar"
    : "Listeme ekle";
});

listeSayisiniGuncelle();

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    if (!yanit.ok) throw new Error(`HTTP ${yanit.status}`);

    
    ilanlar = await yanit.json();

    filtreleVeCiz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();
