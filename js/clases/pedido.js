// Clase Pedido: representa cada item en el carrito con cantidad y cálculos
class Pedido {
  constructor(pizza, cantidad) {
    this.pizza = pizza;
    this.cantidad = cantidad;
    this.subtotal = pizza.precio * cantidad;
    this.descuento = 0;
    this.total = 0;
    this.calcularTotal();
  }

  // Calcula el porcentaje de descuento según la cantidad de pizzas
  calcularDescuento() {
    if (this.cantidad >= 3 && this.cantidad < 5) {
      this.descuento = 5;
    } else if (this.cantidad >= 5) {
      this.descuento = 10;
    }
  }

  // Calcula el precio total aplicando el descuento correspondiente
  calcularTotal() {
    this.calcularDescuento();
    this.total = this.pizza.precio * this.cantidad * (1 - this.descuento / 100);
  }

  // Actualiza la cantidad del pedido y recalcula los totales
  actualizarCantidad(nuevaCantidad) {
    this.cantidad = nuevaCantidad;
    this.subtotal = this.pizza.precio * nuevaCantidad;
    this.calcularTotal();
  }
}
