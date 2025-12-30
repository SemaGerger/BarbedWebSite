document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("styleGrid");
  if (!grid) return;

  STYLES.forEach(style => {
    const article = document.createElement("article");
    article.className = "styleCard";

    article.innerHTML = `
      <div class="styleImage">
        <img src="${style.image}">
        <div class="styleOverlay">
          <h3>${style.title}</h3>
        </div>
      </div>
    `;

    
    article.addEventListener("click", () => {
      window.location.href = `about-style.html?style=${style.id}`;
    });

    grid.appendChild(article);
  });
});
