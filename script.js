const products = [
  {
    origin: "Gayo Aceh",
    type: "espresso",
    title: "Arabica Gayo Full Washed",
    notes: ["cokelat", "spice", "brown sugar"],
    body: "Body tebal dan aftertaste bersih untuk espresso blend stabil.",
    price: "Rp128.000/kg",
    accent: "#315b43",
  },
  {
    origin: "Kerinci",
    type: "filter",
    title: "Kerinci Honey Process",
    notes: ["jeruk", "madu", "floral"],
    body: "Cocok untuk manual brew, signature filter, dan menu seasonal.",
    price: "Rp146.000/kg",
    accent: "#d7a642",
  },
  {
    origin: "Temanggung",
    type: "espresso",
    title: "Java Robusta Fine",
    notes: ["kakao", "nutty", "crema"],
    body: "Pilihan ekonomis untuk base milk coffee dengan crema kuat.",
    price: "Rp78.000/kg",
    accent: "#b56f3a",
  },
  {
    origin: "Kintamani",
    type: "filter",
    title: "Bali Natural",
    notes: ["berry", "winey", "tropical"],
    body: "Profil buah yang ekspresif untuk menu premium dan retail pack.",
    price: "Rp152.000/kg",
    accent: "#6f9b63",
  },
  {
    origin: "Flores Bajawa",
    type: "green",
    title: "Green Bean Bajawa",
    notes: ["clean", "caramel", "balanced"],
    body: "Green bean siap roasting untuk roastery dengan kebutuhan konsisten.",
    price: "Rp92.000/kg",
    accent: "#2f6d73",
  },
  {
    origin: "Toraja",
    type: "green",
    title: "Green Bean Toraja Sapan",
    notes: ["herbal", "dark cocoa", "sweet"],
    body: "Lot terbatas untuk roasting house dan coffee shop dengan profil bold.",
    price: "Rp105.000/kg",
    accent: "#7f4e37",
  },
];

const processSteps = [
  {
    title: "Kurasi kebun dan panen",
    text: "Tim sourcing memilih lot dari petani mitra berdasarkan kalender panen, metode pascapanen, dan kebutuhan profil rasa pelanggan.",
    points: ["Data origin dan lot dicatat", "Pembelian lebih transparan", "Sample awal disiapkan sebelum kontrak"],
  },
  {
    title: "Quality control dan cupping",
    text: "Biji kopi melewati pemeriksaan fisik, kadar air, defect, screen size, lalu diuji melalui cupping untuk memastikan karakter rasa.",
    points: ["Moisture target 10-12%", "Catatan rasa terdokumentasi", "Reject lot yang tidak stabil"],
  },
  {
    title: "Roasting, packing, atau green bean",
    text: "Pesanan disiapkan sesuai format kebutuhan: green bean, roast profile espresso, filter roast, retail pack, atau private label.",
    points: ["Kemasan 1 kg sampai karung", "Roast date jelas", "Opsi label bisnis"],
  },
  {
    title: "Distribusi dan pasokan rutin",
    text: "Pengiriman dilakukan dengan jadwal yang bisa disesuaikan. Untuk coffee shop, kami bantu menjaga stok mingguan atau bulanan.",
    points: ["Pengiriman nasional", "Reminder stok rutin", "Invoice untuk kebutuhan bisnis"],
  },
];

const productGrid = document.querySelector("[data-products]");
const filterButtons = document.querySelectorAll("[data-filter]");
const processPanel = document.querySelector("[data-process-panel]");
const timelineButtons = document.querySelectorAll("[data-step]");
const cupsInput = document.querySelector("[data-cups]");
const daysInput = document.querySelector("[data-days]");
const cupsOutput = document.querySelector("[data-cups-output]");
const daysOutput = document.querySelector("[data-days-output]");
const estimateOutput = document.querySelector("[data-estimate]");
const leadForm = document.querySelector("[data-lead-form]");
const formNote = document.querySelector("[data-form-note]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector(".main-nav");
const header = document.querySelector("[data-header]");

function renderProducts(filter = "all") {
  const visibleProducts = filter === "all" ? products : products.filter((product) => product.type === filter);

  productGrid.innerHTML = visibleProducts
    .map(
      (product) => `
        <article class="product-card" style="--accent: ${product.accent}">
          <div class="product-meta">
            <span class="tag">${product.origin}</span>
            <span class="tag">${product.type}</span>
          </div>
          <h3>${product.title}</h3>
          <p>${product.body}</p>
          <div class="cupping">
            ${product.notes.map((note) => `<span>${note}</span>`).join("")}
          </div>
          <div class="price-row">
            <strong>${product.price}</strong>
            <button class="mini-button" type="button" data-product="${product.title}">Pilih</button>
          </div>
        </article>
      `
    )
    .join("");
}

function renderProcess(step = 0) {
  const item = processSteps[step];
  processPanel.innerHTML = `
    <div>
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    </div>
    <ul>
      ${item.points.map((point) => `<li>${point}</li>`).join("")}
    </ul>
  `;
}

function updateEstimate() {
  const cups = Number(cupsInput.value);
  const days = Number(daysInput.value);
  const kilograms = (cups * days * 17.5) / 1000;

  cupsOutput.value = `${cups} cup`;
  daysOutput.value = `${days} hari`;
  estimateOutput.textContent = `${kilograms.toFixed(1)} kg`;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});

timelineButtons.forEach((button) => {
  button.addEventListener("click", () => {
    timelineButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderProcess(Number(button.dataset.step));
  });
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product]");
  if (!button) return;

  const message = `Halo Nusa Bean, saya tertarik dengan ${button.dataset.product}. Bisa kirim info sample dan harga grosir?`;
  window.location.href = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
});

[cupsInput, daysInput].forEach((input) => input.addEventListener("input", updateEstimate));

leadForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(leadForm);
  const name = data.get("name");
  const need = data.get("need");
  formNote.textContent = `Terima kasih, ${name}. Tim kami akan menyiapkan rekomendasi untuk kebutuhan ${need}.`;
  leadForm.reset();
});

navToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.addEventListener("click", () => {
  nav.classList.remove("open");
});

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 20);
});

renderProducts();
renderProcess();
updateEstimate();
