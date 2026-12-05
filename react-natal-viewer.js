import React, { useEffect, useState } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";

const h = React.createElement;

const models = [
  { id: "gotas", name: "Gotas / Cascata", image: "images/vela-rosa.jpg" },
  { id: "matelasse", name: "Matelassê / Losangos", image: "images/vela-perola.jpg" },
  { id: "faixas", name: "Faixas / Estrelas", image: "images/vela-rubi.jpg" }
];

const colors = [
  { id: "vermelho", name: "Vermelho Natal", hex: "#B91C1C", filter: "saturate(1.12) sepia(.08)" },
  { id: "perola", name: "Pérola / Champanhe", hex: "#F3E5AB", filter: "sepia(.18) saturate(.72) brightness(1.08)" },
  { id: "rosa", name: "Rosa Claro", hex: "#F4C2C2", filter: "saturate(.72) hue-rotate(320deg) brightness(1.04)" },
  { id: "dourado", name: "Dourado", hex: "#D4AF37", filter: "sepia(.45) saturate(1.05) brightness(1.06)" }
];

/*
  Mapeamento fácil de editar.
  Cada combinação real pode apontar para uma foto específica.
  Combinações sem foto usam o fallback do modelo correspondente.
*/
const imageConfig = {
  "gotas-rosa": "images/vela-rosa.jpg",
  "gotas-perola": "images/vela-perola.jpg",
  "gotas-vermelho": "images/vela-rubi.jpg",
  "matelasse-perola": "images/vela-perola.jpg",
  "matelasse-rosa": "images/vela-rosa.jpg",
  "matelasse-vermelho": "images/vela-rubi.jpg",
  "matelasse-dourado": "images/vela-perola.jpg",
  "faixas-vermelho": "images/vela-rubi.jpg",
  "faixas-rosa": "images/vela-rosa.jpg",
  "faixas-perola": "images/vela-perola.jpg",
  "faixas-dourado": "images/vela-perola.jpg"
};

function NatalProductPage() {
  const [modelId, setModelId] = useState("gotas");
  const [colorId, setColorId] = useState("rosa");
  const [goldCap, setGoldCap] = useState(true);
  const [tassel, setTassel] = useState(false);
  const [imageVisible, setImageVisible] = useState(true);

  const model = models.find((item) => item.id === modelId) || models[0];
  const color = colors.find((item) => item.id === colorId) || colors[2];

  const exactKey = `${modelId}-${colorId}`;
  const image = imageConfig[exactKey] || model.image;
  const exactPhoto = Boolean(imageConfig[exactKey]);

  useEffect(() => {
    setImageVisible(false);
    const timeout = window.setTimeout(() => setImageVisible(true), 170);
    return () => window.clearTimeout(timeout);
  }, [modelId, colorId, goldCap, tassel]);

  function addToCart() {
    const productName = `Vela ${model.name} • ${color.name}${tassel ? " • Com pingente/tassel" : ""}${goldCap ? " • Tampa dourada" : ""} — Natal`;
    window.dispatchEvent(new CustomEvent("sayo:natal-add", { detail: { product: productName } }));
  }

  function askWhatsApp() {
    const summary = `Vela ${model.name} • ${color.name}${tassel ? " • Com pingente/tassel" : " • Sem pingente"}${goldCap ? " • Tampa dourada" : " • Sem tampa dourada"}`;
    const message = `Oi! Vim pelo site da Sayo e gostaria de pedir: ${summary}. Pode confirmar disponibilidade e entrega na Suíça?`;
    window.open(`https://wa.me/41768343195?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  const badgeDetails = [
    goldCap ? "Tampa dourada" : null,
    tassel ? "Com pingente" : null
  ].filter(Boolean);

  return h(
    "div",
    { className: "natal-product-page" },
    h(
      "div",
      { className: "natal-product-gallery" },
      h(
        "div",
        { className: "natal-photo-card" },
        h("span", { className: "natal-photo-kicker" }, "EDIÇÃO DE NATAL"),
        h(
          "div",
          { className: `natal-photo-frame ${imageVisible ? "is-visible" : "is-changing"}` },
          h("img", {
            src: image,
            alt: `Vela ornamental ${model.name}, cor ${color.name}`,
            style: {
              filter: exactPhoto ? "none" : `${color.filter} saturate(.82)`
            }
          }),
          h(
            "span",
            { className: "natal-photo-badge" },
            badgeDetails.length ? badgeDetails.join(" · ") : "Sem acessórios extras"
          )
        )
      ),
      h(
        "div",
        { className: "natal-photo-thumbs", "aria-label": "Fotos por modelo" },
        models.map((item) =>
          h("button", {
            type: "button",
            key: item.id,
            className: `natal-photo-thumb ${modelId === item.id ? "is-active" : ""}`,
            "aria-label": `Ver modelo ${item.name}`,
            "aria-pressed": modelId === item.id,
            onClick: () => setModelId(item.id)
          }, h("img", { src: item.image, alt: "" }))
        )
      )
    ),
    h(
      "div",
      { className: "natal-product-config" },
      h("p", { className: "natal-product-kicker" }, "VELA ARTESANAL · ORNAMENTO DE NATAL"),
      h("h3", null, model.name),
      h("p", { className: "natal-product-price" }, "CHF 18"),
      h("p", { className: "natal-product-intro" }, "Personalize a peça e veja o acabamento escolhido antes do pedido."),

      h(
        "fieldset",
        { className: "natal-option-group" },
        h("legend", null, "Modelo"),
        h(
          "div",
          { className: "natal-model-list" },
          models.map((item) =>
            h("button", {
              type: "button",
              key: item.id,
              className: `natal-model-card ${modelId === item.id ? "is-active" : ""}`,
              "aria-pressed": modelId === item.id,
              onClick: () => setModelId(item.id)
            },
            h("img", { src: item.image, alt: "" }),
            h("span", null, item.name))
          )
        )
      ),

      h(
        "fieldset",
        { className: "natal-option-group" },
        h("legend", null, "Cor"),
        h(
          "div",
          { className: "natal-swatch-list", role: "radiogroup", "aria-label": "Cor da vela" },
          colors.map((item) =>
            h("button", {
              type: "button",
              key: item.id,
              className: `natal-swatch ${colorId === item.id ? "is-active" : ""}`,
              role: "radio",
              "aria-checked": colorId === item.id,
              "aria-label": item.name,
              title: item.name,
              style: { "--swatch": item.hex },
              onClick: () => setColorId(item.id)
            }, h("span", null))
          )
        ),
        h("p", { className: "natal-selected-color" }, color.name)
      ),

      h(
        "fieldset",
        { className: "natal-option-group natal-extra-group" },
        h("legend", null, "Detalhes"),
        h(
          "div",
          { className: "natal-toggle-grid" },
          h(
            "button",
            {
              type: "button",
              className: `natal-toggle ${goldCap ? "is-active" : ""}`,
              role: "switch",
              "aria-checked": goldCap,
              onClick: () => setGoldCap((value) => !value)
            },
            h("span", null, "Tampa Dourada Metálica"),
            h("i", null)
          ),
          h(
            "button",
            {
              type: "button",
              className: `natal-toggle ${tassel ? "is-active" : ""}`,
              role: "switch",
              "aria-checked": tassel,
              onClick: () => setTassel((value) => !value)
            },
            h("span", null, "Pingente / Tassel Dourado"),
            h("i", null)
          )
        )
      ),

      h(
        "div",
        { className: "natal-product-summary" },
        h("span", null, "Sua seleção"),
        h("strong", null, `Vela ${model.name} • ${color.name}${tassel ? " • Com Pingente" : ""}`),
        h("p", null, exactPhoto ? "Foto real da combinação selecionada." : "Foto de referência do modelo, com cor aproximada.")
      ),

      h(
        "div",
        { className: "natal-product-actions" },
        h("button", { type: "button", className: "natal-add-button", onClick: addToCart }, "Adicionar ao carrinho"),
        h("button", { type: "button", className: "natal-whatsapp-button", onClick: askWhatsApp }, "Pedir no WhatsApp")
      )
    )
  );
}

const mount = document.querySelector("#natal-react-viewer");
if (mount) createRoot(mount).render(h(NatalProductPage));
