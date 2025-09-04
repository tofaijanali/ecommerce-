// DOM Elements
const productContainer = document.getElementById('product-container');
const filterBtns = document.querySelectorAll('.filter-btn');
const productModal = document.getElementById('product-modal');
const modalContent = document.querySelector('.modal-content');
const closeModal = document.querySelector('.close-modal');
const cartSidebar = document.getElementById('cart-sidebar');
const cartItemsContainer = document.querySelector('.cart-items');
const cartCounter = document.querySelector('.cart-counter');
const totalPriceElement = document.querySelector('.total-price');
const closeCart = document.querySelector('.close-cart');
const cartBtn = document.getElementById('cart-btn');
const loginModal = document.getElementById('login-modal');
const loginBtn = document.getElementById('login-btn');
const closeLogin = document.querySelector('.close-login');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

// Product Data with your original URLs
let products = [
  {
    id: 1,
    title: "Air Max 270",
    price: 150,
    category: "running",
    image: "images/The%20Nike%20Air%20Max%20270%20delivers%20the%20brand's%20largest%20Air%20unit%20yet%20for%20a%20sensation%20unlike%20anything%20you've%20felt%20before..png",
    rating: 4.5,
    description: "The Nike Air Max 270 delivers the brand's largest Air unit yet for a sensation unlike anything you've felt before.",
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"],
    colors: ["Black/White", "Blue/White", "Red/White"],
    spinImages: Array(36).fill().map((_, i) => `images/The%20Nike%20Air%20Max%20270%20delivers%20the%20brand's%20largest%20Air%20unit%20yet%20for%20a%20sensation%20unlike%20anything%20you've%20felt%20before..png`)
  },
  {
    id: 2,
    title: "Classic Leather",
    price: 80,
    category: "casual",
    image: "images/color%20should%20be%20chocolatey%20look%20like%20original%20leather.png",
    rating: 4.2,
    description: "The Reebok Classic Leather is a timeless sneaker with a soft leather upper and cushioned midsole.",
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11"],
    colors: ["White", "Black", "Navy"],
    spinImages: Array(36).fill().map((_, i) => `images/color%20should%20be%20chocolatey%20look%20like%20original%20leather.png`)
  },
  {
    id: 3,
    title: "Ultraboost 21",
    price: 180,
    category: "running",
    image: "images/another%20color%20combination.png",
    rating: 4.8,
    description: "adidas Ultraboost 21 combines responsive cushioning with a supportive fit for all-day comfort.",
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"],
    colors: ["Black", "White", "Blue", "Red"],
    spinImages: Array(36).fill().map((_, i) => `images/another%20color%20combination.png`)
  },
  {
    id: 4,
    title: "Chuck Taylor All Star",
    price: 55,
    category: "casual",
    image: "images/The%20iconic%20Converse%20Chuck%20Taylor%20All%20Star%20with%20canvas%20upper%20and%20rubber%20toe%20cap..png",
    rating: 4.0,
    description: "The iconic Converse Chuck Taylor All Star with canvas upper and rubber toe cap.",
    sizes: ["US 6", "US 7", "US 8", "US 9", "US 10"],
    colors: ["Black", "White", "Red", "Blue"],
    spinImages: Array(36).fill().map((_, i) => `images/The%20iconic%20Converse%20Chuck%20Taylor%20All%20Star%20with%20canvas%20upper%20and%20rubber%20toe%20cap..png`)
  },
  {
    id: 5,
    title: "Kyrie 7",
    price: 130,
    category: "basketball",
    image: "images/The%20Nike%20Kyrie%207%20offers%20responsive%20cushioning%20and%20multidirectional%20traction%20for%20quick%20cuts%20on%20the%20court%20basketball.png",
    rating: 4.6,
    description: "The Nike Kyrie 7 offers responsive cushioning and multidirectional traction for quick cuts on the court.",
    sizes: ["US 8", "US 9", "US 10", "US 11", "US 12", "US 13"],
    colors: ["Black/Red", "White/Blue", "Multicolor"],
    spinImages: Array(36).fill().map((_, i) => `images/The%20Nike%20Kyrie%207%20offers%20responsive%20cushioning%20and%20multidirectional%20traction%20for%20quick%20cuts%20on%20the%20court%20basketball.png`)
  },
  {
    id: 6,
    title: "Gel-Kayano 27",
    price: 160,
    category: "running",
    image: "images/Black_Silver_,%20_Blue_White_,%20_Red_Black.png",
    rating: 4.7,
    description: "ASICS Gel-Kayano 27 provides superior stability and cushioning for long-distance runners.",
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11"],
    colors: ["Black/Silver", "Blue/White", "Red/Black"],
    spinImages: Array(36).fill().map((_, i) => `images/Black_Silver_,%20_Blue_White_,%20_Red_Black.png`)
  }
];

// Cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// 3D Viewer State
let currentRotationInterval = null;

// Display Products
function displayProducts(filter = 'all') {
  productContainer.innerHTML = '';

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(product => product.category === filter);

  filteredProducts.forEach(product => {
    const productCard = document.createElement('div');
    productCard.classList.add('product-card');
    productCard.innerHTML = `
      <img src="${product.image}" alt="${product.title}" class="product-img">
      <div class="product-info">
        <h3 class="product-title">${product.title}</h3>
        <span class="product-category">${product.category}</span>
        <div class="product-price">$${product.price.toFixed(2)}</div>
        <div class="product-rating">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</div>
        <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
        <button class="view-details" data-id="${product.id}">View Details</button>
      </div>
    `;
    productContainer.appendChild(productCard); 
  });

  document.querySelectorAll('.view-details').forEach(button => {
    button.addEventListener('click', (e) => {
      const productId = parseInt(e.target.getAttribute('data-id'));
      showProductDetails(productId);
    });
  });

  document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', (e) => {
      const productId = parseInt(e.target.getAttribute('data-id'));
      addToCart(productId);
    });
  });
}

// Initialize 3D Viewer
function init3DViewer(product) {
  const viewerContainer = document.querySelector('.product-viewer-container');
  const viewerStage = document.querySelector('.product-viewer-stage');
  
  if (currentRotationInterval) {
    clearInterval(currentRotationInterval);
  }

  viewerStage.innerHTML = '';

  product.spinImages.forEach((imgUrl, index) => {
    const img = document.createElement('img');
    img.src = imgUrl;
    img.alt = `${product.title} angle ${index}`;
    img.classList.add('product-3d-image');
    img.style.transform = `rotateY(${index * (360/product.spinImages.length)}deg) translateZ(300px)`;
    img.style.opacity = index === 0 ? '1' : '0';
    viewerStage.appendChild(img);
  });

  let currentAngle = 0;
  currentRotationInterval = setInterval(() => {
    currentAngle = (currentAngle + 1) % 360;
    updateViewerAngle(currentAngle, product.spinImages.length);
  }, 50);

  viewerContainer.addEventListener('mouseenter', () => {
    clearInterval(currentRotationInterval);
  });

  viewerContainer.addEventListener('mouseleave', () => {
    currentRotationInterval = setInterval(() => {
      currentAngle = (currentAngle + 1) % 360;
      updateViewerAngle(currentAngle, product.spinImages.length);
    }, 50);
  });
}

function updateViewerAngle(angle, totalImages) {
  const viewerStage = document.querySelector('.product-viewer-stage');
  const images = document.querySelectorAll('.product-3d-image');
  const visibleIndex = Math.round((angle / 360) * totalImages) % totalImages;
  
  viewerStage.style.transform = `rotateY(${-angle}deg)`;
  
  images.forEach((img, index) => {
    img.style.opacity = index === visibleIndex ? '1' : '0';
  });
}

// Show Product Details
function showProductDetails(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  modalContent.innerHTML = `
    <div class="modal-product-viewer">
      <div class="product-viewer-container">
        <div class="product-viewer-stage"></div>
        <div class="viewer-controls">
          <button id="rotate-left">↩️</button>
          <button id="rotate-right">↪️</button>
          <button id="zoom-in">➕</button>
          <button id="zoom-out">➖</button>
        </div>
      </div>
    </div>
    <div class="modal-product-info">
      <h2>${product.title}</h2>
      <div class="product-rating">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</div>
      <div class="modal-product-price">$${product.price.toFixed(2)}</div>
      <p class="modal-product-description">${product.description}</p>
      
      <div class="size-selector">
        <h3>Size</h3>
        <div class="size-options">
          ${product.sizes.map(size => `<div class="size-option">${size}</div>`).join('')}
        </div>
      </div>
      
      <div class="color-selector">
        <h3>Color</h3>
        <div class="color-options">
          ${product.colors.map(color => `
            <div class="color-option" style="background-color: ${color.split('/')[0].toLowerCase()};"></div>
          `).join('')}
        </div>
      </div>
      
      <div class="quantity-selector">
        <button class="quantity-btn minus">-</button>
        <input type="number" class="quantity-input" value="1" min="1">
        <button class="quantity-btn plus">+</button>
      </div>
      
      <button class="modal-add-to-cart" data-id="${product.id}">Add to Cart</button>
    </div>
  `;

  init3DViewer(product);

  document.getElementById('rotate-left').addEventListener('click', () => {
    const currentTransform = document.querySelector('.product-viewer-stage').style.transform;
    const currentDeg = parseInt(currentTransform.match(/rotateY\(([-]?\d+)deg\)/)[1]) || 0;
    document.querySelector('.product-viewer-stage').style.transform = `rotateY(${currentDeg - 15}deg)`;
  });

  document.getElementById('rotate-right').addEventListener('click', () => {
    const currentTransform = document.querySelector('.product-viewer-stage').style.transform;
    const currentDeg = parseInt(currentTransform.match(/rotateY\(([-]?\d+)deg\)/)[1]) || 0;
    document.querySelector('.product-viewer-stage').style.transform = `rotateY(${currentDeg + 15}deg)`;
  });

  document.getElementById('zoom-in').addEventListener('click', () => {
    const currentScale = parseFloat(document.querySelector('.product-viewer-stage').style.scale) || 1;
    document.querySelector('.product-viewer-stage').style.scale = currentScale + 0.1;
  });

  document.getElementById('zoom-out').addEventListener('click', () => {
    const currentScale = parseFloat(document.querySelector('.product-viewer-stage').style.scale) || 1;
    if (currentScale > 0.5) {
      document.querySelector('.product-viewer-stage').style.scale = currentScale - 0.1;
    }
  });

  document.querySelectorAll('.size-option').forEach(option => {
    option.addEventListener('click', function() {
      document.querySelectorAll('.size-option').forEach(opt => opt.classList.remove('selected'));
      this.classList.add('selected');
    });
  });

  const quantityInput = document.querySelector('.quantity-input');
  document.querySelector('.quantity-btn.minus').addEventListener('click', () => {
    if (quantityInput.value > 1) {
      quantityInput.value = parseInt(quantityInput.value) - 1;
    }
  });

  document.querySelector('.quantity-btn.plus').addEventListener('click', () => {
    quantityInput.value = parseInt(quantityInput.value) + 1;
  });

  document.querySelector('.modal-add-to-cart').addEventListener('click', () => {
    const selectedSize = document.querySelector('.size-option.selected')?.textContent || product.sizes[0];
    const quantity = parseInt(quantityInput.value);
    addToCart(productId, quantity, selectedSize);
    productModal.classList.remove('active');
  });

  productModal.classList.add('active');
}

// Cart Functions
function addToCart(productId, quantity = 1, size = 'US 9') {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId && item.size === size);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: productId,
      title: product.title,
      price: product.price,
      image: product.image,
      size,
      quantity
    });
  }

  updateCart();
  showNotification(`${product.title} added to cart`);
}

function updateCart() {
  localStorage.setItem('cart', JSON.stringify(cart));

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  cartCounter.textContent = totalItems;

  cartItemsContainer.innerHTML = '';

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p>Your cart is empty</p>';
    totalPriceElement.textContent = '$0.00';
    return;
  }

  let totalPrice = 0;

  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    totalPrice += itemTotal;
    
    const cartItem = document.createElement('div');
    cartItem.classList.add('cart-item');
    cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.title}" class="cart-item-img">
      <div class="cart-item-details">
        <h4 class="cart-item-title">${item.title}</h4>
        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
        <div class="cart-item-size">Size: ${item.size}</div>
        <div class="cart-item-quantity">
          <button class="quantity-btn minus" data-id="${item.id}" data-size="${item.size}">-</button>
          <span>${item.quantity}</span>
          <button class="quantity-btn plus" data-id="${item.id}" data-size="${item.size}">+</button>
          <span class="cart-item-remove" data-id="${item.id}" data-size="${item.size}">Remove</span>
        </div>
      </div>
    `;
    cartItemsContainer.appendChild(cartItem);
  });

  totalPriceElement.textContent = `$${totalPrice.toFixed(2)}`;

  document.querySelectorAll('.quantity-btn.minus').forEach(button => {
    button.addEventListener('click', (e) => {
      const id = parseInt(e.target.getAttribute('data-id'));
      const size = e.target.getAttribute('data-size');
      updateCartItemQuantity(id, size, -1);
    });
  });

  document.querySelectorAll('.quantity-btn.plus').forEach(button => {
    button.addEventListener('click', (e) => {
      const id = parseInt(e.target.getAttribute('data-id'));
      const size = e.target.getAttribute('data-size');
      updateCartItemQuantity(id, size, 1);
    });
  });

  document.querySelectorAll('.cart-item-remove').forEach(button => {
    button.addEventListener('click', (e) => {
      const id = parseInt(e.target.getAttribute('data-id'));
      const size = e.target.getAttribute('data-size');
      removeFromCart(id, size);
    });
  });
}

function updateCartItemQuantity(productId, size, change) {
  const itemIndex = cart.findIndex(item => item.id === productId && item.size === size);
  if (itemIndex === -1) return;

  cart[itemIndex].quantity += change;

  if (cart[itemIndex].quantity <= 0) {
    cart.splice(itemIndex, 1);
  }

  updateCart();
}

function removeFromCart(productId, size) {
  cart = cart.filter(item => !(item.id === productId && item.size === size));
  updateCart();
}

function showNotification(message) {
  const notification = document.createElement('div');
  notification.classList.add('notification');
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.classList.add('show');
  }, 10);

  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  displayProducts();
  updateCart();

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      displayProducts(btn.getAttribute('data-filter'));
    });
  });

  closeModal.addEventListener('click', () => {
    productModal.classList.remove('active');
  });

  productModal.addEventListener('click', (e) => {
    if (e.target === productModal) {
      productModal.classList.remove('active');
    }
  });

  cartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('active');
  });

  closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
  });

  loginBtn.addEventListener('click', () => {
    loginModal.classList.add('active');
  });

  closeLogin.addEventListener('click', () => {
    loginModal.classList.remove('active');
  });

  loginModal.addEventListener('click', (e) => {
    if (e.target === loginModal) {
      loginModal.classList.remove('active');
    }
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      cartSidebar.classList.remove('active');
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const chatbotBtn = document.getElementById("chatbot-btn");
  const chatContainer = document.getElementById("chat-container");
  const closeChat = document.getElementById("close-chat");
  const sendBtn = document.getElementById("send-btn");
  const userInput = document.getElementById("user-input");
  const chatBody = document.getElementById("chat-body");


  chatbotBtn.addEventListener("click", () => {
    chatContainer.style.display = "flex";
  });


  // chat bot ka close btn//
  closeChat.addEventListener("click", () => {
    chatContainer.style.display = "none";
  });


  // chat bot ka send btn//
  sendBtn.addEventListener("click", handleUserMessage);


   // enter btn ko msg send karne ke liye// 
  userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      handleUserMessage();
    }
  });

    // aagar user ka input empty rahega toh fir bot koi bhi msg return nahi karega //
  function handleUserMessage() {
    const userText = userInput.value.trim();
    if (userText === "") return;

    // ye code user ka msg ko show karke ke liye use hota hai //
    const userMsgElement = document.createElement("p"); 
    userMsgElement.classList.add("user-message");
    userMsgElement.textContent = "😎: " + userText;
    chatBody.appendChild(userMsgElement);


    // user ka input //
    userInput.value = "";

      // chat body ek div le liya gaya hai or schroll height automatic usko adjust kar lega jitna usme chatting hoga bot ke sath user ka// 
    chatBody.scrollTop = chatBody.scrollHeight;

   // ye jo user text dalega usko lovercase ma karke fir bot uska output dega and isme bot ka msg ka bhi hai naya paragraph banake bot reply dega //
    setTimeout(() => {
      const botReply = getGameRecommendation(userText.toLowerCase());
      const botMsgElement = document.createElement("p");
      botMsgElement.classList.add("bot-message");
      botMsgElement.textContent = "🤖: " + botReply;
      chatBody.appendChild(botMsgElement);


      chatBody.scrollTop = chatBody.scrollHeight;
    }, 800);
  }


  function getGameRecommendation(query) {
    if (query.includes("running")) {
      return "The Nike Air Max 270 delivers the brand's largest Air unit yet for a sensation unlike anything you've felt before.'!";
    }
     else if (query.includes("Classic Leather") || query.includes("fps")) {
      return "The Reebok Classic Leather is a timeless sneaker with a soft leather upper and cushioned midsole.";
    }
     else if (query.includes("comfortable")) {
      return "adidas Ultraboost 21 combines responsive cushioning with a supportive fit for all-day comfort";
    }
     else if (query.includes("casual")) {
      return "'The iconic Converse Chuck Taylor All Star with canvas upper and rubber toe cap.";
    }
     else if (query.includes("basketball")) {
      return "The Nike Kyrie 7 offers responsive cushioning and multidirectional traction for quick cuts on the court.";
    }
     else if (query.includes("stylish")) {
      return "ASICS Gel-Kayano 27 provides superior stability and cushioning for long-distance runners.";
    }
    else if (query.includes("bahut paisa hai apne paas")) {
      return "Arey bhaiya mere mu se nikal gayi meri jabaan toot gayi yaarrrrr 🤐";
    }
        else if (query.includes("khesari lal yadav kaise dance karta hai")) {
      return "nache re balam.... khesari style me 🕺🕺";
    }
    
     else {

      return "Paise hai tere paas ?  🤨";
    }

  }
});
