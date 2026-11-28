document.addEventListener("DOMContentLoaded", () => {
  const slides = [
    {
      title: "Upgrade your everyday",
      subtitle: "Discover deals on electronics, home essentials and more.",
      bg: "linear-gradient(110deg, #c7d8e8 0%, #e9e4d9 52%, #e8c9a9 100%)",
    },
    {
      title: "Big savings on mobiles",
      subtitle: "Latest smartphones, accessories and exchange offers.",
      bg: "linear-gradient(110deg, #d4dcef 0%, #e4e0ef 52%, #c9b8e0 100%)",
    },
    {
      title: "Fresh looks for the season",
      subtitle: "Up to 60% off on fashion and footwear.",
      bg: "linear-gradient(110deg, #f3dcd2 0%, #f1e6d8 52%, #e6c2a8 100%)",
    },
    {
      title: "Make your home smarter",
      subtitle: "Smart speakers, lighting and appliances at great prices.",
      bg: "linear-gradient(110deg, #cfe3e0 0%, #e2ebe3 52%, #b9d6c8 100%)",
    },
  ];

  const hero = document.querySelector(".hero");
  const heroTitle = document.getElementById("heroTitle");
  const heroSubtitle = document.getElementById("heroSubtitle");
  const dotsWrap = document.getElementById("slideDots");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  const heroCopy = document.querySelector(".hero-copy");

  let current = 0;
  let timer = null;
  const AUTO_MS = 5000;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to banner ${i + 1}`);
    dot.addEventListener("click", () => {
      showSlide(i);
      restartAuto();
    });
    dotsWrap.appendChild(dot);
  });

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    const s = slides[current];

    heroCopy.style.transition = "opacity .25s ease";
    heroCopy.style.opacity = "0";
    setTimeout(() => {
      heroTitle.textContent = s.title;
      heroSubtitle.textContent = s.subtitle;
      hero.style.background = s.bg;
      heroCopy.style.opacity = "1";
    }, 250);

    [...dotsWrap.children].forEach((d, i) =>
      d.classList.toggle("active", i === current)
    );
  }

  function startAuto() {
    timer = setInterval(() => showSlide(current + 1), AUTO_MS);
  }
  function restartAuto() {
    clearInterval(timer);
    startAuto();
  }

  prevBtn.addEventListener("click", () => {
    showSlide(current - 1);
    restartAuto();
  });
  nextBtn.addEventListener("click", () => {
    showSlide(current + 1);
    restartAuto();
  });
  hero.addEventListener("mouseenter", () => clearInterval(timer));
  hero.addEventListener("mouseleave", restartAuto);

  document.addEventListener("keydown", (e) => {
    if (e.target.matches("input, select, textarea")) return;
    if (e.key === "ArrowLeft") prevBtn.click();
    if (e.key === "ArrowRight") nextBtn.click();
  });


  dotsWrap.children[0].classList.add("active");
  startAuto();


  const toast = document.createElement("div");
  Object.assign(toast.style, {
    position: "fixed",
    bottom: "24px",
    left: "50%",
    transform: "translateX(-50%) translateY(20px)",
    background: "#131921",
    color: "#fff",
    padding: "12px 20px",
    borderRadius: "6px",
    fontSize: "14px",
    opacity: "0",
    pointerEvents: "none",
    transition: "opacity .25s ease, transform .25s ease",
    zIndex: "1000",
    boxShadow: "0 4px 14px rgba(0,0,0,.3)",
  });
  document.body.appendChild(toast);

  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.style.opacity = "1";
    toast.style.transform = "translateX(-50%) translateY(0)";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(-50%) translateY(20px)";
    }, 2200);
  }


  const cartCount = document.getElementById("cartCount");
  const cartButton = document.getElementById("cartButton");
  let cart = [];

  try {
    cart = JSON.parse(localStorage.getItem("amazonCloneCart")) || [];
  } catch (e) {
    cart = [];
  }

  function saveCart() {
    try {
      localStorage.setItem("amazonCloneCart", JSON.stringify(cart));
    } catch (e) {

    }
  }

  function renderCartCount() {
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = total;
  }

  document.querySelectorAll(".add-button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const product = btn.closest(".product");
      const name = product.querySelector("h3").textContent.trim();
      const existing = cart.find((i) => i.name === name);
      if (existing) existing.qty += 1;
      else cart.push({ name, qty: 1 });

      saveCart();
      renderCartCount();
      showToast(`Added to cart: ${name}`);

      const original = btn.textContent;
      btn.textContent = "Added ✓";
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = original;
        btn.disabled = false;
      }, 1000);
    });
  });

  cartButton.addEventListener("click", () => {
    if (!cart.length) {
      showToast("Your cart is empty");
      return;
    }
    const lines = cart.map((i) => `${i.name} × ${i.qty}`).join(", ");
    showToast(`Cart: ${lines}`);
  });

  renderCartCount();


  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");
  const searchCategory = searchForm.querySelector("select");

  const searchableItems = document.querySelectorAll(
    ".category-card, .product"
  );

  const categoryKeywords = {
    Electronics: ["electronic", "headphone", "phone", "watch", "laptop", "speaker", "audio", "smart", "appliance"],
    Fashion: ["fashion", "footwear", "style", "shoe"],
    Home: ["home", "decor", "lighting", "storage", "kitchen", "appliance", "cushion"],
  };

  function applySearch() {
    const query = searchInput.value.trim().toLowerCase();
    const category = searchCategory.value;
    let matches = 0;

    searchableItems.forEach((item) => {
      const text = item.textContent.toLowerCase();
      const matchesQuery = !query || text.includes(query);
      const keywords = categoryKeywords[category];
      const matchesCategory =
        category === "All" || keywords.some((k) => text.includes(k));
      const visible = matchesQuery && matchesCategory;

      item.style.display = visible ? "" : "none";
      if (visible) matches++;
    });

    return matches;
  }

  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    const matches = applySearch();

    if (query || searchCategory.value !== "All") {
      showToast(
        matches
          ? `${matches} result${matches > 1 ? "s" : ""} found`
          : "No matching results found"
      );
      document.getElementById("shopping").scrollIntoView({ behavior: "smooth" });
    }
  });

  searchInput.addEventListener("input", () => {

  });

  searchCategory.addEventListener("change", applySearch);


  document.querySelectorAll('a[href="#"]').forEach((link) => {
    if (link.classList.contains("back-top")) {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    } else {
      link.addEventListener("click", (e) => e.preventDefault());
    }
  });
});