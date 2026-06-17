//  $(document).ready(function(){

$('.container').slick({
  centerMode: true,
  centerPadding: '60px',
  slidesToShow: 3,
  
  responsive: [
    {
      breakpoint: 768,
      settings: {
        arrows: false,
        centerMode: true,
        centerPadding: '40px',
        slidesToShow: 2
      }
    },
    {
      breakpoint: 480,
      settings: {
        arrows: false,
        centerMode: true,
        centerPadding: '20px',
        slidesToShow: 1
      }
    }
  ]
});

// });

$('.containerA').slick();
