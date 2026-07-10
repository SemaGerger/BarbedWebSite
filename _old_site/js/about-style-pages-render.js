document.addEventListener("DOMContentLoaded", () => {
  const styleId = new URLSearchParams(location.search).get("style");
  if (!styleId) return;

  const style = STYLES.find(s => s.id === styleId);
  if (!style) return;

  /* HERO */
  const hero = document.getElementById("styleHero");
  hero.innerHTML = `
    <div class="styleHeroInner">
      <div class="styleHeroText">
        <h1>${style.title}</h1>
        <p>${style.heroText}</p>
      </div>

      <div class="styleHeroImage">
        <img src="${style.image}" alt="${style.title} style">
      </div>
    </div>
  `;

  /* PRODUCTS */
  const grid = document.getElementById("styleProductGrid");
  const title = document.getElementById("styleProductsTitle");

  title.textContent = `${style.title} Pieces`;

  PRODUCTS
    .filter(p => p.categories.includes(styleId))
    .forEach(product => {
      const a = document.createElement("a");
      a.className = "styleProductCard";
      a.href = product.link;
      a.target = "_blank";

      a.innerHTML = `
        <img src="${product.image}" alt="${product.title}">
        <span>${product.title}</span>
      `;

      grid.appendChild(a);
    });
});
