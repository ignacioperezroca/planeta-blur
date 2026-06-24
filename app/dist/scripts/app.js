// -------------------------
// ANIMATIONS
// -------------------------

// Variables
// Calc Window Height
var winHeight = $(window).height();
var winWidth = $(window).width();
var docHeight = $(document).height();
var mq = window.matchMedia("(max-width: 768px)").matches;



$(document).ready(function(){


  // Loader
  $(window).on("load", function() {
    console.log("imgs loaded");
    $(".loader").fadeOut(600);
    $('#page-content-wrapper').fadeIn(600);
    $('.section').css('width' , winWidth);

  })

  // Sidebar Wrapper TOGGLE
  $(".navbar-toggle").click(function(e) {
      e.preventDefault();
      $("#wrapper").toggleClass("sidebar-toggle");
      $('.social-block').fadeToggle();
  });
  $("#sidebar-closebox").click(function(e) {
      e.preventDefault();
      $("#wrapper").toggleClass("sidebar-toggle");
      $('.social-block').fadeToggle();
  });
  
  // Go to SIDEBAR
  function scrollToAnchor(aid){
     var aTag = $("#"+ aid);
     $('html,body').animate({scrollTop: aTag.offset().top-90},'slow');
  }

  $('.gotop').click(function(){
    scrollToAnchor('wrapper');
  });

  $('.godown').click(function(){
    scrollToAnchor('section-02');
  });

  // Scroll transition
    $(function(){
      var hasBeenTrigged = false;
      $(window).scroll(function() {
        if(mq){
          if ($(this).scrollTop() >= 230 && !hasBeenTrigged) {
            $('#navbar').addClass('navbar-shrink');
            hasBeenTrigged = true;
          }else if(($(this).scrollTop() <= 230)){
            $('#navbar').removeClass('navbar-shrink');
            hasBeenTrigged = false;
          }
        }else{
          if ($(this).scrollTop() >= 530 && !hasBeenTrigged) {
            $('#navbar').addClass('navbar-shrink');
            hasBeenTrigged = true;
          }else if(($(this).scrollTop() <= 530)){
            $('#navbar').removeClass('navbar-shrink');
            hasBeenTrigged = false;
          }
        }
      });
    });
  
  // Calc Window Height
  $('.height-calc').css('height', winHeight).css('max-height', '708px');

  // CirclePointer
  $(".go-top--section").mouseenter(
    function() {
      console.log("hasBeenTrigged");
      $('.circle-pointer').toggleClass("slideDown");
    }
  );  

  
});




