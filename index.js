const elem = document.getElementById("element");
const code = document.getElementById("code");
const sliders = document.querySelectorAll(".sliders input");
const notyf = new Notyf({
  position: { x: "right", y: "top" },
});

sliders.forEach((slider) => slider.addEventListener("input", generateShadow));

function generateShadow() {
  const shadowParams = getShadowParams();
  const boxShadow = createBoxShadow(...shadowParams);
  applyShadow(elem, boxShadow);
}

function getShadowParams() {
  const hShadow = parseInt(document.getElementById("h-shadow").value);
  const vShadow = parseInt(document.getElementById("v-shadow").value);
  const blurRadius = parseInt(document.getElementById("blur-radius").value);
  const spreadRadius = parseInt(document.getElementById("spread-radius").value);
  const shadowColor = document.getElementById("shadow-color").value;
  const shadowColorOpacity = parseFloat(
    document.getElementById("shadow-color-opacity").value
  ).toFixed(1);
  const shadowInset = document.getElementById("shadow-inset").checked;
  return [
    hShadow,
    vShadow,
    blurRadius,
    spreadRadius,
    shadowColor,
    shadowColorOpacity,
    shadowInset,
  ];
}
function createBoxShadow(
  hShadow,
  vShadow,
  blurRadius,
  spreadRadius,
  color,
  opacity,
  inset
) {
  const shadow = inset ? "inset" : "";
  const rgbaColor = hexToRgba(color, opacity);

  return `${shadow} ${hShadow}px ${vShadow}px ${blurRadius}px ${spreadRadius}px ${rgbaColor}`;
}
function hexToRgba(color, opacity) {
  const r = parseInt(color.substring(1, 3), 16);
  const g = parseInt(color.substring(3, 5), 16);
  const b = parseInt(color.substring(5, 7), 16);

  return `rgba(${r},${g},${b},${opacity})`;
}
function applyShadow(element, boxShadow) {
  element.style.boxShadow = boxShadow;
  updateCode(boxShadow);
}

function updateCode(boxShadow) {
  const codeElement = document.getElementById("code");
  codeElement.value = `box-shadow: ${boxShadow};`;
}

function copyCode() {
  const codeElement = document.getElementById("code");
  codeElement.select();
  document.execCommand("copy");
  notyf.success("Copied Successfly");
}
