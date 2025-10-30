// script.js
document.addEventListener('DOMContentLoaded', () => {
 
    gsap.from('.hero h1', { duration: 1, y: 50, opacity: 0 });
    gsap.from('.section', { duration: 1, y: 50, opacity: 0, stagger: 0.2 });

    let co2 = 0;
    setInterval(() => {
        co2 += Math.random() * 10;
        document.getElementById('co2-value').textContent = Math.floor(co2) + ' кг';
    }, 1000);
  
    document.getElementById('simulate-btn').addEventListener('click', () => {
        document.getElementById('sim-result').textContent = 'Повітря покращилося на 20%!';
        gsap.to('#sim-result', { duration: 0.5, color: '#4CAF50' });
    });

    const map = L.map('map-container').setView([50.45, 30.52], 5); // Центр на Україні
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

    L.marker([50.45, 30.52]).addTo(map).bindPopup('Київ: Встановлено 10 панелей, очищено 500 кг CO₂');
    L.marker([49.84, 24.03]).addTo(map).bindPopup('Львів: Встановлено 5 панелей, очищено 300 кг CO₂');

    document.getElementById('city-filter').addEventListener('change', (e) => {
        const city = e.target.value;
        if (city === 'kyiv') map.setView([50.45, 30.52], 12);
        else if (city === 'lviv') map.setView([49.84, 24.03], 12);
        else map.setView([50.45, 30.52], 5);
    });

    document.getElementById('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Повідомлення надіслано!');
    });

});