/*==================================== INICIALIZACIÓN ====================================*/

// Asigna eventos a los botones principales del carrito
document
  .getElementById("botonVaciarCarrito")
  .addEventListener("click", vaciarCarrito);
document
  .getElementById("botonFinalizarCompra")
  .addEventListener("click", finalizarCompra);
document
  .getElementById("botonCerrarModal")
  .addEventListener("click", cerrarModal);

// Inicializa la aplicación generando las pizzas y cargando el carrito guardado
generarPizzasEnHTML();
cargarCarrito();
actualizarCarritoDOM();
