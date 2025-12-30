document.addEventListener("DOMContentLoaded", () => {

  // Aktif sayfa
  const currentPage = location.pathname.split("/").pop() || "index.html";

  // index.html'de navbar yükleme
  if (currentPage === "index.html") {
    return;
  }

  const navbarContainer = document.getElementById("navbar");
  if (!navbarContainer) return;

  fetch("partials/navbar.html")
    .then(response => {
      if (!response.ok) {
        throw new Error("Navbar yüklenemedi");
      }
      return response.text();
    })
    .then(html => {
      navbarContainer.innerHTML = html;

      // Active link
      const links = navbarContainer.querySelectorAll("a");

      links.forEach(link => {
        if (link.getAttribute("href") === currentPage) {
          link.classList.add("active");
        }
      });
    })
    .catch(error => console.error(error));
});
