const swiper = new Swiper('.masters-slider', {

    autoplay: {
        delay: 3000, 
        disableOnInteraction: false, 
        pauseOnMouseEnter: true, 
    },

    loop: true,

    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },

    
});