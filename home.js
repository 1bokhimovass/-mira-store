document.addEventListener("DOMContentLoaded", () => {
  // 1. Mahsulotlar bazasi
  const allProducts = [
    {
      id: 1,
      name: "iPhone 15 Pro",
      price: "13 500 000",
      cat: "texnikalar",
      img: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?q=80&w=500",
    },
    {
      id: 2,
      name: "Nike Sport Krossovka",
      price: "1 200 000",
      cat: "kiyimlar",
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500",
    },
    {
      id: 3,
      name: "Kofevarka Bosch",
      price: "3 800 000",
      cat: "maishiy",
      img: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?q=80&w=500",
    },
    {
      id: 4,
      name: "MacBook Air M2",
      price: "11 200 000",
      cat: "texnikalar",
      img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=500",
    },
    {
      id: 5,
      name: "Qishki Kurtka",
      price: "950 000",
      cat: "kiyimlar",
      img: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=500",
    },
    {
      id: 6,
      name: "Mikroto'lqinli Pech",
      price: "2 100 000",
      cat: "maishiy",
      img: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?q=80&w=500",
    },
    {
      id: 7,
      name: "Sony WH-1000XM5",
      price: "3 900 000",
      cat: "texnikalar",
      img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500",
    },
    {
      id: 8,
      name: "Klassik Kostyum",
      price: "2 500 000",
      cat: "kiyimlar",
      img: "https://images.unsplash.com/photo-1594932224456-bb98d839f042?q=80&w=500",
    },
  ];

  const container = document.getElementById("product-container");
  const searchInput = document.getElementById("search-input");
  const cartCountLabel = document.getElementById("cart-count");
  const filterBtns = document.querySelectorAll(".filter-btn");
  let cartCount = 0;

  // 2. Mahsulotlarni ekranga chiqarish funksiyasi
  function displayProducts(products) {
    container.innerHTML = "";
    if (products.length === 0) {
      container.innerHTML = `<div class="col-12 text-center py-5"><h3>Mahsulot topilmadi 😕</h3></div>`;
      return;
    }

    products.forEach((item) => {
      const productHTML = `
        <div class="col-6 col-md-4 col-lg-3">
          <div class="card h-100 product-card shadow-sm border-2 border-dark">
            <div class="card-img-container" style="height: 200px; display: flex; align-items: center; justify-content: center; overflow: hidden; background: #fff; padding: 15px;">
              <img src="${item.img}" class="card-img-top img-fluid" style="max-height: 100%; object-fit: contain;" alt="${item.name}">
            </div>
            <div class="card-body d-flex flex-column text-center">
              <h5 class="card-title fw-bold fs-6">${item.name}</h5>
              <div class="mt-auto">
                <p class="text-primary fw-bold mb-3">${item.price} so'm</p>
                <button class="btn btn-dark w-100 rounded-pill add-to-cart-btn fw-bold">
                  <i class="fa-solid fa-plus me-1"></i> Savatga
                </button>
              </div>
            </div>
          </div>
        </div>`;
      container.insertAdjacentHTML("beforeend", productHTML);
    });

    // Tugmalarga hodisa biriktirish (renderdan keyin)
    attachCartEvents();
  }

  // 3. Savatga qo'shish hodisasi
  function attachCartEvents() {
    const buttons = document.querySelectorAll(".add-to-cart-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        cartCount++;
        cartCountLabel.innerText = cartCount;

        btn.innerHTML = "<i class='fa-solid fa-check'></i> Qo'shildi";
        btn.classList.replace("btn-dark", "btn-success");

        setTimeout(() => {
          btn.innerHTML = "<i class='fa-solid fa-plus me-1'></i> Savatga";
          btn.classList.replace("btn-success", "btn-dark");
        }, 1000);
      });
    });
  }

  // 4. Filtrlar bilan ishlash
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      // Aktiv klassni boshqarish
      document.querySelector(".filter-btn.active").classList.remove("active");
      this.classList.add("active");

      const category = this.getAttribute("data-category");
      document.getElementById("category-title").innerText = this.innerText;

      if (category === "all") {
        displayProducts(allProducts);
      } else {
        const filtered = allProducts.filter((p) => p.cat === category);
        displayProducts(filtered);
      }
    });
  });

  // 5. Jonli qidiruv
  searchInput.addEventListener("input", (e) => {
    const value = e.target.value.toLowerCase();
    const filtered = allProducts.filter((p) =>
      p.name.toLowerCase().includes(value)
    );
    displayProducts(filtered);
  });

  // Ilk yuklanish
  displayProducts(allProducts);
});
