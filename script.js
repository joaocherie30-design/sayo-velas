const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const orderToast = document.querySelector(".order-toast");
const toastCount = document.querySelector(".toast-count");
const toastLabel = document.querySelector(".toast-label");
const cartDrawer = document.querySelector("[data-cart-drawer]");
const cartBackdrop = document.querySelector("[data-cart-backdrop]");
const cartItems = document.querySelector("[data-cart-items]");
const cartTotal = document.querySelector("[data-cart-total]");
const headerCartCount = document.querySelector(".cart-count");
const accountDialog = document.querySelector("[data-account-dialog]");
const whatsappNumber = "41768343195";

const orderItems = new Map();

const seasonalCollections = {
  namorados: {
    period: "COLEÇÃO DE FEVEREIRO", name: "Flecha do Amor",
    title: "Velas de Dia dos Namorados",
    description: "Uma edição delicada para celebrar o amor nas pequenas coisas.",
    aroma: "Rosa, baunilha & âmbar", themeLabel: "Dia dos Namorados",
    particles: ["♡", "♡", "✧", "♡", "✧", "♡", "✧"],
    products: [
      ["Carta de Amor", "Rosa & baunilha"],
      ["Entrelaçados", "Âmbar & flor de cerejeira"],
      ["Meu Aconchego", "Madeira suave & musk"]
    ]
  },
  pascoa: {
    period: "COLEÇÃO DE PÁSCOA", name: "Manhã de Páscoa",
    title: "Velas de Páscoa",
    description: "Um coelhinho curioso e ovos coloridos acompanham esta edição doce.",
    aroma: "Baunilha, mel & amêndoas", themeLabel: "Páscoa",
    particles: ["◡", "✿", "◡", "✦", "◡", "✿", "✦"],
    products: [
      ["Novo Começo", "Frescor de jardim"],
      ["Amêndoa doce", "Mel & baunilha"],
      ["Ninho de Flores", "Jasmim & frutas claras"]
    ]
  },
  primavera: {
    period: "COLEÇÃO DE PRIMAVERA", name: "Jardim Desperto",
    title: "Velas de Primavera",
    description: "Borboletas, flores e primeiros raios de sol anunciam esta edição floral.",
    aroma: "Jasmim, peônia & folhas verdes", themeLabel: "Primavera",
    particles: ["✿", "·", "✧", "❀", "·", "✿", "✧"],
    products: [
      ["Jardim em Flor", "Peônia & jasmim"],
      ["Folha Nova", "Ervas & folhas verdes"],
      ["Sol Entre Flores", "Flor de laranjeira"]
    ]
  },
  maes: {
    period: "COLEÇÃO DE MAIO", name: "Colo de Mãe",
    title: "Velas para o Dia das Mães",
    description: "Corações delicados e um abraço cheio de carinho inspiram esta edição.",
    aroma: "Rosa, leite de amêndoas & musk", themeLabel: "Dia das Mães",
    particles: ["♡", "✿", "·", "♡", "✧", "✿", "♡"],
    products: [
      ["Abraço de Mãe", "Rosa & amêndoas"],
      ["Casa Acolhedora", "Baunilha & musk"],
      ["Seu Jeito", "Flor branca & chá"]
    ]
  },
  verao: {
    period: "COLEÇÃO DE VERÃO", name: "Sol na Janela",
    title: "Velas de Verão",
    description: "Sol, mar calmo e um barquinho à vela acompanham esta edição cítrica.",
    aroma: "Bergamota, figo & flor de laranjeira", themeLabel: "Verão",
    particles: ["☀", "·", "✧", "☀", "·", "✦", "☀"],
    products: [
      ["Brisa do Mar", "Bergamota & sal"],
      ["Figo ao Sol", "Figo & folhas verdes"],
      ["Dia Longo", "Citrus & flor branca"]
    ]
  },
  outono: {
    period: "COLEÇÃO DE OUTONO", name: "Folhas ao Vento",
    title: "Velas de Outono",
    description: "Folhas douradas dançam ao vento nesta edição quentinha.",
    aroma: "Maçã, cardamomo & cedro", themeLabel: "Outono",
    particles: ["✦", "❧", "·", "❧", "✧", "·", "❧"],
    products: [
      ["Folhas de Bordô", "Maçã & especiarias"],
      ["Tarde na Mantinha", "Cardamomo & baunilha"],
      ["Bosque Seco", "Cedro & folha verde"]
    ]
  },
  halloween: {
    period: "COLEÇÃO DE OUTUBRO", name: "Castelo à Meia-Noite",
    title: "Velas de Halloween",
    description: "Uma vela misteriosa para acompanhar histórias de arrepiar.",
    aroma: "Abóbora, especiarias & baunilha", themeLabel: "Halloween",
    particles: ["✧", "☾", "·", "✦", "·", "☾", "✧"],
    products: [
      ["Noite Encantada", "Abóbora & especiarias"],
      ["Castelo Sombrio", "Cedro & fumaça doce"],
      ["Lua de Mel", "Baunilha & café"]
    ]
  },
  inverno: {
    period: "COLEÇÃO DE INVERNO", name: "Bosque Nevado",
    title: "Velas de Inverno",
    description: "Montanhas cobertas de neve, pinheiros e flocos tranquilos.",
    aroma: "Cedro, cashmere & baunilha", themeLabel: "Inverno",
    particles: ["❄", "·", "✧", "❄", "·", "❄", "✦"],
    products: [
      ["Neve Serena", "Algodão & musk"],
      ["Pinho do Bosque", "Cedro & resina"],
      ["Casa no Frio", "Cashmere & baunilha"]
    ]
  },
  natal: {
    period: "COLEÇÃO DE DEZEMBRO", name: "Noite de Natal",
    title: "Velas de Natal",
    description: "Papai Noel, duendes atarefados e um boneco de neve trazem magia às festas.",
    aroma: "Laranja, canela & pinho", themeLabel: "Natal",
    particles: ["✦", "✧", "·", "✦", "·", "✧", "✦"],
    products: [
      ["Noite de Natal", "Laranja & canela"],
      ["Pinha Festiva", "Pinho & especiarias"],
      ["Mesa de Celebração", "Baunilha & frutas vermelhas"]
    ]
  }
};

const quotes = [
  { text: "Acendi a minha depois de um dia daqueles e, por alguns minutos, pareceu que o mundo inteiro podia esperar.", author: "Marina S.", note: "cliente desde a primeira compra" },
  { text: "A casa ficou com aquele cheirinho de domingo, mesmo numa terça-feira corrida.", author: "Luiza R.", note: "cliente que virou fã" },
  { text: "Dei de presente para minha irmã e ela me ligou só para dizer que a embalagem parecia um abraço.", author: "Camila T.", note: "presente com carinho" }
];
let activeQuote = 0;

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  menuToggle.querySelector("use").setAttribute("href", isOpen ? "#icon-menu" : "#icon-close");
  mainNav.classList.toggle("is-open", !isOpen);
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
    menuToggle.querySelector("use").setAttribute("href", "#icon-menu");
  });
});

function getCartCount() {
  return Array.from(orderItems.values()).reduce((total, item) => total + item.quantity, 0);
}

function getCartTotal() {
  return Array.from(orderItems.values()).reduce((total, item) => total + item.quantity * item.price, 0);
}

function updateCart() {
  const count = getCartCount();
  if (toastCount) toastCount.textContent = String(count);
  if (toastLabel) toastLabel.textContent = count === 1 ? "item no seu pedido" : "itens no seu pedido";
  if (orderToast) orderToast.classList.toggle("is-visible", count > 0);
  if (headerCartCount) headerCartCount.textContent = String(count);
  if (cartTotal) cartTotal.textContent = `CHF ${getCartTotal()}`;

  if (!cartItems) return;
  if (orderItems.size === 0) {
    cartItems.innerHTML = '<div class="cart-empty">Seu carrinho está vazio.<br>Escolha uma vela especial.</div>';
    return;
  }

  cartItems.innerHTML = "";
  orderItems.forEach((item, name) => {
    const line = document.createElement("div");
    line.className = "cart-line";
    line.innerHTML = `
      <div class="cart-line-thumb">Sayo</div>
      <div class="cart-line-info"><strong></strong><span>CHF ${item.price} · unidade</span></div>
      <div class="cart-line-controls">
        <button type="button" data-cart-minus="${encodeURIComponent(name)}" aria-label="Diminuir ${name}">−</button>
        <span>${item.quantity}</span>
        <button type="button" data-cart-plus="${encodeURIComponent(name)}" aria-label="Aumentar ${name}">+</button>
      </div>`;
    line.querySelector("strong").textContent = name;
    cartItems.appendChild(line);
  });
}

function addItem(name, price = 18) {
  const current = orderItems.get(name);
  orderItems.set(name, current ? { ...current, quantity: current.quantity + 1 } : { quantity: 1, price });
  updateCart();
  if (cartDrawer) cartDrawer.setAttribute("aria-hidden", "false");
}

function openCart() {
  if (!cartDrawer || !cartBackdrop) return;
  cartDrawer.classList.add("is-open");
  cartBackdrop.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  if (!cartDrawer || !cartBackdrop) return;
  cartDrawer.classList.remove("is-open");
  cartBackdrop.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-cart-open]").forEach((button) => button.addEventListener("click", openCart));
document.querySelectorAll("[data-cart-close]").forEach((button) => button.addEventListener("click", closeCart));
if (cartBackdrop) cartBackdrop.addEventListener("click", closeCart);

cartItems?.addEventListener("click", (event) => {
  const minus = event.target.closest("[data-cart-minus]");
  const plus = event.target.closest("[data-cart-plus]");
  if (!minus && !plus) return;
  const encodedName = minus?.dataset.cartMinus || plus?.dataset.cartPlus;
  const name = decodeURIComponent(encodedName);
  const item = orderItems.get(name);
  if (!item) return;
  if (minus) {
    if (item.quantity <= 1) orderItems.delete(name);
    else orderItems.set(name, { ...item, quantity: item.quantity - 1 });
  } else {
    orderItems.set(name, { ...item, quantity: item.quantity + 1 });
  }
  updateCart();
});

document.querySelectorAll("[data-product]").forEach((button) => {
  button.addEventListener("click", () => addItem(button.dataset.product, 18));
});

document.querySelectorAll("[data-whatsapp]").forEach((button) => {
  button.addEventListener("click", () => {
    const contents = Array.from(orderItems.entries());
    const lines = contents.length
      ? contents.map(([name, item]) => `- ${item.quantity}x ${name} — CHF ${item.quantity * item.price}`).join("\n")
      : "Nenhum item selecionado.";
    const message = `Oi! Vim pelo site da Sayo e gostaria de conversar sobre meu pedido:\n${lines}\n\nPode confirmar disponibilidade e entrega na Suíça?`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });
});

function showQuote(index) {
  activeQuote = (index + quotes.length) % quotes.length;
  const quote = quotes[activeQuote];
  document.querySelector(".testimonial-copy blockquote").textContent = `“${quote.text}”`;
  const author = document.querySelector(".quote-author");
  author.firstChild.textContent = `${quote.author} `;
  author.querySelector("span").textContent = `— ${quote.note}`;
  document.querySelector(".quote-index").innerHTML = `${String(activeQuote + 1).padStart(2, "0")} <i></i> 03`;
}

const quoteButtons = document.querySelectorAll(".quote-arrows button");
quoteButtons[0].addEventListener("click", () => showQuote(activeQuote - 1));
quoteButtons[1].addEventListener("click", () => showQuote(activeQuote + 1));

const seasonalExperience = document.querySelector(".seasonal-experience");
const seasonButtons = document.querySelectorAll("[data-season-choice]");
const seasonalParticles = document.querySelector(".season-particles");
const collectionSection = document.querySelector("#season-collection");
const collectionEyebrow = document.querySelector("#season-collection-eyebrow");
const collectionTitle = document.querySelector("#season-collection-title");
const collectionCount = document.querySelector("#season-collection-count");
const productGrid = document.querySelector("#season-product-grid");

function renderSeasonCollection(seasonKey) {
  const collection = seasonalCollections[seasonKey];
  if (!collection || !productGrid) return;
  collectionEyebrow.textContent = collection.period;
  collectionTitle.textContent = collection.title;
  collectionCount.textContent = "3 velas sazonais";
  productGrid.innerHTML = "";

  collection.products.forEach(([name, notes], index) => {
    const card = document.createElement("article");
    card.className = "season-product-card";
    card.innerHTML = `
      <div class="season-product-image">
        <span class="season-product-badge">Edição de temporada</span>
        <div class="season-product-candle"><span>Sayo</span></div>
      </div>
      <div class="season-product-info">
        <div><h4></h4><p></p></div><strong>CHF 18</strong>
      </div>
      <button type="button" class="season-product-add" data-season-add="${index}">Adicionar ao carrinho</button>`;
    card.querySelector("h4").textContent = name;
    card.querySelector("p").textContent = notes;
    card.querySelector("[data-season-add]").addEventListener("click", () => addItem(`${name} — ${collection.themeLabel}`, 18));
    productGrid.appendChild(card);
  });
}

function selectSeason(seasonKey, discover = false) {
  const collection = seasonalCollections[seasonKey];
  if (!collection) return;
  seasonalExperience.dataset.season = seasonKey;
  document.querySelector("#seasonal-period").textContent = collection.period;
  document.querySelector("#seasonal-name").textContent = collection.name;
  document.querySelector("#seasonal-description").textContent = collection.description;
  document.querySelector("#seasonal-aroma").textContent = collection.aroma;
  seasonButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.seasonChoice === seasonKey)));
  seasonalParticles.replaceChildren(...collection.particles.map((particle, index) => {
    const element = document.createElement("span");
    element.className = "season-particle";
    element.textContent = particle;
    element.style.setProperty("--particle-index", String(index));
    return element;
  }));
  renderSeasonCollection(seasonKey);
  if (discover) collectionSection?.scrollIntoView({ behavior: "smooth", block: "start" });
}

seasonButtons.forEach((button) => {
  button.addEventListener("click", () => selectSeason(button.dataset.seasonChoice, true));
});

document.querySelector("[data-season-discover]")?.addEventListener("click", () => {
  const active = seasonalExperience.dataset.season;
  selectSeason(active, true);
});

selectSeason("natal");
updateCart();

const accountButton = document.querySelector("[data-account-open]");
accountButton?.addEventListener("click", () => {
  if (typeof accountDialog?.showModal === "function") accountDialog.showModal();
  else accountDialog?.setAttribute("open", "");
});
document.querySelector("[data-account-close]")?.addEventListener("click", () => accountDialog?.close());
