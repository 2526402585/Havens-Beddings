// Havens Beddings product catalogue.
// Each product has an `images` array — the first image is used for the cart
// thumbnail, and every image appears in the swipeable product gallery.
const PRODUCTS = [
  {
    id: 1,
    name: "Havens Signature Bedsheet Set",
    category: "Bedsheets",
    price: 450,
    featured: true,
    description:
      "A breathable cotton set with a smooth sateen finish. Includes a fitted sheet, flat sheet and two pillowcases.",
    images: [
      "images/f.jpg",
    ],
  },
  {
    id: 2,
    name: "Cloudsoft Duvet Cover Set",
    category: "Duvets & Comforters",
    price: 620,
    featured: false,
    description:
      "A soft, cloud-like duvet cover with matching pillowcases. Warm without the weight.",
    images: [
      "images/products/2a.jpg",
      "images/products/2b.jpg",
      "images/products/2c.jpg",
    ],
  },
  {
    id: 3,
    name: "Premium Bedspread Set",
    category: "Bedspreads",
    price: 580,
    featured: true,
    description:
      "A richly patterned bedspread that adds instant warmth and colour to the bedroom.",
    images: [
      "images/d.jpg",
    ],
  },
  {
    id: 4,
    name: "Hotel Collection Bedsheet Set",
    category: "Bedsheets",
    price: 520,
    featured: false,
    description:
      "Crisp, hotel-style sheets that feel cool and inviting every night.",
    images: [
      "images/products/4a.jpg",
      "images/products/4b.jpg",
      "images/products/4c.jpg",
    ],
  },
  {
    id: 5,
    name: "Quilted Comforter Set",
    category: "Duvets & Comforters",
    price: 780,
    featured: true,
    description:
      "A plush quilted comforter with a cosy, textured finish. Perfect for cooler evenings.",
    images: [
      "images/c.jpeg",
    ],
  },
  {
    id: 6,
    name: "Luxe Bedspread",
    category: "Bedspreads",
    price: 650,
    featured: false,
    description:
      "An elegant floral bedspread with a soft hand-feel and a generous drape.",
    images: [
      "images/products/6a.jpg",
      "images/products/6b.jpg",
      "images/products/6c.jpg",
    ],
  },
  {
    id: 7,
    name: "Everyday Cotton Bedsheet Set",
    category: "Bedsheets",
    price: 380,
    featured: false,
    description:
      "Easy-care cotton sheets made for everyday comfort and repeated washes.",
    images: [
      "images/products/7a.jpg",
      "images/products/7b.jpg",
      "images/products/7c.jpg",
    ],
  },
  {
    id: 8,
    name: "Warm Touch Heavy Duvet",
    category: "Duvets & Comforters",
    price: 850,
    featured: false,
    description:
      "A heavyweight duvet for extra warmth on chilly nights, with a soft brushed cover.",
    images: [
      "images/a.jpg",
    ],
  },
  {
    id: 9,
    name: "Blackout Curtain Pair",
    category: "Curtains",
    price: 450,
    featured: true,
    description:
      "Room-darkening curtains that block light and help keep the room cool.",
    images: [
      "images/products/9a.jpg",
      "images/products/9b.jpg",
      "images/products/9c.jpg",
    ],
  },
  {
    id: 10,
    name: "Sheer Voile Curtain Panel",
    category: "Curtains",
    price: 280,
    featured: false,
    description:
      "Light, airy voile that softens daylight while adding a gentle layer of privacy.",
    images: [
      "images/products/10a.jpg",
      "images/products/10b.jpg",
      "images/products/10c.jpg",
    ],
  },
  {
    id: 11,
    name: "Eyelet Lined Curtain Set",
    category: "Curtains",
    price: 390,
    featured: false,
    description:
      "Ready-to-hang eyelet curtains with a lined finish for a fuller, tailored look.",
    images: [
      "images/products/11a.jpg",
      "images/products/11b.jpg",
      "images/products/11c.jpg",
    ],
  },
  {
    id: 12,
    name: "Light-Plain Curtains",
    category: "Curtains",
    price: 520,
    featured: false,
    description:
      "Light, plain curtains designed to keep bedrooms cozy and comfortable.",
    images: [
      "images/i.jpg",
    ],
  },
  {
    id: 13,
    name: "Rod-Pocket Curtain Pair",
    category: "Curtains",
    price: 340,
    featured: false,
    description:
      "A classic rod-pocket pair that hangs neatly and filters outside light.",
    images: [
      "images/products/13a.jpg",
      "images/products/13b.jpg",
      "images/products/13c.jpg",
    ],
  },
  {
    id: 14,
    name: "Lined Luxury Curtain Set",
    category: "Curtains",
    price: 680,
    featured: false,
    description:
      "A premium lined curtain set with a graceful drape and a polished finish.",
    images: [
      "images/products/14a.jpg",
      "images/products/14b.jpg",
      "images/products/14c.jpg",
    ],
  },
];

const CATEGORIES = [...new Set(PRODUCTS.map((p) => p.category))];

function formatPrice(n) {
  return (
    "GH\u20B5 " +
    Number(n).toLocaleString("en-GH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

// Builds the image area for a cart thumbnail (first image or a placeholder).
function productMedia(p) {
  const src = (p.images && p.images[0]) || p.image;
  if (src) {
    return `<img src="${src}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue || 24}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function carouselSlides(p) {
  return p.images
    .map(
      (src, i) => `
      <figure class="slide">
        <img src="${src}" alt="${p.name} — image ${i + 1}" loading="lazy" decoding="async" draggable="false">
      </figure>`
    )
    .join("");
}

function carouselDots(p) {
  return p.images
    .map(
      (_, i) => `
      <button class="carousel-dot${i === 0 ? " active" : ""}" type="button"
        data-carousel-dot="${i}" aria-label="Go to image ${i + 1} of ${p.images.length}"
        ${i === 0 ? 'aria-current="true"' : ""}></button>`
    )
    .join("");
}

function productCard(p) {
  const multiple = p.images.length > 1;
  return `
    <article class="card">
      <div class="card-media">
        <div class="carousel" data-carousel>
          <div class="carousel-track" tabindex="0" role="group"
            aria-roledescription="carousel" aria-label="${p.name} images">
            ${carouselSlides(p)}
          </div>
          ${
            multiple
              ? `<button class="carousel-btn prev" type="button" data-carousel-prev aria-label="Previous image">‹</button>
                 <button class="carousel-btn next" type="button" data-carousel-next aria-label="Next image">›</button>
                 <div class="carousel-dots">${carouselDots(p)}</div>`
              : ""
          }
        </div>
      </div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" type="button" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}

// Wires up every gallery inside `root`. Safe to call again after a re-render.
function initCarousels(root = document) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  root.querySelectorAll("[data-carousel]").forEach((carousel) => {
    if (carousel.dataset.ready === "true") return;
    carousel.dataset.ready = "true";

    const track = carousel.querySelector(".carousel-track");
    if (!track) return;
    const slides = [...track.querySelectorAll(".slide")];
    if (!slides.length) return;

    const dots = [...carousel.querySelectorAll("[data-carousel-dot]")];

    const currentIndex = () => {
      if (!track.clientWidth) return 0;
      return Math.min(
        slides.length - 1,
        Math.max(0, Math.round(track.scrollLeft / track.clientWidth))
      );
    };

    const setActiveDot = (index) => {
      dots.forEach((dot, i) => {
        const active = i === index;
        dot.classList.toggle("active", active);
        if (active) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    };

    const goTo = (index) => {
      const target = (index + slides.length) % slides.length;
      track.scrollTo({
        left: target * track.clientWidth,
        behavior: reduceMotion ? "auto" : "smooth",
      });
      setActiveDot(target);
    };

    let frame;
    track.addEventListener(
      "scroll",
      () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => setActiveDot(currentIndex()));
      },
      { passive: true }
    );

    carousel
      .querySelector("[data-carousel-prev]")
      ?.addEventListener("click", () => goTo(currentIndex() - 1));
    carousel
      .querySelector("[data-carousel-next]")
      ?.addEventListener("click", () => goTo(currentIndex() + 1));
    dots.forEach((dot, i) => dot.addEventListener("click", () => goTo(i)));

    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo(currentIndex() - 1);
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goTo(currentIndex() + 1);
      }
    });

    setActiveDot(0);
  });
}
