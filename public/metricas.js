window.va = window.va || function () {
  (window.vaq = window.vaq || []).push(arguments);
};

document.addEventListener("click", (event) => {
  if (event.target.closest('a[href="/download"]')) {
    window.va("event", { name: "Clique em baixar" });
  }
});

document.querySelector("#demonstracao video")?.addEventListener("playing", () => {
  window.va("event", { name: "Reprodução da demonstração" });
}, { once: true });
