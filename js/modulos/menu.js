// Array de pizzas disponibles en el menu (se cargará desde JSON)
let menuPizzas = [];

// Array del carrito: se inicializa desde localStorage o vacío si no existe
let carrito = [];

// Carga las pizzas desde el archivo JSON usando Fetch con async/await
async function cargarPizzasDesdeJSON() {
  try {
    // Muestra un mensaje de carga mientras se obtienen los datos
    mostrarMensajeCarga();

    // Realiza la petición al archivo JSON
    const respuesta = await fetch("./pizzas.json");

    // Verifica si la respuesta fue exitosa
    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    // Convierte la respuesta a formato JSON
    const datos = await respuesta.json();

    // Convierte los datos JSON en objetos Pizza
    menuPizzas = datos.map(
      (item) => new Pizza(item.nombre, item.precio, item.ingredientes)
    );

    // Oculta el mensaje de carga
    ocultarMensajeCarga();

    // Genera las pizzas en el DOM
    generarPizzasEnHTML();
  } catch (error) {
    // Manejo de errores: muestra un mensaje amigable al usuario
    ocultarMensajeCarga();
    mostrarErrorCarga(error);
  }
}

// Muestra un mensaje de carga mientras se obtienen las pizzas
function mostrarMensajeCarga() {
  const grillaPizzas = document.getElementById("grillaPizzas");
  grillaPizzas.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
            <div style="font-size: 4em; margin-bottom: 20px;">⏳</div>
            <h3 style="color: #666; font-size: 1.5em;">Cargando pizzas deliciosas...</h3>
            <p style="color: #999; margin-top: 10px;">Un momento por favor</p>
        </div>
    `;
}

// Oculta el mensaje de carga
function ocultarMensajeCarga() {
  const grillaPizzas = document.getElementById("grillaPizzas");
  grillaPizzas.innerHTML = "";
}

// Muestra un error amigable si falla la carga de pizzas
function mostrarErrorCarga(error) {
  const grillaPizzas = document.getElementById("grillaPizzas");
  grillaPizzas.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
            <div style="font-size: 4em; margin-bottom: 20px;">😞</div>
            <h3 style="color: #e74c3c; font-size: 1.5em;">Error al cargar el menú</h3>
            <p style="color: #666; margin-top: 10px;">
                No pudimos cargar las pizzas. Por favor, recarga la página.
            </p>
            <button 
                onclick="location.reload()" 
                style="
                    margin-top: 20px;
                    background: #e74c3c;
                    color: white;
                    border: none;
                    padding: 12px 30px;
                    border-radius: 25px;
                    cursor: pointer;
                    font-size: 1em;
                "
            >
                Reintentar
            </button>
        </div>
    `;
}
