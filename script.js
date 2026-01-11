// Cart Logic
let cartItems = parseInt(localStorage.getItem('zeven_cart_count')) || 0;
const badge = document.getElementById('cartCount');
if(badge) badge.innerText = cartItems;

function setVariant(el, color) {
    document.getElementById('featuredImage').src = el.src;
    document.getElementById('activeColor').innerText = color;
    document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
}

function addToCart() {
    cartItems = 1; 
    localStorage.setItem('zeven_cart_count', cartItems);
    
    const product = {
        name: "SIGNATURE HOODIE",
        color: document.getElementById('activeColor').innerText,
        img: document.getElementById('featuredImage').src
    };
    localStorage.setItem('zeven_cart_data', JSON.stringify(product));
    
    if(badge) badge.innerText = cartItems;
    alert("Added to bag. Standard shipping (Rs. 200) applies.");
}

const cartBtn = document.getElementById('cartBtn');
if(cartBtn) {
    cartBtn.addEventListener('click', () => {
        const count = parseInt(localStorage.getItem('zeven_cart_count')) || 0;
        if (count === 0) {
            alert("Your cart is empty please buy first");
        } else {
            window.location.href = "cart.html";
        }
    });
}

// Nepal Clock Logic
function updateClock() {
    const clock = document.getElementById('nepalClock');
    if(!clock) return;
    
    const time = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kathmandu',
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
    }).format(new Date());
    
    clock.innerText = time;
}
setInterval(updateClock, 1000);
updateClock();