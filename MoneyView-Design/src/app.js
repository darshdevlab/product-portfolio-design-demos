const screens = Array.from(document.querySelectorAll(".screen"));
const navButtons = Array.from(document.querySelectorAll("[data-go]"));
const amountRange = document.querySelector("#amountRange");
const tenureRange = document.querySelector("#tenureRange");
const amountValue = document.querySelector("#amountValue");
const tenureValue = document.querySelector("#tenureValue");
const emiValue = document.querySelector("#emiValue");
const deltaValue = document.querySelector("#deltaValue");
const dtiValue = document.querySelector("#dtiValue");
const riskLabel = document.querySelector("#riskLabel");
const offerAmount = document.querySelector("#offerAmount");
const consentCheck = document.querySelector("#consentCheck");
const acceptOffer = document.querySelector("#acceptOffer");

function formatINR(value) {
  return "INR " + Number(value).toLocaleString("en-IN");
}

function showScreen(name) {
  screens.forEach((screen) => {
    screen.classList.toggle("is-active", screen.dataset.screen === name);
    if (screen.dataset.screen === name) screen.scrollTop = 0;
  });
}

function updateCalculator() {
  const amount = Number(amountRange.value);
  const tenure = Number(tenureRange.value);
  const emi = Math.round(7060 + amount / 54 + (48 - tenure) * 24);
  const delta = emi - 8254;
  const dti = Math.round((28 + delta / 850) * 10) / 10;

  amountValue.textContent = formatINR(amount);
  tenureValue.textContent = `${tenure} months`;
  emiValue.textContent = formatINR(emi);
  deltaValue.textContent = `${delta >= 0 ? "+ " : "- "}${formatINR(Math.abs(delta))}`;
  dtiValue.textContent = `${dti}%`;
  offerAmount.textContent = formatINR(amount);

  if (dti >= 38) {
    riskLabel.textContent = "Reduce amount or extend tenure";
    riskLabel.style.color = "var(--danger)";
  } else {
    riskLabel.textContent = "Safe to continue";
    riskLabel.style.color = "var(--green)";
  }
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => showScreen(button.dataset.go));
});

amountRange.addEventListener("input", updateCalculator);
tenureRange.addEventListener("input", updateCalculator);

consentCheck.addEventListener("change", () => {
  acceptOffer.disabled = !consentCheck.checked;
});

acceptOffer.addEventListener("click", () => showScreen("success"));

updateCalculator();
showScreen("home");
