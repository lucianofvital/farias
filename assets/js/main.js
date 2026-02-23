// --- INICIALIZAÇÃO DO SWIPER ---
var swiper = new Swiper(".mySwiper", {
    spaceBetween: 0,
    centeredSlides: true,
    effect: "fade", // Efeito de transição suave
    speed: 1500,    // Velocidade da troca (1.5s)
    
    autoplay: {
        delay: 3500, // Tempo parado em cada foto (3.5s)
        disableOnInteraction: false, // Continua rodando mesmo se tocar
    },
});