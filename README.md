 Proyecto API RESTful de Gestión de Stock

Este proyecto implementa una API RESTful para la gestión de productos de stock, desarrollada con Node.js y Express. Utiliza un archivo JSON local como mecanismo de persistencia y cuenta con autenticación basada en `x-api-key` para operaciones sensibles.


Características Principales

*   **CRUD completo de Productos:** Crea, lee, actualiza y elimina productos.
*   **Persistencia Local:** Los datos de los productos se almacenan en un archivo `database.json`.
*   **Seguridad:** Endpoints protegidos mediante un middleware que valida una `x-api-key` en las cabeceras.
*   **Generación de CSV:** Un endpoint dedicado para consumir una API externa (`jsonplaceholder.typicode.com/albums`), procesar los primeros 15 registros y guardarlos como un archivo CSV local, devolviendo su contenido.
*   **Validaciones de Negocio:** Asegura la integridad de los datos como `stockAmount` (entero >= 0).
*   **Respuestas de Error Estandarizadas:** Formato JSON consistente para los errores (`statusCode`, `error`).

---

Tecnologías Utilizadas

*   **Node.js**
*   **Express.js** (Framework web)
*   **`uuid`** (Generación de IDs únicos)
*   **`body-parser`** (Parseo de cuerpos de solicitud)
*   **`axios`** (Cliente HTTP para API externa)
*   **`json2csv`** (Conversión de JSON a CSV)
*   **`dotenv`** (Carga de variables de entorno)
*   **`cors`** (Manejo de CORS)
*   **`nodemon`** (Para desarrollo, reinicio automático del servidor)

clave x-api: secreto123

## 🧪 Pruebas de Endpoints

Se incluye el archivo `tests/test.endpoints.http` para probar todos los endpoints de la API usando la extensión [REST Client para VS Code](https://marketplace.visualstudio.com/items?itemName=humao.rest-client).

### Instrucciones para ejecutar las pruebas:

1.  Asegúrate de que el servidor esté corriendo (`npm run dev`).
2.  Abre el archivo `tests/test.endpoints.http` en VS Code.
3.  **Importante:** Después de ejecutar el "Crear producto" (endpoint #2), copia el `id` del producto creado de la respuesta y pégalo en la variable `@productoId` al inicio del archivo `test.endpoints.http`.
4.  Haz clic en el botón "Send Request" que aparece encima de cada solicitud para ejecutarla.
5.  Observa las respuestas para verificar el comportamiento correcto, los códigos de estado y los mensajes de error estandarizados.
