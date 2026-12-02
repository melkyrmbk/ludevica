(() => {
  const id = window.LUDEVICA_GA4_ID;
  if (!/^G-[A-Z0-9]+$/.test(id || "")) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag("js", new Date());
  const debug = new URLSearchParams(location.search).get("debug") === "1";
  gtag("config", id, debug ? { debug_mode: true } : {});
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.append(script);

  function item(slug, name) {
    return { item_id: slug, item_name: name, item_brand: "LUDEVICA", item_variant: "30 ml", price: 119000 };
  }
  const product = document.body.dataset;
  if (product.item) {
    gtag("event", "view_item", { currency: "IDR", value: 119000, items: [item(product.item, product.name)] });
  }
  const cards = Array.from(document.querySelectorAll(".card[data-product]"));
  const list = { item_list_id: "koleksi", item_list_name: "Koleksi Parfum" };
  if (cards.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting);
      if (!visible.length) return;
      const items = visible.map(({ target }) => {
        observer.unobserve(target);
        return item(target.dataset.product, target.dataset.name);
      });
      gtag("event", "view_item_list", { ...list, items });
    }, { threshold: 0.15 });
    cards.forEach(card => observer.observe(card));
  }
  document.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link) return;
    if (link.dataset.product) {
      gtag("event", "select_item", { ...list, items: [item(link.dataset.product, link.dataset.name)] });
    }
    if (link.dataset.store === "shopee") {
      gtag("event", "shopee_click", { item_id: product.item, item_name: product.name });
    }
    if (link.dataset.channel) {
      gtag("event", "contact_click", { channel: link.dataset.channel, ...(product.item && { item_id: product.item }) });
    }
  });
})();
