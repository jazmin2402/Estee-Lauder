document.addEventListener("DOMContentLoaded", () => {
  const cajas = document.querySelectorAll(".caja");
  const categorias = document.querySelectorAll(".categoria");
  const botones = document.querySelectorAll(".btn-menu");

  // --- Efecto al hacer clic ---
  cajas.forEach(caja => {
    caja.addEventListener("click", () => {
      caja.classList.toggle("oscuro");
    });
  });

  // --- Filtrar categorías desde el menú ---
  botones.forEach(boton => {
    boton.addEventListener("click", () => {
      const categoriaSeleccionada = boton.dataset.category;

      categorias.forEach(cat => {
        if (categoriaSeleccionada === "all" || cat.dataset.category === categoriaSeleccionada) {
          cat.style.display = "block";
        } else {
          cat.style.display = "none";
        }
      });
    });
  });
});

// --- Carrusel de imágenes ---
document.querySelectorAll(".carousel").forEach(carousel => {
  const imagesContainer = carousel.querySelector(".carousel-images");
  const images = imagesContainer.querySelectorAll("img");
  const prevBtn = carousel.querySelector(".prev");
  const nextBtn = carousel.querySelector(".next");

  let currentIndex = 0;

  const updateCarousel = () => {
    imagesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
  };

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    updateCarousel();
  });

  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateCarousel();
  });
});
