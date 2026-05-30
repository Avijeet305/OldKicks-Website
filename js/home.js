// Modal functionality for home page
const homeModal = document.getElementById("productModal");
const homeCloseBtn = document.querySelector(".close-modal");
const homeGalleryItems = document.querySelectorAll(".gallery-item");
const homeMainImage = document.querySelector("#mainImage");

function openHomeProductModal() {
  if (homeModal) {
    // Set display to flex and add animation
    homeModal.style.display = "flex";
    homeModal.style.opacity = "0";

    // Trigger reflow
    homeModal.offsetHeight;

    // Add fade in animation
    homeModal.style.opacity = "1";
    homeModal.style.transition = "opacity 0.3s ease";

    // Set initial active state
    const firstRadio = document.querySelector("#img1");
    if (firstRadio) {
      firstRadio.checked = true;
      updateHomeActiveGalleryItem(firstRadio);
      updateHomeMainImage(firstRadio.nextElementSibling);
    }

    // Prevent body scroll when modal is open
    document.body.style.overflow = "hidden";
  }
}

function closeHomeProductModal() {
  if (homeModal) {
    // Add fade out animation
    homeModal.style.opacity = "0";

    // Wait for animation to complete before hiding
    setTimeout(() => {
      homeModal.style.display = "none";
      // Restore body scroll
      document.body.style.overflow = "";
    }, 300);
  }
}

function updateHomeActiveGalleryItem(radio) {
  // Remove active class from all gallery items
  homeGalleryItems.forEach((item) => {
    item.classList.remove("active");
    item.style.borderColor = "transparent";
  });

  // Add active class to the selected item
  const selectedItem = radio.nextElementSibling;
  if (selectedItem) {
    selectedItem.classList.add("active");
    selectedItem.style.borderColor = "#000";
  }
}

function updateHomeMainImage(selectedItem) {
  if (selectedItem && homeMainImage) {
    const newImageSrc = selectedItem.getAttribute("data-image");
    if (newImageSrc) {
      // Add fade out effect
      homeMainImage.style.opacity = "0";
      homeMainImage.style.transform = "scale(0.95)";

      // Change image after fade out
      setTimeout(() => {
        homeMainImage.src = newImageSrc;
        // Add fade in effect
        homeMainImage.style.opacity = "1";
        homeMainImage.style.transform = "scale(1)";
      }, 150);
    }
  }
}

// Add to cart functionality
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

// Initialize event listeners when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Close modal when clicking the X button
  if (homeCloseBtn) {
    homeCloseBtn.onclick = closeHomeProductModal;
  }

  // Close modal when clicking outside the modal content
  window.onclick = function (event) {
    if (event.target == homeModal) {
      closeHomeProductModal();
    }
  };

  // Close modal when pressing Escape key
  document.addEventListener("keydown", function (event) {
    if (
      event.key === "Escape" &&
      homeModal &&
      homeModal.style.display === "flex"
    ) {
      closeHomeProductModal();
    }
  });

  // Handle gallery radio button changes
  const homeGalleryRadios = document.querySelectorAll(".gallery-radio");
  homeGalleryRadios.forEach((radio) => {
    radio.addEventListener("change", function () {
      updateHomeActiveGalleryItem(this);
      updateHomeMainImage(this.nextElementSibling);
    });
  });

  // Add click handlers for gallery items
  homeGalleryItems.forEach((item) => {
    item.addEventListener("click", function () {
      const radio = document.querySelector(`#${this.getAttribute("for")}`);
      if (radio) {
        radio.checked = true;
        updateHomeActiveGalleryItem(radio);
        updateHomeMainImage(this);
      }
    });
  });

  // Size selection functionality
  const homeSizeButtons = document.querySelectorAll(".size-btn");
  homeSizeButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove selected class from all buttons
      homeSizeButtons.forEach((btn) => {
        btn.classList.remove("selected");
        btn.style.backgroundColor = "#fff";
        btn.style.color = "#000";
      });

      // Add selected class to clicked button
      this.classList.add("selected");
      this.style.backgroundColor = "#000";
      this.style.color = "#fff";
    });
  });

  // Add hover effects for size buttons
  homeSizeButtons.forEach((button) => {
    button.addEventListener("mouseenter", function () {
      if (!this.classList.contains("selected")) {
        this.style.borderColor = "#000";
      }
    });

    button.addEventListener("mouseleave", function () {
      if (!this.classList.contains("selected")) {
        this.style.borderColor = "#ddd";
      }
    });
  });

  // Add click handlers for add to cart buttons
  const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
  addToCartButtons.forEach((button) => {
    button.onclick = function () {
      const productCard = this.closest(".content");
      handleAddToCart(productCard);
    };
  });

  // Add click handlers for modal add to cart buttons
  const modalAddToCartButtons = document.querySelectorAll(
    ".modal-actions .add-to-cart-btn"
  );
  modalAddToCartButtons.forEach((button) => {
    button.onclick = function () {
      const modal = this.closest(".modal");
      const product = {
        id: modal.dataset.id || Math.random().toString(36).substr(2, 9),
        name: modal.querySelector("h2").textContent,
        price: parseFloat(
          modal.querySelector(".modal-price h3").textContent.replace("$", "")
        ),
        image: modal.querySelector("#mainImage").src,
      };
      addToCart(product);
    };
  });
});

// Make openHomeProductModal available globally
window.openHomeProductModal = openHomeProductModal;
