document.addEventListener('DOMContentLoaded', function() {
    // 1. Mensagem de Boas-Vindas
    alert("Bem-vindo ao Jornal do 2º Ano de CH!");

    // 2. Funcionalidade do Carrossel
    const carouselContainer = document.querySelector('.carousel-container');
    const carouselItems = document.querySelectorAll('.carousel-item');
    const prevButton = document.querySelector('.carousel-button.prev');
    const nextButton = document.querySelector('.carousel-button.next');
    const dotsContainer = document.querySelector('.carousel-dots');

    let currentIndex = 0;
    let intervalId; // Para armazenar o ID do intervalo do autoplay

    // Cria os pontos (dots) de navegação
    carouselItems.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (index === 0) {
            dot.classList.add('active');
        }
        dot.addEventListener('click', () => {
            goToSlide(index);
            resetAutoplay();
        });
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function updateCarousel() {
        // Move o carrossel horizontalmente
        carouselContainer.style.transform = `translateX(${-currentIndex * 100}%)`;

        // Atualiza os pontos ativos
        dots.forEach((dot, index) => {
            dot.classList.remove('active');
            if (index === currentIndex) {
                dot.classList.add('active');
            }
        });
    }

    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % carouselItems.length;
        updateCarousel();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + carouselItems.length) % carouselItems.length;
        updateCarousel();
    }

    // Event Listeners para os botões
    nextButton.addEventListener('click', () => {
        nextSlide();
        resetAutoplay(); // Reseta o autoplay ao clicar manualmente
    });

    prevButton.addEventListener('click', () => {
        prevSlide();
        resetAutoplay(); // Reseta o autoplay ao clicar manualmente
    });

    // Autoplay do carrossel
    function startAutoplay() {
        intervalId = setInterval(nextSlide, 5000); // Muda de slide a cada 5 segundos (5000ms)
    }

    function stopAutoplay() {
        clearInterval(intervalId);
    }

    function resetAutoplay() {
        stopAutoplay();
        startAutoplay();
    }

    // Inicia o autoplay quando a página carrega
    startAutoplay();

    // Pausa o autoplay quando o mouse está sobre o carrossel
    carouselContainer.parentNode.addEventListener('mouseenter', stopAutoplay);
    carouselContainer.parentNode.addEventListener('mouseleave', startAutoplay);
});