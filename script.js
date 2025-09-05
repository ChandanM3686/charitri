// Hair Accessories Collection
const products = [
    {
      id: 1,
      name: "Beautiful Hair Clip Set",
      price: "₹25",
      image: "./WhatsApp Image 2025-09-05 at 06.54.43.jpeg",
      description: "Elegant hair clips perfect for everyday wear. Beautiful design with premium quality.",
    },
    {
      id: 2,
      name: "Premium Hair Accessories",
      price: "₹70",
      image: "./WhatsApp Image 2025-09-05 at 06.54.43 (1).jpeg",
      description: "Premium collection of hair accessories for special occasions. Stunning and durable.",
    },
    {
      id: 3,
      name: "Stylish Hair Bands",
      price: "₹60",
      image: "./WhatsApp Image 2025-09-05 at 06.54.43 (2).jpeg",
      description: "Trendy hair bands in beautiful colors. Perfect for any hairstyle and occasion.",
    },
    {
      id: 4,
      name: "Designer Hair Clips",
      price: "₹50",
      image: "./WhatsApp Image 2025-09-05 at 06.54.44.jpeg",
      description: "Designer hair clips with unique patterns. Add elegance to your everyday look.",
    },
    {
      id: 5,
      name: "Decorative Hair Pins",
      price: "₹55",
      image: "./WhatsApp Image 2025-09-05 at 06.54.44 (1).jpeg",
      description: "Beautiful decorative hair pins with intricate designs. Perfect for special events.",
    },
    {
      id: 6,
      name: "Classic Hair Accessories",
      price: "₹25",
      image: "./WhatsApp Image 2025-09-05 at 06.54.44 (2).jpeg",
      description: "Classic hair accessories that never go out of style. Affordable and beautiful.",
    },
    {
      id: 7,
      name: "Elegant Hair Collection",
      price: "₹60",
      image: "./WhatsApp Image 2025-09-05 at 06.54.44 (3).jpeg",
      description: "Elegant hair collection featuring premium materials and exquisite craftsmanship.",
    },
    {
      id: 8,
      name: "Modern Hair Clips",
      price: "₹60",
      image: "./WhatsApp Image 2025-09-05 at 06.54.45.jpeg",
      description: "Modern hair clips with contemporary designs. Perfect for the fashion-forward individual.",
    },
    {
      id: 9,
      name: "Luxury Hair Accessories",
      price: "₹60",
      image: "./WhatsApp Image 2025-09-05 at 06.54.45 (1).jpeg",
      description: "Luxury hair accessories crafted with attention to detail. Premium quality guaranteed.",
    },
    {
      id: 10,
      name: "Premium Hair Collection",
      price: "₹80",
      image: "./WhatsApp Image 2025-09-05 at 06.54.45 (2).jpeg",
      description: "Our premium hair collection featuring the finest materials and exceptional design.",
    },
    {
      id: 11,
      name: "Beautiful Hair Ornaments",
      price: "₹50",
      image: "./WhatsApp Image 2025-09-05 at 06.54.46.jpeg",
      description: "Beautiful hair ornaments that add charm to any hairstyle. Perfect for daily wear.",
    }
  ]
  
  // Your WhatsApp number (replace with your actual number)
  const WHATSAPP_NUMBER = "918928002739" // Your WhatsApp number
  
  // Load products on page load
  document.addEventListener("DOMContentLoaded", () => {
    loadProducts()
    setupModal()
    setupWhatsAppFloat()
  })
  
  function loadProducts() {
    const productsGrid = document.getElementById("productsGrid")
  
    products.forEach((product) => {
      const productCard = createProductCard(product)
      productsGrid.appendChild(productCard)
    })
  }
  
  function createProductCard(product) {
    const card = document.createElement("div")
    card.className = "product-card"
    card.innerHTML = `
          <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
          <div class="product-info">
              <h3 class="product-name">${product.name}</h3>
              <p class="product-price">${product.price}</p>
              <p class="product-description">${product.description}</p>
              <button class="buy-btn" onclick="openWhatsApp(${product.id})">
                  <i class="fab fa-whatsapp"></i>
                  Order Now
              </button>
          </div>
      `
  
    // Add click event to open modal
    card.addEventListener("click", (e) => {
      if (!e.target.classList.contains("buy-btn") && !e.target.classList.contains("fab")) {
        openProductModal(product)
      }
    })
  
    return card
  }
  
  
  function openProductModal(product) {
    const modal = document.getElementById("productModal")
    const modalImage = document.getElementById("modalImage")
    const modalTitle = document.getElementById("modalTitle")
    const modalPrice = document.getElementById("modalPrice")
    const modalDescription = document.getElementById("modalDescription")
    const orderBtn = document.getElementById("orderBtn")
  
    modalImage.src = product.image
    modalImage.alt = product.name
    modalTitle.textContent = product.name
    modalPrice.textContent = product.price
    modalDescription.textContent = product.description
  
    orderBtn.onclick = () => openWhatsApp(product.id)
  
    modal.style.display = "block"
    document.body.style.overflow = "hidden"
  }
  
  function setupModal() {
    const modal = document.getElementById("productModal")
    const closeBtn = document.querySelector(".close")
  
    closeBtn.onclick = closeModal
  
    window.onclick = (event) => {
      if (event.target === modal) {
        closeModal()
      }
    }
  
    // Close modal with Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeModal()
      }
    })
  }
  
  function closeModal() {
    const modal = document.getElementById("productModal")
    modal.style.display = "none"
    document.body.style.overflow = "auto"
  }
  
  function openWhatsApp(productId) {
    const product = products.find((p) => p.id === productId)
    if (!product) return
  
    const message = `Hi! I want this product:

*${product.name}*
Price: ${product.price}

${product.description}

Please let me know:
• Is it available?
• Delivery details
• Payment options

Thank you!`
  
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`
  
    window.open(whatsappUrl, "_blank")
  }
  
  function setupWhatsAppFloat() {
    const whatsappFloat = document.querySelector(".whatsapp-float")
    whatsappFloat.addEventListener("click", () => {
      // <CHANGE> Enhanced general inquiry message
      const message = `👋 Hi! I'm interested in your beautiful hair accessories collection! 
  
  Could you please share:
  • Your complete catalog 📋
  • Latest designs 💎
  • Bulk order discounts 🛍️
  • Delivery information 🚚
  
  Thank you! ✨`
      const encodedMessage = encodeURIComponent(message)
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`
      window.open(whatsappUrl, "_blank")
    })
  }
  
  function scrollToProducts() {
    document.getElementById("products").scrollIntoView({
      behavior: "smooth",
    })
  }
  
  // Add smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })
  
  
  
  