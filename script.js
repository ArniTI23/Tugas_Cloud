document.addEventListener("DOMContentLoaded", function () {
  const typedElement = document.querySelector(".typed");

  if (typedElement) {
    let typedStrings = typedElement.getAttribute("data-typed-items");
    typedStrings = typedStrings.split(", ");

    new Typed(".typed", {
      strings: typedStrings,
      typeSpeed: 80,     // kecepatan ketik
      backSpeed: 50,     // kecepatan hapus
      backDelay: 2000,   // jeda sebelum hapus
      loop: true         // berulang terus
    });
  }
});
