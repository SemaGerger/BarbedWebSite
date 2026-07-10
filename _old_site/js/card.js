document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("productRoot");
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("product");

  if (!productId) {
    root.innerHTML = "<p>Product not found.</p>";
    return;
  }

  const product = PRODUCTS.find(p => p.id === productId);

  if (!product) {
    root.innerHTML = "<p>Product not found.</p>";
    return;
  }

  document.title = product.title;

  const descriptionHtml = product.description
    .split("\n\n")
    .map(p => `<p>${p}</p>`)
    .join("");

  const imagesHtml = product.images
    .map(img => `
      <div class="item">
        <img src="${img}" alt="${product.title}">
      </div>
    `)
    .join("");

  root.innerHTML = `
  

   <!-- 🔷 PRODUCT CARD HEADER -->
    <div class="nav">
      <div class="headerContent">
        <span><img src="https://r.resimlink.com/xZXaHme.png" alt=""></span>
        <h1>THORNY HANDS CRAFT</h1>
        <span><img src="https://r.resimlink.com/xZXaHme.png" alt=""></span>
      </div>

      <div class="headerMenu">
        <a href="${product.aboutLink || '#'}" target="_blank">
          <img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEifkKHtocl-Ehq82CJwyqvku5nXQDsialY_myv2jU_btj7-ZMP47A5Cle9Y3GIxawkYcbF8j13HWryJoFQ7UQqUbsdiOqeJ7LlmZy4vnhz1y-28_D0IYT8kEDdKnPJ8nixMFrfmLe2EGuwoH75ikiWLcNLyQusVtGB4Of7keXrhb2xmgrVxs7vfM7r1Y_ZO/s1600/about-29-256.png">
        </a>

        <a href="${product.shopLink || '#'}" target="_blank">
          <img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi-i43geEBhvu-gdkOFev8sZTD6c9mmxR546RKZ2MNK7IhOKpdqL5eIo47Q563VVf9MNgvd-RnP4HH_pHLvMtpfV1_QgY3SzIVd5B49T8K4IwMk3n4iViwZjKdvhFZf1YMCVEEpkAam0uLMDAq5KHzLc7INNOe-yYAqWlTzVkTjSrde4TErxxgWzeMAiB2r/s320/kisspng-computer-icons-shopping-icon-design-tienda-5b206cc65195a5.2911389015288516543342.png">
        </a>

        <a href="${product.link}" target="_blank">
          <img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjKzqHcNRkwbFTUPrKPRG7AKp2fL35xVStCmzvlIajXs-lxjGaZvDhTG-ULK8F2MMzrZhj8UzOUpiNzrrvR6P3NR3iDjq84aDefo09UlXTpKe2m_Gm2Thk7sWp23X9VtKdbK2gWKm3Q-kWsEf0I-TymilYyZ67i_Xpp_nDEqa1c9zPF4qtq-HKtgCBLHVgb/s320/shopping-cart-icon-product-return-shopping-cart-png-32c2d621f780db39d4b1170c31bd1a1e.png">
        </a>
      </div>

      <div class="click">
        <p>
          If you want to see this product, you can go this
          <a href="${product.link}" target="_blank">link</a>
        </p>
      </div>
    </div>

    <!-- 🔷 PRODUCT CONTENT -->
    <section class="content">
      ${imagesHtml}
    </section>

    <section class="contentWriting">
      <h5>100% Quality</h5>
      <h5>100% Leather</h5>
      <h5>100% HandMade</h5>
      <h5>100% Style</h5>
    </section>

    <article>
      <h2 class="articleHeader">${product.title}</h2>
      <div class="articleDescription">
        ${descriptionHtml}
      </div>

      <a href="${product.link}" target="_blank" class="buyBtn">
        View on Etsy
      </a>
    </article>
  `;
});
