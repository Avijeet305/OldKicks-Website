// Modal functionality
const modal = document.getElementById("productModal");
const closeBtn = document.querySelector(".close-modal");
const galleryItems = document.querySelectorAll(".gallery-item");
const modalMainImage = document.querySelector("#modalMainImage");

// Product data (in a real app, this would come from a database)
const productData = {
  "Adidas Handball Spezial": {
    name: "Adidas Handball Spezial",
    price: "$95",
    originalPrice: "$120",
    discount: "-20%",
    description:
      "The Adidas Handball Spezial is a classic indoor court sneaker that combines retro style with modern comfort. Originally designed for handball players, this iconic silhouette has become a streetwear staple.",
    rating: 5,
    images: {
      
      main: "/image/Adidas Handball Spezial.jpeg",
      gallery: [
        "/image/best box.jpeg",
        "/image/best top.jpeg",
        "/image/best.jpeg",
      ],
    },
  },
  // Add more products as needed
};

function openProductModal(button) {
  if (!modal) return;

  // Get product data from the clicked card
  const card = button.closest(".product-card");
  const productName = card.querySelector("h3").textContent;
  const product = productData[productName];

  if (product) {
    // Update modal content
    document.getElementById("modalProductName").textContent = product.name;
    document.getElementById("modalPrice").textContent = product.price;
    document.getElementById("modalOriginalPrice").textContent =
      product.originalPrice;
    document.getElementById("modalDiscount").textContent = product.discount;
    document.getElementById("modalDescription").textContent =
      product.description;

    // Update rating
    const ratingContainer = document.getElementById("modalRating");
    ratingContainer.innerHTML = "";
    for (let i = 0; i < 5; i++) {
      const star = document.createElement("li");
      star.innerHTML = `<i class="fa fa-star ${
        i < product.rating ? "checked" : ""
      }"></i>`;
      ratingContainer.appendChild(star);
    }

    // Update main image
    modalMainImage.src = product.images.main;
    modalMainImage.alt = product.name;

    // Update gallery images
    const galleryLabels = document.querySelectorAll(".gallery-item");
    product.images.gallery.forEach((src, index) => {
      if (galleryLabels[index]) {
        galleryLabels[index].setAttribute("data-image", src);
        galleryLabels[index].querySelector("img").src = src;
      }
    });

    // Show modal with animation
    modal.style.display = "flex";
    modal.style.opacity = "0";
    requestAnimationFrame(() => {
      modal.style.opacity = "1";
      modal.style.transition = "opacity 0.3s ease";
    });

    // Prevent body scroll
    document.body.style.overflow = "hidden";
  }
}

function closeProductModal() {
  if (!modal) return;

  // Add fade out animation
  modal.style.opacity = "0";

  // Wait for animation to complete before hiding
  setTimeout(() => {
    modal.style.display = "none";
    // Restore body scroll
    document.body.style.overflow = "";
  }, 300);
}

function updateMainImage(selectedItem) {
  if (selectedItem && modalMainImage) {
    const newImageSrc = selectedItem.getAttribute("data-image");
    if (newImageSrc) {
      // Add fade out effect
      modalMainImage.style.opacity = "0";
      modalMainImage.style.transform = "scale(0.95)";

      // Change image after fade out
      setTimeout(() => {
        modalMainImage.src = newImageSrc;
        // Add fade in effect
        modalMainImage.style.opacity = "1";
        modalMainImage.style.transform = "scale(1)";
      }, 150);
    }
  }
}

// Initialize event listeners when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Close modal when clicking the X button
  if (closeBtn) {
    closeBtn.onclick = closeProductModal;
  }

  // Close modal when clicking outside the modal content
  window.onclick = function (event) {
    if (event.target == modal) {
      closeProductModal();
    }
  };

  // Close modal when pressing Escape key
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modal && modal.style.display === "flex") {
      closeProductModal();
    }
  });

  // Handle gallery radio button changes
  const galleryRadios = document.querySelectorAll(".gallery-radio");
  galleryRadios.forEach((radio) => {
    radio.addEventListener("change", function () {
      updateMainImage(this.nextElementSibling);
    });
  });

  // Add click handlers for gallery items
  galleryItems.forEach((item) => {
    item.addEventListener("click", function () {
      const radio = document.querySelector(`#${this.getAttribute("for")}`);
      if (radio) {
        radio.checked = true;
        updateMainImage(this);
      }
    });
  });

  // Size selection functionality
  const sizeButtons = document.querySelectorAll(".size-btn");
  sizeButtons.forEach((button) => {
    button.addEventListener("click", function () {
      sizeButtons.forEach((btn) => btn.classList.remove("selected"));
      this.classList.add("selected");
    });
  });

  // Category and Sort functionality
  const categorySelect = document.getElementById("category-select");
  const sortSelect = document.getElementById("sort-by");
  const productsGrid = document.querySelector(".products-grid");
  const productCards = Array.from(document.querySelectorAll(".product-card"));

  // Function to filter products by category
  function filterProducts() {
    const selectedCategory = categorySelect.value;

    productCards.forEach((card) => {
      if (
        selectedCategory === "all" ||
        card.dataset.category === selectedCategory
      ) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  }

  // Function to sort products by price
  function sortProducts() {
    const sortValue = sortSelect.value;
    const visibleProducts = productCards.filter(
      (card) => card.style.display !== "none"
    );

    visibleProducts.sort((a, b) => {
      const priceA = parseFloat(
        a.querySelector("h6").textContent.replace("$", "")
      );
      const priceB = parseFloat(
        b.querySelector("h6").textContent.replace("$", "")
      );

      if (sortValue === "price-low") {
        return priceB - priceA; // High to Low
      } else if (sortValue === "price-high") {
        return priceA - priceB; // Low to High
      }
      return 0;
    });

    // Reorder products in the grid
    visibleProducts.forEach((card) => {
      productsGrid.appendChild(card);
    });
  }

  // Add event listeners
  categorySelect.addEventListener("change", () => {
    filterProducts();
    sortProducts(); // Re-sort after filtering
  });

  sortSelect.addEventListener("change", sortProducts);

  // Initialize the grid
  filterProducts();
  sortProducts();

  // Handle add to cart functionality
  function handleAddToCart(productCard) {
    const product = {
      id: productCard.dataset.id || Math.random().toString(36).substr(2, 9),
      name: productCard.querySelector("h3").textContent,
      price: parseFloat(
        productCard.querySelector("h6").textContent.replace("$", "")
      ),
      image: productCard.querySelector("img").src,
    };

    addToCart(product);
  }

  // Add click handlers for add to cart buttons
  const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
  addToCartButtons.forEach((button) => {
    button.onclick = function () {
      const productCard = this.closest(".product-card");
      handleAddToCart(productCard);
    };
  });

  // Add click handlers for buy now buttons
  const buyNowButtons = document.querySelectorAll(".buy-now");
  buyNowButtons.forEach((button) => {
    button.onclick = function () {
      const productCard = this.closest(".product-card");
      handleAddToCart(productCard);
      toggleCart(); // Open cart drawer after adding
    };
  });

  // Add click handlers for modal add to cart buttons
  const modalAddToCartButtons = document.querySelectorAll(
    ".modal-actions .add-to-cart-btn"
  );
  modalAddToCartButtons.forEach((button) => {
    button.onclick = function () {
      const modal = document.getElementById("productModal");
      const product = {
        id: modal.dataset.id || Math.random().toString(36).substr(2, 9),
        name: modal.querySelector("#modalProductName").textContent,
        price: parseFloat(
          modal.querySelector("#modalPrice").textContent.replace("$", "")
        ),
        image: modal.querySelector("#modalMainImage").src,
      };
      addToCart(product);
    };
  });

  // Add click handlers for modal buy now buttons
  const modalBuyNowButtons = document.querySelectorAll(
    ".modal-actions .buy-now-btn"
  );
  modalBuyNowButtons.forEach((button) => {
    button.onclick = function () {
      const modal = document.getElementById("productModal");
      const product = {
        id: modal.dataset.id || Math.random().toString(36).substr(2, 9),
        name: modal.querySelector("#modalProductName").textContent,
        price: parseFloat(
          modal.querySelector("#modalPrice").textContent.replace("$", "")
        ),
        image: modal.querySelector("#modalMainImage").src,
      };
      addToCart(product);
      toggleCart(); // Open cart drawer after adding
    };
  });
});

// Make openProductModal available globally
window.openProductModal = openProductModal;
