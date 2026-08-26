// cta.js — copy kickoff, open cursor.com/agents
document.addEventListener("click", async function (ev) {
  var btn = ev.target.closest(".cta");
  if (!btn) return;
  var card = btn.closest(".hotspot") || btn.closest(".cta-wrap") || btn.parentElement;
  var box = card ? card.querySelector(".kickoff") : null;
  var text = box ? box.value : "";
  try {
    await navigator.clipboard.writeText(text);
  } catch (_) {}
  var repo = btn.getAttribute("data-repo") || "this repo";
  var ref = btn.getAttribute("data-ref") || "the map branch";
  var status = card ? card.querySelector(".cta-status") : null;
  if (status) {
    status.hidden = false;
    status.textContent = "Prompt copied. Pick " + repo + ", starting ref " + ref + ", paste, run.";
  }
  window.open("https://cursor.com/agents", "_blank", "noopener");
});
