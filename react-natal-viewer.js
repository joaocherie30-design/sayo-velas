import React, { useRef, useState } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";

const h = React.createElement;

const models = [
  {
    id: "rosa",
    name: "Rosa Aurora",
    color: "#c98696",
    shadow: "#7d4657",
    light: "#f3ccd2"
  },
  {
    id: "perola",
    name: "Pérola Dourada",
    color: "#d7c7a4",
    shadow: "#87734f",
    light: "#f5edda"
  },
  {
    id: "rubi",
    name: "Rubí Natalino",
    color: "#9d3d45",
    shadow: "#51242b",
    light: "#d97476"
  }
];

const colors = [
  { id: "rosa", name: "Rosa", value: "#c98696", shadow: "#7d4657", light: "#f3ccd2" },
  { id: "perola", name: "Marfim", value: "#d7c7a4", shadow: "#87734f", light: "#f5edda" },
  { id: "rubi", name: "Vermelho", value: "#9d3d45", shadow: "#51242b", light: "#d97476" }
];

const details = [
  { id: "faixa", name: "Faixa dourada" },
  { id: "relevo", name: "Relevo" },
  { id: "laco", name: "Laço" },
  { id: "tassel", name: "Tassel" }
];

function NatalProductViewer() {
  const [modelId, setModelId] = useState("rosa");
  const [colorId, setColorId] = useState("rosa");
  const [detailId, setDetailId] = useState("faixa");
  const [rotation, setRotation] = useState({ x: -6, y: -18 });
  const [zoom, setZoom] = useState(1);
  const drag = useRef(null);

  const model = models.find((item) => item.id === modelId) || models[0];
  const color = colors.find((item) => item.id === colorId) || colors[0];
  const detail = details.find((item) => item.id === detailId) || details[0];

  function beginDrag(event) {
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      rotation
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event) {
    if (!drag.current || drag.current.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.current.startX;
    const dy = event.clientY - drag.current.startY;
    setRotation({
      x: Math.max(-32, Math.min(32, drag.current.rotation.x - dy * 0.18)),
      y: drag.current.rotation.y + dx * 0.32
    });
  }

  function endDrag(event) {
    if (drag.current && drag.current.pointerId === event.pointerId) drag.current = null;
  }

  function handleStageKey(event) {
    const step = event.shiftKey ? 12 : 4;
    if (event.key === "ArrowLeft") setRotation((current) => ({ ...current, y: current.y - step }));
    if (event.key === "ArrowRight") setRotation((current) => ({ ...current, y: current.y + step }));
    if (event.key === "ArrowUp") setRotation((current) => ({ ...current, x: Math.max(-32, current.x - step) }));
    if (event.key === "ArrowDown") setRotation((current) => ({ ...current, x: Math.min(32, current.x + step) }));
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) event.preventDefault();
  }

  function resetView() {
    setRotation({ x: -6, y: -18 });
    setZoom(1);
  }

  function addConfiguredProduct() {
    const productName = `${model.name} — ${color.name} — ${detail.name} — Natal`;
    window.dispatchEvent(new CustomEvent("sayo:natal-add", {
      detail: { product: productName }
    }));
  }

  const stage = h(
    "div",
    {
      className: "natal-3d-stage",
      role: "application",
      tabIndex: 0,
      "aria-label": "Visualizador 3D do ornamento. Arraste ou use as setas para girar.",
      onPointerDown: beginDrag,
      onPointerMove: moveDrag,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onKeyDown: handleStageKey
    },
    h(
      "div",
      {
        className: `natal-3d-world natal-world-${model.id}`,
        style: {
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${zoom})`,
          "--natal-color": color.value,
          "--natal-shadow": color.shadow,
          "--natal-light": color.light
        }
      },
      h("div", { className: "natal-hanger" },
        h("span", { className: "natal-hanger-loop" }),
        h("span", { className: "natal-hanger-chain" })
      ),
      h("div", { className: `natal-ornament natal-model-${model.id} detail-${detail.id}` },
        h("span", { className: "natal-ornament-top" }),
        h("span", { className: "natal-ornament-shine" }),
        h("span", { className: "natal-cord cord-one" }),
        h("span", { className: "natal-cord cord-two" }),
        h("span", { className: "natal-cord cord-three" }),
        h("span", { className: "natal-cord cord-four" }),
        h("span", { className: "natal-model-stars" },
          h("i"), h("i"), h("i"), h("i"), h("i")
        ),
        detail.id === "faixa" && h("span", { className: "natal-detail-faixa" }),
        detail.id === "relevo" && h("span", { className: "natal-detail-relevo" }),
        detail.id === "laco" && h("span", { className: "natal-detail-laco" },
          h("i"), h("i"), h("b")
        ),
        detail.id === "tassel" && h("span", { className: "natal-detail-tassel" },
          h("i"), h("i"), h("i"), h("i"), h("i")
        )
      )
    ),
    h("div", { className: "natal-3d-controls" },
      h("button", { type: "button", onClick: () => setZoom((value) => Math.max(.78, value - .1)), "aria-label": "Diminuir zoom" }, "−"),
      h("button", { type: "button", onClick: resetView, "aria-label": "Redefinir posição" }, "↻"),
      h("button", { type: "button", onClick: () => setZoom((value) => Math.min(1.22, value + .1)), "aria-label": "Aumentar zoom" }, "+")
    )
  );

  const modelPicker = h(
    "div",
    { className: "natal-picker", role: "radiogroup", "aria-label": "Modelo do ornamento" },
    h("span", { className: "natal-picker-label" }, "Modelo"),
    h("div", { className: "natal-picker-options" },
      models.map((item) => h("button", {
        type: "button",
        key: item.id,
        className: `natal-option natal-model-option ${modelId === item.id ? "is-active" : ""}`,
        role: "radio",
        "aria-checked": modelId === item.id,
        onClick: () => setModelId(item.id)
      }, h("span", { className: `natal-model-thumb thumb-${item.id}` }), h("b", null, item.name)))
    )
  );

  const colorPicker = h(
    "div",
    { className: "natal-picker", role: "radiogroup", "aria-label": "Cor do ornamento" },
    h("span", { className: "natal-picker-label" }, "Cor"),
    h("div", { className: "natal-picker-options natal-color-options" },
      colors.map((item) => h("button", {
        type: "button",
        key: item.id,
        className: `natal-color-swatch ${colorId === item.id ? "is-active" : ""}`,
        role: "radio",
        "aria-checked": colorId === item.id,
        "aria-label": item.name,
        title: item.name,
        style: { "--swatch": item.value },
        onClick: () => setColorId(item.id)
      }))
    )
  );

  const detailPicker = h(
    "div",
    { className: "natal-picker", role: "radiogroup", "aria-label": "Detalhe do ornamento" },
    h("span", { className: "natal-picker-label" }, "Detalhe"),
    h("div", { className: "natal-picker-options natal-detail-options" },
      details.map((item) => h("button", {
        type: "button",
        key: item.id,
        className: `natal-detail-option ${detailId === item.id ? "is-active" : ""}`,
        role: "radio",
        "aria-checked": detailId === item.id,
        onClick: () => setDetailId(item.id)
      }, item.name))
    )
  );

  return h(
    "div",
    { className: "natal-viewer" },
    h("div", { className: "natal-viewer-stage" }, stage),
    h("div", { className: "natal-viewer-config" },
      h("p", { className: "natal-viewer-kicker" }, "PERSONALIZE SUA PEÇA"),
      h("h4", null, model.name),
      modelPicker,
      colorPicker,
      detailPicker,
      h("button", { type: "button", className: "natal-viewer-add", onClick: addConfiguredProduct },
        h("span", null, "Adicionar personalizada"),
        h("strong", null, "CHF 18")
      )
    )
  );
}

const mount = document.querySelector("#natal-react-viewer");
if (mount) createRoot(mount).render(h(NatalProductViewer));
