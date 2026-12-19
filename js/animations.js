export function animate() {
  $.fx.off = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Reveal lower home sections once as they enter the viewport.
  if (!$.fx.off && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          $(entry.target).animate({ opacity: 1 }, 300);
          observer.unobserve(entry.target);
        }
      }
    });
    $(".hero ~ .band").each(function () {
      $(this).css("opacity", 0.4);
      observer.observe(this);
    });
  }
  $(".intro,.art").each(function (i) {
    $(this)
      .css({ opacity: 0, top: 10 })
      .delay(100 * i)
      .animate({ opacity: 1, top: 0 }, 450);
  });
  $(document).on("click", ".expand", function () {
    const active = this.getAttribute("aria-expanded") === "true";
    this.setAttribute("aria-expanded", !active);
    $(this).next().stop(true, true).slideToggle(200);
  });
  $("#top").on("click", () => $("html,body").animate({ scrollTop: 0 }, 350));
  function scroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    $("progress").val(max ? scrollY / max : 0);
    $("#top").toggle(scrollY > 380);
  }
  $(window).on("scroll resize", scroll);
  scroll();
}
