document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("productGrid");
  const buttons = document.querySelectorAll(".catBtn");

  if (!grid) {
    console.error("productGrid bulunamadı");
    return;
  }

  function createCard(product) {
    const mainImage = product.images?.[0] || "images/placeholder.jpg";
    const tagsHtml = (product.tags || [])
      .map(t => `<span>${t}</span>`)
      .join("");

    const card = document.createElement("article");
    card.className = "productCard";
    card.dataset.category = product.categories.join(" ");
    card.dataset.productId = product.id;

    // Kart tıklanınca → card.html
    card.addEventListener("click", () => {
      window.location.href = `card.html?product=${product.id}`;
    });

    card.innerHTML = `
      <div class="imageWrap">
        <img src="${mainImage}" alt="${product.title}">
      </div>

      <div class="cardBody">
        <h3>${product.title}</h3>
        <p>${product.description}</p>

        <div class="meta">
          ${tagsHtml}
        </div>

        <a href="${product.link}" target="_blank" class="etsyBtn">
          
           <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAMAAABF0y+mAAAAdVBMVEXzZAP1ZAD1YgD1XgD3gz32fDL2dij2cSP4kFT1bSL////83M31XQD0VgD2eyz+6+L4kVv2agD2bAD80br80sP1WgD3i1f7zbr5qHz6sY76tZD7ybP+7uf7vp74lWP2dzT4nXD5r4b++PT5pnr2f0P2gkz1aBW6vmIYAAAAyElEQVR4AaXSRQKDQAxA0ZKgaabuuN7/hrhb7W8fjG/Wkxb7CKEf4gA3sqJqdaqi69BDMGjQlvt/gtjtiQ7HotOZLtfhgsSF6IbljOoEryVW3+3vY7zXCICPJ84jv56IpfXRrOYUlp0vdQYdTXU98ufR2lsBUYiz6LlR7C/9mc+JwnoNsb9aDB2UcGmfmJt3x6UTkq5787qErJPPPYSr2BK9RJli0QE7hOQcUFGQR3ky9NH2H2Hdw/dfSQ8lYMY2ZobV1/cvrpYBWw4RxEG5YpkAAAAASUVORK5CYII=" alt="Etsy Shop Button">
        View on Etsy
           </a>
      </div>
    `;

    // Etsy butonu karta tıklamayı durdursun
    const etsyBtn = card.querySelector(".etsyBtn");
    etsyBtn.addEventListener("click", e => {
      e.stopPropagation();
    });

    return card;
  }

  function renderProducts(filter = "all") {
    grid.innerHTML = "";

    PRODUCTS.forEach(product => {
      if (filter !== "all" && !product.categories.includes(filter)) return;
      grid.appendChild(createCard(product));
    });
  }

  // İlk render
  renderProducts("all");

  // Kategori filtreleri
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts(btn.dataset.filter);
    });
  });
});
