const runQuery = document.querySelector("#runQuery");
const answerBox = document.querySelector("#answerBox");
const statusText = document.querySelector("#statusText");
const modelSelect = document.querySelector("#modelSelect");
const recencySelect = document.querySelector("#recencySelect");
const depthRange = document.querySelector("#depthRange");
const requestPreview = document.querySelector("#requestPreview");
const jsonOutput = document.querySelector("#jsonOutput");
const trustScore = document.querySelector("#trustScore");
const trustPanel = document.querySelector("#trustPanel");
const trustToggle = document.querySelector("#trustToggle");
const sourceStatus = document.querySelector("#sourceStatus");
const sourceDetail = document.querySelector("#sourceDetail");

const sources = [
  ["Nature Energy", "Peer-reviewed article. Supports tandem perovskite-silicon efficiency claim.", "Freshness: 2026 • Authority: High • Conflict: None"],
  ["NREL", "Official laboratory source. Validates record-cell direction and field reliability caveats.", "Freshness: 2026 • Authority: High • Conflict: None"],
  ["IEEE Spectrum", "Technology reporting source. Helpful context but not primary evidence.", "Freshness: Recent • Authority: Medium • Conflict: Low"]
];

function updatePreview() {
  requestPreview.textContent = `POST /chat/completions\nmodel: ${modelSelect.value}\nsearch_recency_filter: ${recencySelect.value.toLowerCase().replaceAll(" ", "_")}\ncitations: ${depthRange.value}`;
  const score = Number(depthRange.value) >= 6 ? 92 : 88;
  trustScore.textContent = score;
  jsonOutput.textContent = JSON.stringify({
    model: modelSelect.value,
    trust_score: score,
    citations: Number(depthRange.value),
    freshness: recencySelect.value,
    advisor: trustToggle.checked ? "enabled" : "hidden"
  }, null, 2);
}

runQuery.addEventListener("click", () => {
  statusText.textContent = "Searching...";
  answerBox.innerHTML = "<p>Retrieving sources and checking citation quality...</p>";
  setTimeout(() => {
    statusText.textContent = "Complete";
    answerBox.innerHTML = `
      <p><b>Answer:</b> The strongest current breakthroughs are in <mark>tandem perovskite-silicon cells</mark>, better stability under heat and humidity, and manufacturing methods that preserve lab efficiency at larger areas.</p>
      <p>The trust advisor marks this answer as shippable because journal and official lab sources agree on the direction, while one promotional source is isolated instead of used as primary evidence.</p>
      <p><b>Next step:</b> expose citations with freshness labels and keep the promotional claim out of the summary.</p>
    `;
  }, 520);
});

document.querySelectorAll("[data-cite]").forEach((button) => {
  button.addEventListener("click", () => {
    const [name, desc, meta] = sources[Number(button.dataset.cite)];
    sourceStatus.textContent = `Citation ${Number(button.dataset.cite) + 1}`;
    sourceDetail.innerHTML = `<strong>${name}</strong><p>${desc}</p><span>${meta}</span>`;
  });
});

[modelSelect, recencySelect, depthRange, trustToggle].forEach((control) => {
  control.addEventListener("input", updatePreview);
  control.addEventListener("change", updatePreview);
});

trustToggle.addEventListener("change", () => {
  trustPanel.style.display = trustToggle.checked ? "" : "none";
});

updatePreview();
