/*==================================== FUNCIONES DOM ====================================*/

// Genera dinámicamente las tarjetas de pizzas en el DOM
function generarPizzasEnHTML() {
  const grillaPizzas = document.getElementById("grillaPizzas");
  grillaPizzas.innerHTML = ""; // Limpia el contenedor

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

// Modifica la cantidad mostrada en el selector de una pizza específica
function modificarCantidad(indice, cambio) {
  const elementoCantidad = document.getElementById(`cantidad-${indice}`);
  let cantidadActual = parseInt(elementoCantidad.textContent);
  let nuevaCantidad = cantidadActual + cambio;

  // La cantidad mínima permitida es 1
  if (nuevaCantidad < 1) nuevaCantidad = 1;

  elementoCantidad.textContent = nuevaCantidad;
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

  // Muestra notificación de éxito con Toastify
  Toastify({
    text: `${pizza.nombre} agregada al carrito`,
    duration: 2000,
    gravity: "top",
    position: "right",
    style: {
      background: "linear-gradient(to right, #27ae60, #229954)",
    },
  }).showToast();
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
  const pizzaEliminada = carrito[indice].pizza.nombre;
  carrito.splice(indice, 1);
  guardarCarrito();
  actualizarCarritoDOM();

  // Notificación de eliminación
  Toastify({
    text: `${pizzaEliminada} eliminada del carrito`,
    duration: 2000,
    gravity: "top",
    position: "right",
    style: {
      background: "linear-gradient(to right, #e74c3c, #c0392b)",
    },
  }).showToast();
}

// Vacía completamente el carrito eliminando todos los items
function vaciarCarrito() {
  // Confirma con SweetAlert2 antes de vaciar
  Swal.fire({
    title: "¿Estás seguro?",
    text: "Se eliminarán todas las pizzas del carrito",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#e74c3c",
    cancelButtonColor: "#95a5a6",
    confirmButtonText: "Sí, vaciar",
    cancelButtonText: "Cancelar",
  }).then((result) => {
    if (result.isConfirmed) {
      carrito = [];
      guardarCarrito();
      actualizarCarritoDOM();

      Toastify({
        text: "Carrito vaciado",
        duration: 2000,
        gravity: "top",
        position: "right",
        style: {
          background: "linear-gradient(to right, #95a5a6, #7f8c8d)",
        },
      }).showToast();
    }
  });
}

// Finaliza la compra mostrando un modal de confirmación con SweetAlert2
function finalizarCompra() {
  // Si el carrito está vacío, no hace nada
  if (carrito.length === 0) {
    Swal.fire({
      icon: "info",
      title: "Carrito vacío",
      text: "Agrega pizzas antes de finalizar la compra",
      confirmButtonColor: "#e74c3c",
    });
    return;
  }

  const totalFinal = carrito.reduce((suma, pedido) => suma + pedido.total, 0);

  // Modal de confirmación con SweetAlert2
  Swal.fire({
    title: "¡Pedido Confirmado!",
    html: `
            <div style="text-align: center;">
                <div style="font-size: 4em; margin-bottom: 20px;">✅</div>
                <p style="font-size: 1.2em; color: #666; margin-bottom: 15px;">
                    Tu pedido ha sido registrado con éxito
                </p>
                <div style="background: #f8f9fa; padding: 20px; border-radius: 10px; margin: 20px 0;">
                    <p style="font-size: 1.5em; color: #27ae60; font-weight: bold;">
                        Total: $${totalFinal.toFixed(2)}
                    </p>
                </div>
                <p style="color: #999;">¡Gracias por tu compra!</p>
            </div>
        `,
    confirmButtonColor: "#27ae60",
    confirmButtonText: "Cerrar",
    allowOutsideClick: false,
  }).then(() => {
    // Vacía el carrito después de confirmar
    carrito = [];
    guardarCarrito();
    actualizarCarritoDOM();
  });
}
