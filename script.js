$(document).ready(function(){
  console.log("jQuery is ready!");

  // Task1 — selectors & css
  $("#change-content").on("click", function(){
    $("#by-id").text("Changed by #by-id via .text()");
    $(".by-class").html(function(i){ return "<strong>Changed</strong> class item #" + (i+1); });
    $("#by-id").css({color: "#e11d48", "font-weight":"700"});
    $(".by-class").css({"background":"#fff1f2","padding":"6px"});
  });

  // Task2 — show/hide/toggle
  $("#btn-hide").click(function(){ $("#visible-paragraph").hide(400); });
  $("#btn-show").click(function(){ $("#visible-paragraph").show(400); });
  $("#btn-toggle").click(function(){ $("#visible-paragraph").toggle(400); });

  // Task3 — fade
  $("#fade-in").click(function(){ $("#fade-img").fadeIn(600); });
  $("#fade-out").click(function(){ $("#fade-img").fadeOut(600); });
  $("#fade-toggle").click(function(){ $("#fade-img").fadeToggle(600); });

  // Task4 — slide
  $("#panel-toggle").click(function(){ $("#sliding-panel").slideToggle(400); });

  // Task5 — add/remove
  let counter = 3;
  $("#add-item").click(function(){ $("#item-list").append("<li>Item " + (counter++) + "</li>"); });
  $("#remove-item").click(function(){ $("#item-list li:last").remove(); if(counter>3) counter--; });

  // Task6 — modify attributes
  $("#change-src").click(function(){
    const img = $("#change-src-img");
    const src = img.attr("src");
    if(src.indexOf("seed/attr") !== -1){
      img.attr("src","https://picsum.photos/seed/attr2/320/180");
    } else {
      img.attr("src","https://picsum.photos/seed/attr/320/180");
    }
  });
  $("#change-href").click(function(){
    $("#dynamic-link").attr("href","https://www.wikipedia.org").text("Go to Wikipedia");
  });

  // Task7 — live form
  $("#input-name").on("input", function(){ $("#live-name").text($(this).val() || "—"); });
  $("#input-email").on("input", function(){ $("#live-email").text($(this).val() || "—"); });

  // Task8 — basic animation
  $("#animate-basic").click(function(){
    const box = $("#box .box");
    box.animate({width: "160px", height: "160px", left: "100px"}, 600)
       .animate({opacity: 0.8}, 400)
       .animate({width: "80px", height: "80px", left: "0px", opacity: 1}, 500);
  });

  // Task9 — sequential
  $("#animate-seq").click(function(){
    const box = $("#box-seq .box");
    box.animate({left: "+=200px"}, 500)
       .animate({top: "+=40px"}, 500)
       .animate({width: "40px", height: "40px"}, 400)
       .animate({left: "0px", top: "0px", width: "80px", height: "80px"}, 600);
  });

  // Task10 — combined
  $("#animate-combined").click(function(){
    const box = $("#box-combined .box");
    box.animate({left: "+=120px", top: "+=40px", width: "140px", height: "140px", opacity: 0.6}, 700, function(){
      $(this).animate({left: "0px", top: "0px", width: "80px", height: "80px", opacity: 1}, 500);
    });
  });

  // Task11 — gallery
  $("#thumbnails").on("click", ".thumb", function(){
    const big = $(this).data("large");
    $("#large").fadeOut(150, function(){ $(this).attr("src", big).fadeIn(300); });
    $(".thumb").removeClass("border-primary");
    $(this).addClass("border-primary");
  });

  // convenience: 'h' toggles visible paragraph
  $(document).on("keydown", function(e){
    if(e.key === "h") $("#visible-paragraph").toggle(300);
  });
});