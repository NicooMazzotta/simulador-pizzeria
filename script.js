/*====================================CLASES====================================*/

class Pizza {
  constructor(nombre, precio, ingredientes) {
    this.nombre = nombre;
    this.precio = precio;
    this.ingredientes = ingredientes;
  }

  mostrarPizza() {
    console.log(
      this.nombre + " || " + this.ingredientes + " || $" + this.precio
    );
  }
}

class Pedido {
  constructor(pizza, cantidad) {
    this.pizza = pizza;
    this.cantidad = cantidad;
    this.subtotal = pizza.precio * cantidad;
    this.descuento = 0;
    this.total = 0;
  }

  calcularDescuento() {
    if (this.cantidad >= 3 && this.cantidad < 5) {
      this.descuento = 5;
    } else if (this.cantidad >= 5) {
      this.descuento = 10;
    }
  }

  calcularTotal() {
    this.calcularDescuento();
    this.total = this.pizza.precio * this.cantidad * (1 - this.descuento / 100);
  }

  mostrarResumen() {
    return `\n${this.cantidad} de ${this.pizza.nombre}: ${this.descuento}% de descuento aplicado \n\t TOTAL: ${this.total}$`;
  }
}

/*==================================== Funciones ====================================*/

/*Repasa las pizzas disponibles*/
function mostrarMenu(menuPizzas) {
  for (let i = 0; i < menuPizzas.length; i++) {
    console.log(`${i + 1}| ${menuPizzas[i].nombre} - $${menuPizzas[i].precio}`);
    console.log("===========================");
  }
}

/*toma el pedido consultando entre las opciones disponibles de pizzas, la cantidad y devuleve un pedido completo*/
function tomarPedido(menuPizzas) {
  let opcion = parseInt(prompt("Elija una pizza (1-5)"));

  while (opcion < 1 || opcion > 5) {
    opcion = parseInt(prompt("Elija una opcion valida (1-5)"));
  }

  let cantidad = parseInt(
    prompt(
      `La ${
        menuPizzas[opcion - 1].nombre
      } lleva los siguientes ingredinetes:\n ${
        menuPizzas[opcion - 1].ingredientes
      }\nelija la cantidad de unidades (hay descuento a partir de 3 o 5 unidades!)`
    )
  );

  let pedido = new Pedido(menuPizzas[opcion - 1], cantidad);
  pedido.calcularTotal();

  return pedido;
}

/*Muestra por pantalla los pedidos acumulados hasta el momento y su total*/
function mostrarPedido(pedidos) {
  let pedido = "";
  let total = 0;
  for (let i = 0; i < pedidos.length; i++) {
    pedido += `${pedidos[i].cantidad} de ${pedidos[i].pizza.nombre} = $${pedidos[i].total}\n`;
    total += pedidos[i].total;
  }

  alert(
    `Tu pedido final es:\n\n ${pedido}\n TOTAL: $${total}\n Muchas gracias por pedir! `
  );
}

/*====================================Inicio del programa====================================*/
function iniciarSimulador() {
  let seguir_con_el_pedido = true;
  const menuPizzas = [
    muzzarella,
    napolitana,
    margarita,
    fugazeta,
    cuatro_quesos,
  ];
  const pedidos = [];

  alert("Bienvenido al simulador de pizzeria! Vamos a tomar tu orden!");

  while (seguir_con_el_pedido) {
    mostrarMenu(menuPizzas);

    let pedido = tomarPedido(menuPizzas);
    if (
      confirm("Los datos del pedido son correctos?" + pedido.mostrarResumen())
    ) {
      pedidos.push(pedido);
    }

    seguir_con_el_pedido = confirm("Desea seguir agregando al pedido?");
  }

  mostrarPedido(pedidos);
}

/*====================================CREACION DEL MENU====================================*/
const muzzarella = new Pizza("Muzzarella", 8000, ["muzzarella", "tomate"]);
const napolitana = new Pizza("Napolitana", 8500, [
  "muzzarella",
  "tomate",
  "rodaja de tomate",
]);
const margarita = new Pizza("Margarita", 9000, [
  "muzzarella",
  "tomate",
  "albaca",
]);
const fugazeta = new Pizza("Fugazeta", 12000, [
  "muzzarella",
  "Cebolla",
  "Jamon",
]);
const cuatro_quesos = new Pizza("Cuatro Quesos", 12000, [
  "muzzarella",
  "tomate",
  "fontina",
  "roquefort",
  "cheddar",
]);
