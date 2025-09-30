// Modifica la cantidad mostrada en el selector de una pizza específica
function modificarCantidad(indice, cambio) {
  const elementoCantidad = document.getElementById(`cantidad-${indice}`);
  let cantidadActual = parseInt(elementoCantidad.textContent);
  let nuevaCantidad = cantidadActual + cambio;

  // La cantidad mínima permitida es 1
  if (nuevaCantidad < 1) nuevaCantidad = 1;

  elementoCantidad.textContent = nuevaCantidad;
}

// Actualiza la visualización completa del carrito en el DOM
function actualizarCarritoDOM() {
  const contenidoCarrito = document.getElementById("contenidoCarrito");
  const accionesCarrito = document.getElementById("accionesCarrito");

  if (carrito.length === 0) {
    // Si el carrito está vacío, muestra el mensaje correspondiente
    contenidoCarrito.innerHTML = `
            <div class="carrito-vacio">
                <div class="icono-carrito-vacio">🍕</div>
                <p>Tu carrito está vacío</p>
                <p style="font-size: 0.9em; margin-top: 10px;">¡Agrega algunas pizzas deliciosas!</p>
            </div>
        `;
    accionesCarrito.style.display = "none";
  } else {
    // Si hay items, genera el HTML del carrito con todos los pedidos
    let htmlItems = '<div class="items-carrito">';
    let subtotalGeneral = 0;
    let descuentoTotal = 0;

    // Recorre cada pedido del carrito y genera su HTML
    carrito.forEach((pedido, indice) => {
      subtotalGeneral += pedido.subtotal;
      descuentoTotal += pedido.subtotal - pedido.total;

      htmlItems += `
                <div class="item-carrito">
                    <div class="info-item-carrito">
                        <h4>${pedido.pizza.nombre}</h4>
                        <p>Cantidad: ${pedido.cantidad} x $${
        pedido.pizza.precio
      }</p>
                        ${
                          pedido.descuento > 0
                            ? `<p class="descuento">🎉 ${pedido.descuento}% de descuento aplicado</p>`
                            : ""
                        }
                        <button class="boton-eliminar" data-indice="${indice}">Eliminar</button>
                    </div>
                    <div class="precio-item-carrito">
                        <p class="precio">$${pedido.total.toFixed(2)}</p>
                    </div>
                </div>
            `;
    });

    htmlItems += "</div>";

    // Calcula el total final sumando todos los pedidos
    const totalFinal = carrito.reduce((suma, pedido) => suma + pedido.total, 0);

    // Genera el resumen del carrito con subtotal, descuentos y total
    htmlItems += `
            <div class="resumen-carrito">
                <div class="linea-resumen-carrito">
                    <span>Subtotal:</span>
                    <span>$${subtotalGeneral.toFixed(2)}</span>
                </div>
                ${
                  descuentoTotal > 0
                    ? `
                <div class="linea-resumen-carrito" style="color: #27ae60;">
                    <span>Descuentos:</span>
                    <span>-$${descuentoTotal.toFixed(2)}</span>
                </div>
                `
                    : ""
                }
                <div class="total-resumen-carrito">
                    <span>TOTAL:</span>
                    <span>$${totalFinal.toFixed(2)}</span>
                </div>
            </div>
        `;

    contenidoCarrito.innerHTML = htmlItems;
    accionesCarrito.style.display = "flex";

    // Asigna eventos a los botones de eliminar de cada item
    const botonesEliminar = document.querySelectorAll(".boton-eliminar");
    botonesEliminar.forEach((boton) => {
      boton.addEventListener("click", () => {
        const indice = boton.dataset.indice;
        eliminarDelCarrito(indice);
      });
    });
  }
}

// Elimina un item específico del carrito según su índice
function eliminarDelCarrito(indice) {
  carrito.splice(indice, 1);
  guardarCarrito();
  actualizarCarritoDOM();
}

// Agrega una pizza al carrito o actualiza su cantidad si ya existe
function agregarAlCarrito(indice) {
  const pizza = menuPizzas[indice];
  const elementoCantidad = document.getElementById(`cantidad-${indice}`);
  const cantidad = parseInt(elementoCantidad.textContent);

  // Verifica si la pizza ya está en el carrito
  const pedidoExistente = carrito.find(
    (pedido) => pedido.pizza.nombre === pizza.nombre
  );

  if (pedidoExistente) {
    // Si existe, suma la cantidad seleccionada a la existente
    pedidoExistente.actualizarCantidad(pedidoExistente.cantidad + cantidad);
  } else {
    // Si no existe, crea un nuevo pedido y lo agrega al carrito
    const nuevoPedido = new Pedido(pizza, cantidad);
    carrito.push(nuevoPedido);
  }

  // Resetea el selector a 1 después de agregar
  elementoCantidad.textContent = "1";

  // Guarda el carrito actualizado en localStorage
  guardarCarrito();
  // Actualiza la visualización del carrito en pantalla
  actualizarCarritoDOM();
}

// Asigna eventos de click a todos los botones de las tarjetas
function asignarEventosBotones() {
  // Botones para incrementar cantidad
  const botonesMas = document.querySelectorAll(".boton-mas");
  botonesMas.forEach((boton) => {
    boton.addEventListener("click", () => {
      const indice = boton.dataset.indice;
      modificarCantidad(indice, 1);
    });
  });

  // Botones para decrementar cantidad
  const botonesMenos = document.querySelectorAll(".boton-menos");
  botonesMenos.forEach((boton) => {
    boton.addEventListener("click", () => {
      const indice = boton.dataset.indice;
      modificarCantidad(indice, -1);
    });
  });

  // Botones para agregar pizza al carrito
  const botonesAgregar = document.querySelectorAll(".boton-agregar");
  botonesAgregar.forEach((boton) => {
    boton.addEventListener("click", () => {
      const indice = boton.dataset.indice;
      agregarAlCarrito(indice);
    });
  });
}

// Genera dinámicamente las tarjetas de pizzas en el DOM
function generarPizzasEnHTML() {
  const grillaPizzas = document.getElementById("grillaPizzas");

  // Recorre cada pizza del menú y crea su tarjeta
  menuPizzas.forEach((pizza, indice) => {
    const tarjetaPizza = document.createElement("div");
    tarjetaPizza.className = "tarjeta-pizza";

    tarjetaPizza.innerHTML = `
            <div class="icono-pizza">🍕</div>
            <h3>${pizza.nombre}</h3>
            <p class="ingredientes-pizza">${pizza.ingredientes.join(", ")}</p>
            <p class="precio-pizza">$${pizza.precio}</p>
            
            <div class="selector-cantidad">
                <button class="boton-menos" data-indice="${indice}">-</button>
                <span id="cantidad-${indice}">1</span>
                <button class="boton-mas" data-indice="${indice}">+</button>
            </div>
            
            <button class="boton-agregar" data-indice="${indice}">Agregar al Carrito</button>
        `;

    grillaPizzas.appendChild(tarjetaPizza);
  });

  // Asigna los eventos a todos los botones generados
  asignarEventosBotones();
}

// Vacía completamente el carrito eliminando todos los items
function vaciarCarrito() {
  carrito = [];
  guardarCarrito();
  actualizarCarritoDOM();
}

// Finaliza la compra mostrando el modal de confirmación
function finalizarCompra() {
  // Si el carrito está vacío, no hace nada
  if (carrito.length === 0) return;

  const totalFinal = carrito.reduce((suma, pedido) => suma + pedido.total, 0);
  const modal = document.getElementById("modalConfirmacion");
  const mensajeModal = document.getElementById("mensajeModal");

  // Actualiza el mensaje del modal con el total
  mensajeModal.textContent = `Total: $${totalFinal.toFixed(
    2
  )} - ¡Gracias por tu compra!`;
  modal.classList.add("activo");

  // Vacía el carrito después de confirmar la compra
  vaciarCarrito();
}

// Cierra el modal de confirmación
function cerrarModal() {
  const modal = document.getElementById("modalConfirmacion");
  modal.classList.remove("activo");
}
