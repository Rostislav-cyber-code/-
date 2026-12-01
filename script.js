// Данные о машинах для галереи
const cars = [
    { id: 1, name: "Вантажний бус 2 метри", type: "bus", icon: "🚐", load: "800 кг", vol: "5 м³", price: "500 грн/год" },
    { id: 2, name: "Вантажний бус 3 метри", type: "bus", icon: "🚐", load: "1500 кг", vol: "9 м³", price: "500 грн/год" },
    { id: 3, name: "Вантажний бус 4 метри", type: "bus", icon: "🚐", load: "2000 кг", vol: "14 м³", price: "600 грн/год" },
    { id: 4, name: "Газель 4 метри", type: "truck", icon: "🚚", load: "1500 кг", vol: "16 м³", price: "700 грн/год" },
    { id: 5, name: "3 тонни", type: "truck", icon: "🚚", load: "3000 кг", vol: "20 м³", price: "800 грн/год" },
    { id: 6, name: "5 тонн", type: "truck", icon: "🚛", load: "5000 кг", vol: "34 м³", price: "1300 грн/год" },
    { id: 7, name: "10 тонн", type: "truck", icon: "🚛", load: "10000 кг", vol: "53 м³", price: "1600 грн/год" },
    { id: 8, name: "Борт 3 метри", type: "open", icon: "🛻", load: "1200 кг", vol: "6 м²", price: "1200 грн/год" },
    { id: 9, name: "Піраміда 3 метри", type: "open", icon: "🔺", load: "1500 кг", vol: "6 м²", price: "1200 грн/год" },
];

// Рендер карточек
function renderCars(filter = 'all') {
    const grid = document.getElementById('fleet-grid');
    grid.innerHTML = '';
    
    const filtered = filter === 'all' ? cars : cars.filter(c => c.type === filter);
    
    filtered.forEach(car => {
        const card = document.createElement('div');
        card.className = 'car-card';
        card.innerHTML = `
            <div class="car-img">${car.icon}</div>
            <div class="car-info">
                <div class="car-title">${car.name}</div>
                <ul class="car-specs">
                    <li>⚖️ Вантажопідйомність: ${car.load}</li>
                    <li>📦 Об'єм: ${car.vol}</li>
                </ul>
                <div class="car-price">${car.price}</div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Фильтрация
function filterCars(type) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    renderCars(type);
}

// Калькулятор
function updatePrice() {
    const rate = parseInt(document.getElementById('car-select').value);
    const hours = parseInt(document.getElementById('hours-input').value) || 2;
    const loaders = document.getElementById('loaders').checked ? 300 : 0;
    
    let total = (rate + loaders) * hours;
    
    // Анимация изменения цены
    const costEl = document.getElementById('total-cost');
    costEl.innerText = total;
    costEl.style.color = '#FFCC00';
    setTimeout(() => costEl.style.color = '#1A1A1A', 300);
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    renderCars();
    updatePrice();
});