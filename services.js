// Show/hide galleries on service card click
const truckGallery = document.getElementById('truck-gallery');
const poclainGallery = document.getElementById('poclain-gallery');
const constructionCard = document.getElementById('construction-transport-card');
const earthmovingCard = document.getElementById('earthmoving-card');
const logisticsGallery = document.getElementById('logistics-gallery');
const logisticsCard = document.querySelector('.service-card:nth-child(3)');

function showGallery(which) {
  truckGallery.classList.remove('active');
  poclainGallery.classList.remove('active');
  logisticsGallery.classList.remove('active');
  if (which === 'truck') {
    truckGallery.classList.add('active');
  } else if (which === 'poclain') {
    poclainGallery.classList.add('active');
  } else if (which === 'logistics') {
    logisticsGallery.classList.add('active');
  }
}

constructionCard.addEventListener('click', () => showGallery('truck'));
earthmovingCard.addEventListener('click', () => showGallery('poclain'));
logisticsCard.addEventListener('click', () => showGallery('logistics'));

// Modal logic for all gallery images
const modalMap = {
  'svc-signa3523-img': 'svc-signa3523-modal',
  'svc-signa4825-img': 'svc-signa4825-modal',
  'svc-signa4830-img': 'svc-signa4830-modal',
  'svc-bharatbenz4828rt-img': 'svc-bharatbenz4828rt-modal',
  'svc-poclain-img': 'svc-poclain-modal',
  'svc-logistics1-img': 'svc-logistics1-modal',
  'svc-logistics2-img': 'svc-logistics2-modal',
  'svc-logistics3-img': 'svc-logistics3-modal',
  'svc-logistics4-img': 'svc-logistics4-modal',
};

Object.keys(modalMap).forEach(imgId => {
  const img = document.getElementById(imgId);
  const modalId = modalMap[imgId];
  const modal = document.getElementById(modalId);
  const closeBtn = modal.querySelector('.close-btn');
  if (!img || !modal || !closeBtn) return;

  img.addEventListener('click', () => {
    modal.style.display = 'block';
    modal.querySelector('.modal-content').style.transform = 'scale(0.85)';
    setTimeout(() => {
      modal.querySelector('.modal-content').style.transform = 'scale(1)';
      modal.querySelector('.modal-content').style.opacity = '1';
    }, 10);
  });

  function closeModal() {
    const content = modal.querySelector('.modal-content');
    content.style.transform = 'scale(0.85)';
    content.style.opacity = '0';
    setTimeout(() => {
      modal.style.display = 'none';
      content.style.transform = '';
      content.style.opacity = '';
    }, 200);
  }

  closeBtn.addEventListener('click', closeModal);
  window.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') closeModal();
  });
});

// Show truck gallery by default on page load
showGallery('truck');

// --- Cart/order logic ---
let cart = [];

// Load cart from localStorage if available
if (localStorage.getItem('orderCart')) {
  try {
    cart = JSON.parse(localStorage.getItem('orderCart'));
    updateCartCount();
  } catch (e) {
    console.error('Error loading cart from localStorage:', e);
    cart = [];
  }
}

// Open order form modal when Add to Cart is clicked
const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
const orderFormModal = document.getElementById('order-form-modal');
const orderForm = document.getElementById('order-form');
const orderVehicleImg = document.getElementById('order-vehicle-img');
const orderVehicleName = document.getElementById('order-vehicle-name');
let currentOrderVehicle = {};

addToCartBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    // Close any open vehicle modal
    document.querySelectorAll('.modal').forEach(m => {
      if (m !== orderFormModal) m.style.display = 'none';
    });
    // Set vehicle info
    currentOrderVehicle = {
      name: btn.getAttribute('data-vehicle'),
      img: btn.getAttribute('data-img')
    };
    orderVehicleImg.src = currentOrderVehicle.img;
    orderVehicleName.textContent = currentOrderVehicle.name;
    // Reset form
    orderForm.reset();
    // Set default price
    orderForm.elements['price'].value = 180;
    // Clear discount display
    document.getElementById('discount-display').innerHTML = '';
    // Initialize total calculation
    calculateTotal();
    // Show order form modal
    orderFormModal.style.display = 'block';
    orderFormModal.querySelector('.modal-content').style.transform = 'scale(0.85)';
    setTimeout(() => {
      orderFormModal.querySelector('.modal-content').style.transform = 'scale(1)';
      orderFormModal.querySelector('.modal-content').style.opacity = '1';
    }, 10);
  });
});

// Close order form modal
orderFormModal.querySelector('.close-btn').addEventListener('click', closeOrderFormModal);
function closeOrderFormModal() {
  const content = orderFormModal.querySelector('.modal-content');
  content.style.transform = 'scale(0.85)';
  content.style.opacity = '0';
  setTimeout(() => {
    orderFormModal.style.display = 'none';
    content.style.transform = '';
    content.style.opacity = '';
  }, 200);
}
window.addEventListener('click', (e) => {
  if (e.target === orderFormModal) closeOrderFormModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && orderFormModal.style.display === 'block') closeOrderFormModal();
});

// Handle order form submit
orderForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const data = new FormData(orderForm);
  
  // Get coupon discount
  const couponCode = data.get('coupon');
  const discountPercentage = validateCoupon(couponCode);
  
  const baseTotal = Number(data.get('distance')) * Number(data.get('price'));
  const discountAmount = (baseTotal * discountPercentage) / 100;
  const finalTotal = baseTotal - discountAmount;
  
  const order = {
    ...currentOrderVehicle,
    distance: Number(data.get('distance')),
    material: data.get('material'),
    pickup: data.get('pickup'),
    drop: data.get('drop'),
    price: Number(data.get('price')),
    baseTotal: baseTotal,
    discountPercentage: discountPercentage,
    discountAmount: discountAmount,
    total: finalTotal,
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString(),
    orderId: 'ORD-' + Date.now(),
    status: 'Pending',
    couponCode: couponCode || null,
    paymentMethod: data.get('paymentMethod')
  };
  
  cart.push(order);
  updateCartCount();
  renderCart(); // Update cart display
  closeOrderFormModal();
  
  // Show success message
  showNotification('Order added to cart successfully!', 'success');
});

// Coupon validation function
function validateCoupon(couponCode) {
  if (!couponCode) return 0;
  
  const validCoupons = {
    'WELCOME10': 10,
    'SAVE10': 10,
    'TRANSPORT10': 10,
    'BALAJI10': 10,
    'NEWUSER10': 10
  };
  
  const upperCoupon = couponCode.toUpperCase().trim();
  return validCoupons[upperCoupon] || 0;
}

// Function to apply coupon and update total
function applyCoupon() {
  const couponInput = document.getElementById('coupon-code');
  const couponCode = couponInput.value;
  const discountPercentage = validateCoupon(couponCode);
  
  const distance = Number(document.getElementById('distance').value) || 0;
  const price = Number(document.getElementById('price').value) || 0;
  const baseTotal = distance * price;
  
  const discountAmount = (baseTotal * discountPercentage) / 100;
  const finalTotal = baseTotal - discountAmount;
  
  // Update discount display
  const discountDisplay = document.getElementById('discount-display');
  const totalDisplay = document.getElementById('total-display');
  
  if (discountPercentage > 0) {
    discountDisplay.innerHTML = `
      <div style="color: #4CAF50; font-weight: bold; margin: 10px 0;">
        ✅ Coupon "${couponCode.toUpperCase()}" applied! ${discountPercentage}% discount
      </div>
      <div style="color: #666; font-size: 0.9rem;">
        Base Total: ₹${baseTotal.toLocaleString()}<br>
        Discount: ₹${discountAmount.toLocaleString()}<br>
        <strong>Final Total: ₹${finalTotal.toLocaleString()}</strong>
      </div>
    `;
    showNotification(`Coupon applied! ${discountPercentage}% discount`, 'success');
  } else {
    discountDisplay.innerHTML = `
      <div style="color: #f44336; font-weight: bold; margin: 10px 0;">
        ❌ Invalid coupon code
      </div>
      <div style="color: #666; font-size: 0.9rem;">
        Base Total: ₹${baseTotal.toLocaleString()}<br>
        <strong>Final Total: ₹${baseTotal.toLocaleString()}</strong>
      </div>
    `;
    showNotification('Invalid coupon code', 'error');
  }
  
  totalDisplay.textContent = `₹${finalTotal.toLocaleString()}`;
}

// Function to calculate total when distance or price changes
function calculateTotal() {
  const distance = Number(document.getElementById('distance').value) || 0;
  const price = Number(document.getElementById('price').value) || 0;
  const baseTotal = distance * price;
  
  // Check if coupon is applied
  const couponInput = document.getElementById('coupon-code');
  const couponCode = couponInput.value;
  const discountPercentage = validateCoupon(couponCode);
  
  const discountAmount = (baseTotal * discountPercentage) / 100;
  const finalTotal = baseTotal - discountAmount;
  
  // Update total display
  const totalDisplay = document.getElementById('total-display');
  totalDisplay.textContent = `₹${finalTotal.toLocaleString()}`;
  
  // Update discount display if coupon is applied
  if (discountPercentage > 0) {
    const discountDisplay = document.getElementById('discount-display');
    discountDisplay.innerHTML = `
      <div style="color: #4CAF50; font-weight: bold; margin: 10px 0;">
        ✅ Coupon "${couponCode.toUpperCase()}" applied! ${discountPercentage}% discount
      </div>
      <div style="color: #666; font-size: 0.9rem;">
        Base Total: ₹${baseTotal.toLocaleString()}<br>
        Discount: ₹${discountAmount.toLocaleString()}<br>
        <strong>Final Total: ₹${finalTotal.toLocaleString()}</strong>
      </div>
    `;
  }
}

// Cart button logic
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const cartOrdersList = document.getElementById('cart-orders-list');
const cartTotal = document.getElementById('cart-total');
const closeCartBtn = document.getElementById('close-cart-btn');

cartBtn.addEventListener('click', () => {
  renderCart(); // Show current cart contents
  cartModal.style.display = 'block';
  cartModal.querySelector('.modal-content').style.transform = 'scale(0.85)';
  setTimeout(() => {
    cartModal.querySelector('.modal-content').style.transform = 'scale(1)';
    cartModal.querySelector('.modal-content').style.opacity = '1';
  }, 10);
});

closeCartBtn.addEventListener('click', closeCartModal);
cartModal.querySelector('.close-btn').addEventListener('click', closeCartModal);

function closeCartModal() {
  const content = cartModal.querySelector('.modal-content');
  content.style.transform = 'scale(0.85)';
  content.style.opacity = '0';
  setTimeout(() => {
    cartModal.style.display = 'none';
    content.style.transform = '';
    content.style.opacity = '';
  }, 200);
}

window.addEventListener('click', (e) => {
  if (e.target === cartModal) closeCartModal();
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && cartModal.style.display === 'block') closeCartModal();
});

function updateCartCount() {
  document.getElementById('cart-count').textContent = cart.length;
  // Save to localStorage
  localStorage.setItem('orderCart', JSON.stringify(cart));
}

function renderCart() {
  cartOrdersList.innerHTML = '';
  let total = 0;
  
  if (cart.length === 0) {
    cartOrdersList.innerHTML = '<p style="text-align:center;color:#888;padding:2rem;">No orders yet.</p>';
    cartTotal.textContent = '';
    return;
  }
  
  cart.forEach((order, idx) => {
    total += order.total;
    const div = document.createElement('div');
    div.className = 'cart-order-item';
    
    // Create coupon display
    let couponDisplay = '';
    if (order.couponCode && order.discountPercentage > 0) {
      couponDisplay = `
        <div class="cart-order-meta" style="color: #4CAF50; font-weight: bold;">
          🎫 Coupon: ${order.couponCode} (${order.discountPercentage}% off)
        </div>
        <div class="cart-order-meta">
          Base: ₹${order.baseTotal.toLocaleString()} | 
          Discount: ₹${order.discountAmount.toLocaleString()}
        </div>
      `;
    }
    
    // Create payment method display
    let paymentDisplay = '';
    if (order.paymentMethod) {
      const paymentIcons = {
        'card': '💳',
        'upi': '📱',
        'netbanking': '🏦',
        'wallet': '👛',
        'cash': '💰'
      };
      paymentDisplay = `
        <div class="cart-order-meta">
          ${paymentIcons[order.paymentMethod] || '💳'} Payment: ${order.paymentMethod.toUpperCase()}
        </div>
      `;
    }
    
    div.innerHTML = `
      <img src="${order.img}" class="cart-order-img" alt="${order.name}">
      <div class="cart-order-details">
        <div class="cart-order-title">${order.name}</div>
        <div class="cart-order-meta">Material: <b>${order.material}</b></div>
        <div class="cart-order-meta">From: <b>${order.pickup}</b> → <b>${order.drop}</b></div>
        <div class="cart-order-meta">Distance: <b>${order.distance} km</b> @ ₹${order.price}/km</div>
        <div class="cart-order-meta">Date: <b>${order.date}</b> at <b>${order.time}</b></div>
        <div class="cart-order-meta">Order ID: <b>${order.orderId}</b></div>
        <div class="cart-order-meta">Status: <b style="color: #ff9800;">${order.status}</b></div>
        ${couponDisplay}
        ${paymentDisplay}
        <div class="cart-order-price">Final Total: ₹${order.total.toLocaleString()}</div>
      </div>
      <button class="remove-order-btn" data-idx="${idx}">Remove</button>
    `;
    cartOrdersList.appendChild(div);
  });
  
  cartTotal.innerHTML = `
    <div class="cart-total-amount">Grand Total: ₹${total.toLocaleString()}</div>
    <div style="text-align: center; margin: 1rem 0; padding: 1rem; background: #e3f2fd; border-radius: 8px; color: #1976d2; font-size: 0.9rem;">
      <strong>Ready to Process:</strong> ${cart.length} order${cart.length > 1 ? 's' : ''} in cart
    </div>
    <div class="cart-actions">
      <button id="generate-receipt-btn" class="generate-receipt-btn">Generate Receipt</button>
      <button id="process-orders-btn" class="process-orders-btn">Process All Orders</button>
    </div>
  `;
  
  // Add event listeners for new buttons
  document.getElementById('generate-receipt-btn').addEventListener('click', generateReceipt);
  document.getElementById('process-orders-btn').addEventListener('click', processAllOrders);
  
  // Remove order logic
  cartOrdersList.querySelectorAll('.remove-order-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const idx = Number(btn.getAttribute('data-idx'));
      cart.splice(idx, 1);
      updateCartCount();
      renderCart();
    });
  });
} 

function processAllOrders() {
  if (cart.length === 0) {
    showNotification('No orders to process!', 'error');
    return;
  }
  
  // Show processing notification
  showNotification('Processing orders...', 'info');
  
  // Save orders to order history
  const orderHistory = JSON.parse(localStorage.getItem('transportOrderHistory')) || [];
  const processedOrders = cart.map(order => ({
    ...order,
    status: 'Processing',
    processedDate: new Date().toLocaleDateString(),
    processedTime: new Date().toLocaleTimeString()
  }));
  
  orderHistory.push(...processedOrders);
  localStorage.setItem('transportOrderHistory', JSON.stringify(processedOrders));
  
  // Clear current cart
  cart = [];
  updateCartCount();
  renderCart();
  
  // Show success message
  showNotification(`${processedOrders.length} orders processed successfully! Redirecting to order page...`, 'success');
  
  // Close cart modal
  closeCartModal();
  
  // Redirect to order processing page
  setTimeout(() => {
    window.location.href = 'order.html';
  }, 2000);
}

function generateReceipt() {
  if (cart.length === 0) {
    showNotification('No orders to generate receipt for!', 'error');
    return;
  }
  
  let receiptHTML = `
    <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px;">
      <div style="text-align: center; border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 30px;">
        <h1 style="color: #333; margin: 0;">BALAJI ROADLINK</h1>
        <p style="margin: 5px 0; color: #666;">Transport & Logistics Services</p>
        <p style="margin: 5px 0; color: #666;">Receipt Generated: ${new Date().toLocaleString()}</p>
      </div>
      
      <div style="margin-bottom: 30px;">
        <h2 style="color: #333; border-bottom: 1px solid #ccc; padding-bottom: 10px;">Order Summary</h2>
  `;
  
  let grandTotal = 0;
  let totalDiscount = 0;
  let totalBaseAmount = 0;
  
  cart.forEach((order, index) => {
    grandTotal += order.total;
    totalDiscount += order.discountAmount || 0;
    totalBaseAmount += order.baseTotal;
    
    receiptHTML += `
      <div style="border: 1px solid #ddd; margin: 15px 0; padding: 15px; border-radius: 8px;">
        <h3 style="margin: 0 0 10px 0; color: #333;">Order ${index + 1}: ${order.name}</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 15px;">
          <div><strong>Order ID:</strong> ${order.orderId}</div>
          <div><strong>Date:</strong> ${order.date}</div>
          <div><strong>Material:</strong> ${order.material}</div>
          <div><strong>Distance:</strong> ${order.distance} km</div>
          <div><strong>Pickup:</strong> ${order.pickup}</div>
          <div><strong>Drop:</strong> ${order.drop}</div>
          <div><strong>Rate:</strong> ₹${order.price}/km</div>
          <div><strong>Base Amount:</strong> ₹${order.baseTotal.toLocaleString()}</div>
          ${order.couponCode && order.discountPercentage > 0 ? `
          <div><strong>Coupon:</strong> ${order.couponCode} (${order.discountPercentage}% off)</div>
          <div><strong>Discount:</strong> ₹${order.discountAmount.toLocaleString()}</div>
          ` : ''}
          <div><strong>Final Amount:</strong> ₹${order.total.toLocaleString()}</div>
          ${order.paymentMethod ? `<div><strong>Payment Method:</strong> ${order.paymentMethod.toUpperCase()}</div>` : ''}
        </div>
      </div>
    `;
  });
  
  receiptHTML += `
        <div style="text-align: right; border-top: 2px solid #333; padding-top: 20px; margin-top: 20px;">
          ${totalDiscount > 0 ? `
          <div style="margin-bottom: 10px;">
            <span style="font-size: 1.1rem; color: #666;">Base Total: ₹${totalBaseAmount.toLocaleString()}</span><br>
            <span style="font-size: 1.1rem; color: #4CAF50;">Total Discount: ₹${totalDiscount.toLocaleString()}</span>
          </div>
          ` : ''}
          <h2 style="margin: 0; color: #333;">Grand Total: ₹${grandTotal.toLocaleString()}</h2>
        </div>
      </div>
      
      <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #ccc;">
        <p style="margin: 5px 0; color: #666;">Thank you for choosing Balaji Roadlink!</p>
        <p style="margin: 5px 0; color: #666;">For any queries, please contact us.</p>
      </div>
    </div>
  `;
  
  // Create a new window with the receipt
  const receiptWindow = window.open('', '_blank', 'width=900,height=700');
  receiptWindow.document.write(receiptHTML);
  receiptWindow.document.close();
  
  showNotification('Receipt generated successfully!', 'success');
}

function showNotification(message, type = 'info') {
  // Remove existing notification if any
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }
  
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    border-radius: 8px;
    color: white;
    font-weight: bold;
    z-index: 10000;
    animation: slideIn 0.3s ease-out;
    max-width: 300px;
    word-wrap: break-word;
  `;
  
  // Set background color based on type
  if (type === 'success') {
    notification.style.backgroundColor = '#4CAF50';
  } else if (type === 'error') {
    notification.style.backgroundColor = '#f44336';
  } else {
    notification.style.backgroundColor = '#2196F3';
  }
  
  document.body.appendChild(notification);
  
  // Auto remove after 3 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.animation = 'slideOut 0.3s ease-in';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.remove();
        }
      }, 300);
    }
  }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`;
document.head.appendChild(style);

// Initialize cart display on page load
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderCart();
}); 