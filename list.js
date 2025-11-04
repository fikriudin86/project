document.addEventListener('DOMContentLoaded', () =>{
    const navToggle = document.getElementById('navToggle');
    const mainNav = document.getElementById('mainNav');
    navToggle && navToggle.addEventListener('click', () =>{
        if (mainNav.style.display === 'flex') mainNav.style.display = '';
        else mainNav.style.display = 'flex';
    });

    const mountains = [
        {title: "Gununng Semeru - Via Ranu Pani", rating: 4.5, distance: "19,39 Km", time: "3 Hari", difficulty: "Ahli",image: "img/Semeru.jpg"},
        {title: "Gununng Semeru - Via Watu Renjeng", rating: 5.0, distance: "7,5 Km", time: "2 Hari", difficulty: "Sedang",image: "img/Semeru.jpg"},
        {title: "Gununng Arjuno - Via Sumber Brantas", rating: 4.9, distance: "29 Km", time: "3 Hari", difficulty: "Ahli",image: "img/Arjuno.jpg"},
        {title: "Gununng Arjuno - Via Tretes", rating: 4.3, distance: "13,85 Km", time: "3 Hari", difficulty: "Ahli",image: "img/Arjuno.jpg"},
        {title: "Gununng Raung - Via KaliBaru", rating: 4.2, distance: "27,4 Km", time: "3-4 Hari", difficulty: "Ahli",image: "img/Raung.jpg"},
        {title: "Gununng Raung - Via Sumberwringin", rating: 4.6, distance: "10,31 Km", time: "2 Hari", difficulty: "Ahli",image: "img/Raung.jpg"},
        {title: "Gununng Lawu - Via Candi Ceto", rating: 5.0, distance: "9.75 Km", time: "2 Hari", difficulty: "Ahli",image: "img/Lawu.jpg"},
        {title: "Gununng Lawu - Via Cemoro Sewu", rating: 4.7, distance: "7 Km", time: "2 Hari", difficulty: "Sedang",image: "img/Lawu.jpg"},
        {title: "Gununng Welirang - Via Tretes", rating: 4.6, distance: "15 Km", time: "3 Hari", difficulty: "Sedang",image: "img/Welirang.jpg"},
        {title: "Gununng Welirang - Via Sumber Brantas", rating: 4.5, distance: "9,48 Km", time: "2 hari", difficulty: "Sedang",image: "img/Welirang.jpg"},
        {title: "Gununng Argopuro - Via Baderan", rating: 4.9, distance: "40 Km", time: "5 Hari", difficulty: "Ahli",image: "img/Argopuro.jpg"},
        {title: "Gununng Argopuro - Via Bremi", rating: 5.0, distance: "7,5 Km", time: "4 Hari", difficulty: "Ahli",image: "img/Argopuro.jpg"},
        {title: "Gununng Buthak - Via Panderman", rating: 5.0, distance: "10,74 Km", time: "2 Hari", difficulty: "Pemula",image: "img/Buthak.jpg"},
        {title: "Gununng Buthak - Via Sirah Kencong", rating: 4.7, distance: "10 Km", time: "2 Hari", difficulty: "Pemula",image: "img/Buthak.jpg"},
    ];

    const listEl = document.getElementById('mountainList');
    function renderList(items){
        listEl.innerHTML = '';
        items.forEach(m => {
            const card = document.createElement('article');
            card.className = 'card';
            card.innerHTML = `
            <div class="thumb">
                <img src="${m.image}" alt="${m.title.split('-')[0].trim()}">
            </div>
            <h4>${m.title}</h4>
            <div class="meta">
                <span>Rating: ${m.rating} ⭐</spam>
                <span>${m.distance}</span>
                <span>${m.time}</span>
                <span>${m.difficulty}</span>
            </div>`;
            listEl.appendChild(card);
        });
        
    }

    renderList(mountains);

    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    searchBtn.addEventListener('click', () => {
        const q = searchInput.value.trim().toLowerCase();
        if (!q) return renderList(mountains);
        const filtered = mountains.filter(m => m.title.toLowerCase().includes(q));
        renderList(filtered.length ? filtered : [{title: "Tidak ditemukan", rating: "-", distance: "-", time: "-", difficulty: "-"}]);
    });
});