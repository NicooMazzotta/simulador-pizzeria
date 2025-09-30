// Guarda el estado actual del carrito en localStorage
function guardarCarrito() {
  // Convierte los pedidos a un formato simple para guardar
  const carritoParaGuardar = carrito.map((pedido) => ({
    pizza: pedido.pizza,
    cantidad: pedido.cantidad,
  }));
  localStorage.setItem("carrito", JSON.stringify(carritoParaGuardar));
}

// Carga el carrito desde localStorage al iniciar la aplicación
function cargarCarrito() {
  const carritoGuardado = JSON.parse(localStorage.getItem("carrito"));

  // Si existe un carrito guardado, reconstruye los objetos Pedido
  if (carritoGuardado && carritoGuardado.length > 0) {
    carrito = carritoGuardado.map((item) => {
      const pizza = new Pizza(
        item.pizza.nombre,
        item.pizza.precio,
        item.pizza.ingredientes
      );
      return new Pedido(pizza, item.cantidad);
    });
  }
}
