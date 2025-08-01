let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const totalSlides = slides.length;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
}

document.querySelector('.carousel-prev').addEventListener('click', () => {
    currentSlide = (currentSlide === 0) ? totalSlides - 1 : currentSlide - 1;
    showSlide(currentSlide);
});

document.querySelector('.carousel-next').addEventListener('click', () => {
    currentSlide = (currentSlide === totalSlides - 1) ? 0 : currentSlide + 1;
    showSlide(currentSlide);
});

// Savatcha funksiyalari
let cart = [];

function updateCartDisplay() {
    const cartItemsDiv = document.getElementById('cart-items');
    const cartCountSpan = document.getElementById('cart-count');
    const cartTotalSpan = document.getElementById('cart-total');

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p>Savatchada hozircha taom yo‘q.</p>';
        cartTotalSpan.textContent = '0 UZS';
    } else {
        cartItemsDiv.innerHTML = '';
        let total = 0;
        cart.forEach(item => {
            total += item.price * item.quantity;
            const itemDiv = document.createElement('div');
            itemDiv.innerHTML = `
                <p>${item.name} - ${item.price} UZS x ${item.quantity} = ${item.price * item.quantity} UZS
                <button onclick="removeFromCart('${item.id}')">O‘chirish</button></p>
            `;
            cartItemsDiv.appendChild(itemDiv);
        });
        cartTotalSpan.textContent = `${total} UZS`;
    }
    cartCountSpan.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

function addToCart(id, name, price) {
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }
    updateCartDisplay();
}

function removeFromCart(id) {
    const itemIndex = cart.findIndex(item => item.id === id);
    if (itemIndex !== -1) {
        cart[itemIndex].quantity--;
        if (cart[itemIndex].quantity === 0) {
            cart.splice(itemIndex, 1);
        }
    }
    updateCartDisplay();
}

document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
        const card = button.parentElement;
        const id = card.dataset.id;
        const name = card.querySelector('h3').textContent;
        const price = parseInt(card.dataset.price);
        addToCart(id, name, price);
    });
});

document.getElementById('clear-cart').addEventListener('click', () => {
    cart = [];
    updateCartDisplay();
});