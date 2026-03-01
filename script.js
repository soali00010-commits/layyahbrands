const products = {
    men: [
        { id: 1, name: "Charcoal Wool Suit", price: 28500, colors: ["#2d3436", "#000000", "#636e72"], image: "men_banner.png" },
        { id: 2, name: "Navy Velvet Sherwani", price: 55000, colors: ["#0a3d62", "#1e272e"], image: "men_banner.png" },
        { id: 3, name: "Premium Cotton Kurta", price: 9500, colors: ["#ffffff", "#dfe6e9", "#b2bec3"], image: "men_banner.png" },
        { id: 10, name: "Embroidered Waistcoat", price: 12500, colors: ["#2c3e50", "#34495e"], image: "men_banner.png" },
        { id: 11, name: "Royal Peshawari Chappal", price: 6500, colors: ["#4b2c20", "#000000"], image: "men_banner.png" }
    ],
    women: [
        { id: 4, name: "Gold Silk Lehnga", price: 85000, colors: ["#d4af37", "#f1c40f"], image: "women_banner.png" },
        { id: 5, name: "Chiffon Party Wear", price: 38000, colors: ["#fab1a0", "#ff7675"], image: "women_banner.png" },
        { id: 6, name: "Bridal Luxury Collection", price: 125000, colors: ["#d63031", "#8e44ad"], image: "women_banner.png" },
        { id: 12, name: "Velvet Shawl - Maroon", price: 18500, colors: ["#800000", "#4a0404"], image: "women_banner.png" },
        { id: 13, name: "Organza Semi-Formal", price: 24500, colors: ["#a29bfe", "#dfe6e9"], image: "women_banner.png" }
    ],
    baba: [
        { id: 14, name: "Baba Cotton Kurta", price: 4500, colors: ["#ffffff", "#3498db"], image: "kids_banner.png" },
        { id: 15, name: "Boys Party Waistcoat", price: 5500, colors: ["#2c3e50", "#e74c3c"], image: "kids_banner.png" },
        { id: 16, name: "Junior Denim Set", price: 6800, colors: ["#2980b9", "#7f8c8d"], image: "kids_banner.png" },
        { id: 17, name: "Baba Traditional Shalwar", price: 3800, colors: ["#ecf0f1", "#95a5a6"], image: "kids_banner.png" },
        { id: 18, name: "Boys Sherwani - Mini", price: 12500, colors: ["#000000", "#d4af37"], image: "kids_banner.png" }
    ],
    baby: [
        { id: 19, name: "Infant Floral Frock", price: 3500, colors: ["#ff7675", "#fdcb6e"], image: "kids_banner.png" },
        { id: 20, name: "Baby Silk Poshak", price: 7500, colors: ["#e84393", "#f8a5c2"], image: "kids_banner.png" },
        { id: 21, name: "Girls Lace Tutu", price: 4800, colors: ["#ffffff", "#fab1a0"], image: "kids_banner.png" },
        { id: 22, name: "Baby Embroidered Kurti", price: 5200, colors: ["#55efc4", "#81ecec"], image: "kids_banner.png" },
        { id: 23, name: "Newborn Gift Set", price: 8500, colors: ["#fab1a0", "#74b9ff"], image: "kids_banner.png" }
    ]
};

function openRoom(roomType) {
    const roomsSection = document.getElementById('rooms');
    const heroSection = document.getElementById('hero');
    const detailSection = document.getElementById('room-detail');
    const grid = document.getElementById('product-grid');
    const header = document.getElementById('room-header');

    // Toggle Visibility
    roomsSection.classList.add('hidden');
    heroSection.classList.add('hidden');
    detailSection.classList.remove('hidden');

    // Set Header
    header.innerHTML = `<h2 class="section-title">${roomType.toUpperCase()} COLLECTION</h2>`;

    // Render Products
    grid.innerHTML = products[roomType].map(p => `
        <div class="product-card glass-card animate-fade-in">
            <img src="${p.image}" alt="${p.name}" class="product-image">
            <h3>${p.name}</h3>
            ${p.sub ? `<p class="category-tag">${p.sub.toUpperCase()}</p>` : ''}
            <p class="price-tag">Rs. ${p.price.toLocaleString()}</p>
            <div class="colors">
                ${p.colors.map(c => `<div class="color-dot" style="background-color: ${c}"></div>`).join('')}
            </div>
            <button class="premium-btn" style="margin-top: 1rem; width: 100%; padding: 0.8rem">View Details</button>
        </div>
    `).join('');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeRoom() {
    document.getElementById('rooms').classList.remove('hidden');
    document.getElementById('hero').classList.remove('hidden');
    document.getElementById('room-detail').classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
