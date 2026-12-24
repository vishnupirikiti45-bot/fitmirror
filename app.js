const photoInput = document.querySelector("#photoInput");
const uploadTrigger = document.querySelector("#uploadTrigger");
const userPhoto = document.querySelector("#userPhoto");
const modelScene = document.querySelector("#modelScene");
const fitBadge = document.querySelector("#fitBadge");
const removePhoto = document.querySelector("#removePhoto");
const toast = document.querySelector("#toast");
let currentPhotoUrl = null;
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2800);
}

uploadTrigger.addEventListener("click", () => photoInput.click());

photoInput.addEventListener("change", () => {
  const [file] = photoInput.files;
  if (!file) return;
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    showToast("Choose a JPG, PNG, or WebP image.");
    photoInput.value = "";
    return;
  }
  if (file.size > 10 * 1024 * 1024) {
    showToast("That image is too large. Please choose one under 10 MB.");
    photoInput.value = "";
    return;
  }
  if (currentPhotoUrl) URL.revokeObjectURL(currentPhotoUrl);
  currentPhotoUrl = URL.createObjectURL(file);
  userPhoto.src = currentPhotoUrl;
  modelScene.classList.add("has-photo");
  fitBadge.querySelector("strong").textContent = "Your preview is ready";
  fitBadge.querySelector("small").textContent = "A visual styling preview";
  document.querySelector("#previewStatus").textContent = "YOUR PHOTO PREVIEW";
  removePhoto.hidden = false;
  showToast("Photo added. Your image stays in this browser.");
});

removePhoto.addEventListener("click", () => {
  modelScene.classList.remove("has-photo");
  userPhoto.removeAttribute("src");
  photoInput.value = "";
  if (currentPhotoUrl) URL.revokeObjectURL(currentPhotoUrl);
  currentPhotoUrl = null;
  fitBadge.querySelector("strong").textContent = "Made to feel like you";
  fitBadge.querySelector("small").textContent = "Upload a photo to get started";
  document.querySelector("#previewStatus").textContent = "YOUR FITTING ROOM";
  removePhoto.hidden = true;
});

document.querySelectorAll(".angle-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".angle-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    modelScene.classList.remove("angle-front", "angle-side", "angle-back");
    if (button.dataset.angle !== "front") modelScene.classList.add(`angle-${button.dataset.angle}`);
  });
});

document.querySelectorAll(".size-options button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".size-options button").forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
  });
});

const colorNames = { sage: "Sage", sand: "Sand", ink: "Ink", rose: "Rose" };
document.querySelectorAll(".swatch").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".swatch").forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    const color = button.dataset.color;
    document.querySelector(".color-row strong").textContent = colorNames[color];
    document.querySelector(".product-image-note").textContent = `COLOR: ${color.toUpperCase()}`;
    document.querySelector(".product-swatch-shirt").dataset.color = color;
    modelScene.classList.remove("color-sand", "color-ink", "color-rose");
    if (color !== "sage") modelScene.classList.add(`color-${color}`);
  });
});

document.querySelector("#personalizeButton").addEventListener("click", () => {
  const height = Number(document.querySelector("#heightInput").value);
  const weight = Number(document.querySelector("#weightInput").value);
  if (!height || !weight || height < 120 || height > 220 || weight < 30 || weight > 200) {
    showToast("Enter a height from 120–220 cm and weight from 30–200 kg.");
    return;
  }

  const bmi = weight / ((height / 100) ** 2);
  const size = bmi < 19 ? "S" : bmi < 24 ? "M" : bmi < 29 ? "L" : "XL";
  const labels = { S: "A closer, easy fit may suit you.", M: "A relaxed fit, just as it should be.", L: "A roomier fit may feel more comfortable.", XL: "Try this size, then check the brand chart." };
  document.querySelector("#recommendedSize").textContent = size;
  document.querySelector("#recommendationNote").textContent = labels[size];
  document.querySelectorAll(".size-options button").forEach((button) => button.classList.toggle("selected", button.dataset.size === size));
  showToast(`Fit suggestion updated to ${size}. Check the brand size chart before ordering.`);
});

document.querySelector("#saveButton").addEventListener("click", (event) => {
  const button = event.currentTarget;
  button.classList.toggle("saved");
  showToast(button.classList.contains("saved") ? "Linen Ease Tee saved to your styles." : "Removed from your saved styles.");
});

document.querySelector("#addToBag").addEventListener("click", () => {
  const selectedSize = document.querySelector(".size-options .selected").dataset.size;
  showToast(`Linen Ease Tee · ${selectedSize} added to your bag.`);
});

document.querySelector("#howItWorks").addEventListener("click", () => {
  showToast("Add a clear photo, enter your measurements, and explore your fit preview.");
});

document.querySelector("#sizeGuide").addEventListener("click", () => {
  showToast("Size varies by brand and garment. Check the brand's chart before buying.");
});

const previewStage = document.querySelector("#previewStage");
let pointerStartX = null;
previewStage.addEventListener("pointerdown", (event) => {
  if (event.target.closest("button")) return;
  pointerStartX = event.clientX;
  previewStage.setPointerCapture(event.pointerId);
});
previewStage.addEventListener("pointerup", (event) => {
  if (pointerStartX === null) return;
  const delta = event.clientX - pointerStartX;
  pointerStartX = null;
  if (Math.abs(delta) < 25) return;
  const angles = ["front", "side", "back"];
  const active = document.querySelector(".angle-button.active").dataset.angle;
  const index = angles.indexOf(active);
  const nextIndex = (index + (delta < 0 ? 1 : angles.length - 1)) % angles.length;
  document.querySelector(`[data-angle="${angles[nextIndex]}"]`).click();
});
