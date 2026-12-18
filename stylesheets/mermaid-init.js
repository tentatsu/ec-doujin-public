(() => {
  async function render() {
    if (!window.mermaid) return;
    window.mermaid.initialize({ startOnLoad: false, securityLevel: "strict", flowchart: { useMaxWidth: false }, theme: "neutral" });
    const nodes = document.querySelectorAll(".mermaid:not([data-processed])");
    if (!nodes.length) return;
    try { await window.mermaid.run({ nodes }); }
    catch (error) { console.error("Mermaid rendering failed", error); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
