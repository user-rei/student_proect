
// 1. ПОЯВЛЕНИЕ БЛОКОВ ПРИ ПРОКРУТКЕ

const sections = document.querySelectorAll('main section');

sections.forEach(section => {
    section.classList.add('reveal');
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(section => {
    observer.observe(section);
});


// 2. КНОПКА ПРОКРУТКИ НАВЕРХ

const topButton = document.createElement('button');

topButton.id = 'backToTop';
topButton.textContent = '↑';

document.body.appendChild(topButton);

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        topButton.classList.add('visible');
    } else {
        topButton.classList.remove('visible');
    }
});

topButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


// 3. ПОДСВЕТКА ТЕКУЩЕЙ СТРАНИЦЫ В МЕНЮ

const links = document.querySelectorAll('nav a');
const currentPage = location.pathname.split('/').pop() || 'index.html';

links.forEach(link => {
    const linkPage = link.getAttribute('href');

    if (linkPage === currentPage) {
        link.style.color = '#b4d5ed';
    }
});


// 4. УВЕЛИЧЕНИЕ ФОТОГРАФИЙ ПРИ КЛИКЕ

const images = document.querySelectorAll('main img');

images.forEach(img => {
    img.style.cursor = 'pointer';

    img.addEventListener('click', () => {
        const overlay = document.createElement('div');
        overlay.className = 'lightbox';

        const largeImage = document.createElement('img');
        largeImage.src = img.src;
        largeImage.alt = img.alt;

        overlay.appendChild(largeImage);
        document.body.appendChild(overlay);

        overlay.addEventListener('click', () => {
            overlay.remove();
        });

        document.addEventListener('keydown', function closeImage(e) {
            if (e.key === 'Escape') {
                overlay.remove();
                document.removeEventListener('keydown', closeImage);
            }
        });
    });
});
