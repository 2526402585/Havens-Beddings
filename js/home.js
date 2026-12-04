document.addEventListener("DOMContentLoaded", () => {
  const featured = document.getElementById("featured-grid");
  if (featured) {
    featured.innerHTML = PRODUCTS.filter((p) => p.featured)
      .slice(0, 4)
      .map(productCard)
      .join("");
    initCarousels(featured);
  }

  const cats = document.getElementById("category-grid");
  if (cats) {
    cats.innerHTML = CATEGORIES.map((cat) => {
      const sample = PRODUCTS.find((p) => p.category === cat);
      const count = PRODUCTS.filter((p) => p.category === cat).length;
      const photo = sample.images[0];
      return `
        <a class="category" href="shop.html?category=${encodeURIComponent(cat)}"
          style="background-image: linear-gradient(180deg, rgba(0,0,0,.08), rgba(0,0,0,.72)), url('${photo}')">
          <span class="category-name">${cat}</span>
          <span class="category-count">${count} ${count === 1 ? "item" : "items"}</span>
        </a>`;
    }).join("");
  }
});
