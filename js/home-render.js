document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("bestSellersTrack");
  if (!track) return;

  PRODUCTS
    .filter(product => product.bestSeller)
    .forEach(product => {
      const mainImage = product.images?.[0] || "images/placeholder.jpg";

      const a = document.createElement("a");
      a.className = "homeHighlightItem";
      a.href = `product.html?product=${product.id}`;

      a.innerHTML = `
        <img src="${mainImage}" alt="${product.title}">
        <span class="tearTitle">${product.title}</span>
      `;

      track.appendChild(a);
    });
});
