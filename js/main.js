/*==================================== INICIALIZACIÓN ====================================*/

// Asigna eventos a los botones principales del carrito
document
  .getElementById("botonVaciarCarrito")
  .addEventListener("click", vaciarCarrito);
document
  .getElementById("botonFinalizarCompra")
  .addEventListener("click", finalizarCompra);

// Función principal que inicializa toda la aplicación
async function inicializarApp() {
  try {
    // Carga las pizzas desde el archivo JSON
    await cargarPizzasDesdeJSON();

    // Carga el carrito guardado en localStorage
    cargarCarrito();

    // Actualiza la visualización del carrito
    actualizarCarritoDOM();
  } catch (error) {
    // Manejo de errores críticos en la inicialización
    Swal.fire({
      icon: "error",
      title: "Error al iniciar",
      text: "Hubo un problema al cargar la aplicación. Por favor, recarga la página.",
      confirmButtonColor: "#e74c3c",
    });
  }
}

// Ejecuta la inicialización cuando el DOM esté completamente cargado
inicializarApp();
