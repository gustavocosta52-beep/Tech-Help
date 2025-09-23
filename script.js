// ===== Scroll suave para navegação =====
document.querySelectorAll('nav a, footer a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80, // ajustar conforme altura do header
                behavior: 'smooth'
            });
        }
    });
});

// ===== Tabs de Categorias =====
const pcsTab = document.getElementById('pcsTab');
const componentsTab = document.getElementById('componentsTab');
const perifericosTab = document.getElementById('perifericosTab');
const productsContent = document.getElementById('productsContent');

const products = {
    pcs: [
        {
            img: 'https://www.kabum.com.br/_next/image?url=https%3A%2F%2Fimages6.kabum.com.br%2Fprodutos%2Ffotos%2Fsync_mirakl%2F632946%2FComputador-PC-Gamer-Com-RTX-3060-12gb-Intel-I5-12400-16gb-Ram-SSD-Nvme-1TB-Win11-Pro-Pronto-Para-Uso_1725459938_gg.jpg&w=1920&q=75',
            title: 'PC Gamer RTX 3060',
            desc: 'Intel i5 | 16GB RAM | 512GB SSD',
            price: 'R$ 4.999'
        },
        {
            img: 'https://www.kabum.com.br/_next/image?url=https%3A%2F%2Fimages6.kabum.com.br%2Fprodutos%2Ffotos%2Fsync_mirakl%2F632946%2FComputador-PC-Gamer-Com-RTX-3060-12gb-Intel-I5-12400-16gb-Ram-SSD-Nvme-1TB-Win11-Pro-Pronto-Para-Uso_1725459938_gg.jpg&w=1920&q=75',
            title: 'PC Gamer RTX 3060',
            desc: 'Intel i5 | 16GB RAM | 512GB SSD',
            price: 'R$ 4.999'
        },
        {
            img: 'https://www.kabum.com.br/_next/image?url=https%3A%2F%2Fimages6.kabum.com.br%2Fprodutos%2Ffotos%2Fsync_mirakl%2F632946%2FComputador-PC-Gamer-Com-RTX-3060-12gb-Intel-I5-12400-16gb-Ram-SSD-Nvme-1TB-Win11-Pro-Pronto-Para-Uso_1725459938_gg.jpg&w=1920&q=75',
            title: 'PC Gamer RTX 3060',
            desc: 'Intel i5 | 16GB RAM | 512GB SSD',
            price: 'R$ 4.999'
        }
    ],
    components: [
        {
            img: 'https://a-static.mlcdn.com.br/800x560/processador-intel-core-i7-12700-lga1700-cache-25mb-2-1ghz/cltech/17328/2891a907e0bf1353dbd028b52fdcb33d.jpeg',
            title: 'Intel Core i7-12700K',
            desc: '12ª Geração | 12 Cores',
            price: 'R$ 2.199'
        },
        {
            img: 'https://a-static.mlcdn.com.br/800x560/processador-intel-core-i7-12700-lga1700-cache-25mb-2-1ghz/cltech/17328/2891a907e0bf1353dbd028b52fdcb33d.jpeg',
            title: 'Intel Core i7-12700K',
            desc: '12ª Geração | 12 Cores',
            price: 'R$ 2.199'
        },
        {
            img: 'https://a-static.mlcdn.com.br/800x560/processador-intel-core-i7-12700-lga1700-cache-25mb-2-1ghz/cltech/17328/2891a907e0bf1353dbd028b52fdcb33d.jpeg',
            title: 'Intel Core i7-12700K',
            desc: '12ª Geração | 12 Cores',
            price: 'R$ 2.199'
        }
    ],
    perifericos: [
        {
            img: 'https://www.equipe2000.com.br/Produtos/e2xc-001003562-mouse-gamer-rgb-6200-dpi-sensor-opt-pixart-3327-c-mcu-mo-tgr002-1.jpg',
            title: 'Mouse Gamer RGB',
            desc: '12.000 DPI | Wireless',
            price: 'R$ 299'
        },
        {
            img: 'https://www.equipe2000.com.br/Produtos/e2xc-001003562-mouse-gamer-rgb-6200-dpi-sensor-opt-pixart-3327-c-mcu-mo-tgr002-1.jpg',
            title: 'Mouse Gamer RGB',
            desc: '12.000 DPI | Wireless',
            price: 'R$ 299'
        },
        {
            img: 'https://www.equipe2000.com.br/Produtos/e2xc-001003562-mouse-gamer-rgb-6200-dpi-sensor-opt-pixart-3327-c-mcu-mo-tgr002-1.jpg',
            title: 'Mouse Gamer RGB',
            desc: '12.000 DPI | Wireless',
            price: 'R$ 299'
        }
    ]
};

function loadProducts(category) {
    productsContent.innerHTML = '';
    products[category].forEach(prod => {
        const card = document.createElement('div');
        card.className = 'product-card bg-black p-4 rounded-lg tech-border shadow-lg transition-transform duration-300';
        card.innerHTML = `
            <img src="${prod.img}" alt="${prod.title}" class="w-full h-32 object-cover rounded-md mb-2"/>
            <h3 class="text-lg font-bold text-white mb-2">${prod.title}</h3>
            <p class="text-gray-300 text-sm mb-2">${prod.desc}</p>
            <div class="flex justify-between items-center">
                <span class="text-2xl font-bold tech-accent">${prod.price}</span>
                <button class="bg-[#00f5d4] text-black px-4 py-1 rounded-md font-bold text-sm add-to-cart">Adicionar</button>
            </div>
        `;
        productsContent.appendChild(card);
    });
}

// Inicializa com PCs
loadProducts('pcs');

// Eventos das Tabs
pcsTab.addEventListener('click', () => loadProducts('pcs'));
componentsTab.addEventListener('click', () => loadProducts('components'));
perifericosTab.addEventListener('click', () => loadProducts('perifericos'));

// ===== Carrinho =====
document.body.addEventListener('click', function(e) {
    if(e.target.classList.contains('add-to-cart')) {
        alert('Produto adicionado ao carrinho!');
    }
});

// ===== Newsletter =====
const newsletterForm = document.querySelector('footer form');
newsletterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    if(emailInput.value) {
        alert(`Obrigado por assinar a newsletter: ${emailInput.value}`);
        emailInput.value = '';
    } else {
        alert('Por favor, insira um email válido.');
    }
});

