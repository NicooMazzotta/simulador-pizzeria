// Array de pizzas disponibles en el menú
const menuPizzas = [
  new Pizza("Muzzarella", 8000, ["muzzarella", "tomate"]),
  new Pizza("Napolitana", 8500, ["muzzarella", "tomate", "rodaja de tomate"]),
  new Pizza("Margarita", 9000, ["muzzarella", "tomate", "albahaca"]),
  new Pizza("Fugazzeta", 12000, ["muzzarella", "cebolla", "jamón"]),
  new Pizza("Cuatro Quesos", 12000, [
    "muzzarella",
    "fontina",
    "roquefort",
    "cheddar",
  ]),
];

// Array del carrito: se inicializa desde localStorage o vacío si no existe
let carrito = [];
