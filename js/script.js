

  function filterProducts(type) {
    const products = document.querySelectorAll('.product_card');
    products.forEach(product => {
      // Mostrar todos los productos si se selecciona "all"
      if (type === 'all') {
        product.style.display = 'block';
      } else {
        // Verificar si la clase del producto coincide con el tipo seleccionado
        product.style.display = product.classList.contains(type) ? 'block' : 'none';
      }
    });
  }
  function filterServices(category) {
    let cards = document.querySelectorAll('.service_card');
    if (category === 'all') {
      cards.forEach(card => {
        card.style.display = 'block';
      });
    } else {
      cards.forEach(card => {
        if (card.classList.contains(category)) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    }
  }
  // Este script cambiará el estilo del botón cuando se active un slide
$('#carouselExampleControls').on('slide.bs.carousel', function (e) {
  // Remover la clase activa de todos los botones
  $('.carousel-btn').removeClass('active');
  
  // Agregar la clase activa al botón correspondiente
  $('.carousel-btn').eq($(e.relatedTarget).index()).addClass('active');
});

// Al cargar la página, asegurarse de que el primer botón tenga la clase activa
$(document).ready(function() {
  $('.carousel-btn').first().addClass('active');
});

  
