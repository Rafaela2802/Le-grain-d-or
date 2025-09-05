const menuOpenButton = document.querySelector("#menu-open-button");
  const menuCloseButton = document.querySelector("#menu-close-button");

   
  
  menuOpenButton.addEventListener("click", () =>{ 
    //toggle mobile menu 
    document.body.classList.toggle("show-mobile-menu");
  });
  //close menu when close button is clicked
  menuCloseButton.addEventListener("click", () => {
    document.body.classList.remove("show-mobile-menu");
  });






  const swiper = new Swiper('.swiper', {
    slidesPerView: 1,
    spaceBetween: 25,
    loop: true,
    grabcursor: true,
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      dynamicbullets: true,
    },
    // Optionnel : responsive
    breakpoints: {
      0: { slidesPerView: 1 },

      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 }
    }


  });





