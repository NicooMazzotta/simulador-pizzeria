# Pizzería Mama Mía - Simulador Interactivo

## Descripción del Proyecto

Simulador de una pizzería que permite a los usuarios explorar un menú de pizzas, agregar productos al carrito, aplicar descuentos automáticos y finaliizar compras.

## Funcionalidades Principales

### 1. **Catálogo de Pizzas Dinámico**

- Las pizzas se cargan desde un archivo JSON externo (`pizzas.json`)
- Se visualiza de nombr, ingredientes y precio
- cards interactivas

### 2. **Sistema de Carrito**

- Agregar pizzas seleccionando la cantidad
- Modificar cantidades desde las cards del menú
- Eliminar productos individuales
- Vaciar carrito completo (con confirmación)
- Persistencia de datos con LocalStorage

### 3. **Sistema de Descuentos Automáticos**

- 5% de descuento al comprar 3-4 unidades de una misma pizza
- 10% de descuento al comprar 5 o más unidades
- Todos los descuentos se realizan en el momento, al sumar al carrito
- Visualización clara de descuentos aplicados

### 4. **Experiencia de Usuario Mejorada**

- Notificaciones con Toastify al agregar/eliminar productos
- Modales elegantes con SweetAlert2 para confirmaciones
- Animaciones y transiciones suaves
- Mensajes de error sutiles

### Características de JavaScript Implementadas

- Clases: `Pizza` y `Pedido` para modelado de datos
- Async/Await: Carga asíncrona de datos desde JSON
- Fetch API: Obtención de datos del archivo JSON
- Try/Catch: Manejo de errores
- LocalStorage: Persistencia del carrito entre sesiones
- DOM: Generación dinámica de elementos
- Event Listeners: Interactividad completa

### Librerías Externas

- **[SweetAlert2](https://sweetalert2.github.io/)**: Modales y alertas elegantes
- **[Toastify JS](https://apvarun.github.io/toastify-js/)**: Notificaciones tipo toast

## Cómo Ejecutar el Proyecto

1. Explorar el Menú: revisar las diferentes pizzas disponibles
2. Seleccionar Cantidad: Usa los botones `+` y `-` para ajustar la cantidad
3. Agregar al Carrito: Haz clic en "Agregar al Carrito"
4. Revisar Pedido: El carrito lateral muestra tu pedido actual con descuentos aplicados instantaneamente
5. Finalizar Compra: Haz clic en "Finalizar Compra" para confirmar el pedido
6. Vaciar Carrito: Si deseas empezar de nuevo, usa el botón "Vaciar Carrito"

## 👨‍💻 Autor

Nicolás Mazzotta  
Curso: JavaScript Flex - CoderHouse  
Proyecto Final - 2025

---
