const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const orderToast = document.querySelector(".order-toast");
const toastCount = document.querySelector(".toast-count");
const toastLabel = document.querySelector(".toast-label");
const whatsappNumber = "41768343195";
const orderItems = new Map();
const seasonalCollections = {
  namorados: {
    period: "COLEÇÃO DE FEVEREIRO",
    name: "Flecha do Amor",
    description: "Uma edição delicada para celebrar o amor nas pequenas coisas. O anjinho já mira uma flecha no coração.",
    aroma: "Rosa, baunilha & âmbar",
    particles: ["♡", "♡", "✧", "♡", "✧", "♡", "✧"],
    themeLabel: "Dia dos Namorados"
  },
  pascoa: {
    period: "COLEÇÃO DE PÁSCOA",
    name: "Manhã de Páscoa",
    description: "Um coelhinho curioso e ovos coloridos acompanham esta edição doce, feita para celebrar novos começos.",
    aroma: "Baunilha, mel & amêndoas",
    particles: ["◡", "✿", "◡", "✦", "◡", "✿", "✦"],
    themeLabel: "Páscoa"
  },
  primavera: {
    period: "COLEÇÃO DE PRIMAVERA",
    name: "Jardim Desperto",
    description: "Borboletas, flores e primeiros raios de sol anunciam esta edição floral e fresquinha.",
    aroma: "Jasmim, peônia & folhas verdes",
    particles: ["✿", "·", "✧", "❀", "·", "✿", "✧"],
    themeLabel: "Primavera"
  },
  maes: {
    period: "COLEÇÃO DE MAIO",
    name: "Colo de Mãe",
    description: "Corações delicados e um abraço cheio de carinho inspiram esta edição para presentear quem sempre cuida da gente.",
    aroma: "Rosa, leite de amêndoas & musk",
    particles: ["♡", "✿", "·", "♡", "✧", "✿", "♡"],
    themeLabel: "Dia das Mães"
  },
  verao: {
    period: "COLEÇÃO DE VERÃO",
    name: "Sol na Janela",
    description: "Sol, mar calmo e um barquinho à vela acompanham esta edição cítrica para os dias compridos de verão.",
    aroma: "Bergamota, figo & flor de laranjeira",
    particles: ["☀", "·", "✧", "☀", "·", "✦", "☀"],
    themeLabel: "Verão"
  },
  outono: {
    period: "COLEÇÃO DE OUTONO",
    name: "Folhas ao Vento",
    description: "Folhas douradas dançam ao vento nesta edição quentinha, feita para tardes frescas e sem pressa.",
    aroma: "Maçã, cardamomo & cedro",
    particles: ["✦", "❧", "·", "❧", "✧", "·", "❧"],
    themeLabel: "Outono"
  },
  halloween: {
    period: "COLEÇÃO DE OUTUBRO",
    name: "Castelo à Meia-Noite",
    description: "Uma vela misteriosa para acompanhar histórias de arrepiar, com castelo ao luar e criaturas voando pela noite.",
    aroma: "Abóbora, especiarias & baunilha",
    particles: ["✧", "☾", "·", "✦", "·", "☾", "✧"],
    themeLabel: "Halloween"
  },
  inverno: {
    period: "COLEÇÃO DE INVERNO",
    name: "Bosque Nevado",
    description: "Montanhas cobertas de neve, pinheiros e flocos tranquilos compõem esta edição para os dias gelados.",
    aroma: "Cedro, cashmere & baunilha",
    particles: ["❄", "·", "✧", "❄", "·", "❄", "✦"],
    themeLabel: "Inverno"
  },
  natal: {
    period: "COLEÇÃO DE DEZEMBRO",
    name: "Noite de Natal",
    description: "Papai Noel, duendes atarefados e um boneco de neve trazem a magia das festas para esta edição.",
    aroma: "Laranja, canela & pinho",
    particles: ["✦", "✧", "·", "✦", "·", "✧", "✦"],
    themeLabel: "Natal"
  }
};
const quotes = [
  {
    text: "Acendi a minha depois de um dia daqueles e, por alguns minutos, pareceu que o mundo inteiro podia esperar.",
    author: "Marina S.",
    note: "cliente desde a primeira compra"
  },
  {
    text: "A casa ficou com aquele cheirinho de domingo, mesmo numa terça-feira corrida. Já quero experimentar os outros aromas.",
    author: "Luiza R.",
    note: "cliente que virou fã"
  },
  {
    text: "Dei de presente para minha irmã e ela me ligou só para dizer que a embalagem já parecia um abraço.",
    author: "Camila T.",
    note: "presente com carinho"
  }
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

function updateOrder() {
  const count = Array.from(orderItems.values()).reduce((total, quantity) => total + quantity, 0);
  toastCount.textContent = String(count);
  toastLabel.textContent = count === 1 ? "item no seu pedido" : "itens no seu pedido";
  orderToast.classList.toggle("is-visible", count > 0);
}

document.querySelectorAll("[data-product]").forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.product;
    orderItems.set(name, (orderItems.get(name) || 0) + 1);
    updateOrder();
  });
});

document.querySelectorAll("[data-whatsapp]").forEach((button) => {
  button.addEventListener("click", () => {
    const contents = Array.from(orderItems.entries());
    const lines = contents.length
      ? contents.map(([name, quantity]) => `- ${quantity}x ${name}`).join("\n")
      : "Oi! Vim pelo site da Sayo e queria conhecer os aromas disponíveis.";
    const message = `Oi! Vim pelo site da Sayo e gostaria de conversar sobre meu pedido:\n${lines}\n\nPode me contar sobre disponibilidade e entrega na Suíça?`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });

  window.addEventListener("sayo:natal-add", (event) => {
    const product = event.detail && event.detail.product;
    if (!product) return;
    orderItems.set(product, (orderItems.get(product) || 0) + 1);
    updateOrder();
  });
});

function showQuote(index) {
  activeQuote = (index + quotes.length) % quotes.length;
  const quote = quotes[activeQuote];
  document.querySelector(".testimonial-copy blockquote").textContent = `“${quote.text}”`;
  const author = document.querySelector(".quote-author");
  author.firstChild.textContent = `${quote.author} `;
  author.querySelector("span").textContent = `— ${quote.note}`;
  document.querySelector(".quote-index").firstChild.textContent = String(activeQuote + 1).padStart(2, "0");
}

const quoteButtons = document.querySelectorAll(".quote-arrows button");
quoteButtons[0].addEventListener("click", () => showQuote(activeQuote - 1));
quoteButtons[1].addEventListener("click", () => showQuote(activeQuote + 1));

const seasonalExperience = document.querySelector(".seasonal-experience");
const seasonButtons = document.querySelectorAll("[data-season-choice]");
const seasonalParticles = document.querySelector(".season-particles");

function selectSeason(seasonKey) {
  const collection = seasonalCollections[seasonKey];
  if (!collection) return;

  seasonalExperience.dataset.season = seasonKey;
  document.querySelector("#seasonal-period").textContent = collection.period;
  document.querySelector("#seasonal-name").textContent = collection.name;
  document.querySelector("#seasonal-description").textContent = collection.description;
  document.querySelector("#seasonal-aroma").textContent = collection.aroma;
  const addButton = document.querySelector("[data-seasonal-add]");
  addButton.dataset.product = `${collection.name} — edição sazonal`;
  addButton.setAttribute("aria-label", `Adicionar vela exclusiva ${collection.themeLabel}, ${collection.name}, por CHF 18`);

  seasonButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.seasonChoice === seasonKey));
  });

  seasonalParticles.replaceChildren(...collection.particles.map((particle, index) => {
    const element = document.createElement("span");
    element.className = "season-particle";
    element.textContent = particle;
    element.style.setProperty("--particle-index", String(index));
    return element;
  }));
}

seasonButtons.forEach((button) => {
  button.addEventListener("click", () => selectSeason(button.dataset.seasonChoice));
});

selectSeason("natal");
