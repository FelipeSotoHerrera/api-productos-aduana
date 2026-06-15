# API RESTful - Sistema de Gestión de Productos Aduaneros

## Asignatura: Programación Back End
## Evaluación: Encargo Semana 4 - Mi primera API con Express.js
## Instituto Profesional IPG

Este proyecto consiste en el diseño, desarrollo e implementación de una **API RESTful básica** utilizando el entorno de ejecución **Node.js** y el framework **Express.js**. La solución técnica permite la gestión completa de un catálogo de productos y mercancías aduaneras mediante operaciones CRUD (Create, Read, Update, Delete). Los datos se manipulan directamente en memoria a través de un módulo externo (data.js), garantizando la separación de responsabilidades y una arquitectura limpia y desacoplada exigida en la rúbrica de evaluación de la semana 4.

---

## 1. Componentes y Características Principales

* **Estructura Arquitectónica Desacoplada:** División clara del sistema en tres capas lógicas modulares (index.js para inicialización, routes.js para control de flujo/enrutamiento y data.js como repositorio de persistencia simulada).
* **Operaciones CRUD Completas:** Soporte nativo para peticiones HTTP bajo los métodos estándar:
  * GET (Lectura completa del catálogo).
  * POST (Creación e inserción con ID dinámico incremental).
  * PUT (Modificación/Actualización parcial o total por parámetro ID).
  * DELETE (Remoción física de elementos por parámetro ID).
* **Capa de Validación Rigurosa:** Control de errores integrado para verificar la presencia de campos obligatorios (nombre, precio, categoria) y restricción de tipos de datos para evitar corrupciones en memoria (el precio es validado estrictamente como un tipo numérico).
* **Manejo de Códigos de Estado HTTP:** Respuestas estructuradas que respetan la semántica internacional de servicios REST (200 OK, 201 Created, 400 Bad Request, 404 Not Found).

---

## 2. Estructura de Directorios del Proyecto

La organización del código fuente en el espacio de trabajo local se detalla a continuación:

<pre>
api-productos-aduana/
│
├── node_modules/           # Dependencias descargadas de terceros (Express)
├── imagenes/               # Capturas de pantalla de las evidencias de Postman (Punto 5)
├── data.js                 # Datos semilla y almacenamiento en memoria (Array de Objetos)
├── index.js                # Punto de entrada de la aplicación y escucha del servidor web
├── routes.js               # Definición detallada de rutas y lógica de endpoints CRUD
├── package.json            # Metadatos del proyecto y registro de dependencias de Node
└── README.md               # Documentación técnica obligatoria del sistema (Este archivo)
</pre>

---

## 3. Requisitos de Configuración e Instalación

### Prerrequisitos Técnicos
* Node.js: Versión v14.0.0 o superior (Entorno desarrollado y probado bajo la versión estable Node.js v24.15.0).
* npm: Gestor de paquetes oficial (incluido automáticamente con la instalación de Node.js).

### Instrucciones para el Despliegue Local

1. **Posicionamiento en el directorio de trabajo:**
   Abra la terminal integrada de Visual Studio Code y navegue hasta la raíz del proyecto utilizando comillas para prevenir errores de la consola debido a los espacios en la ruta:
   cd "C:\Users\maste\source\repos FSH\api-productos-aduana"

2. **Instalación de dependencias del ecosistema:**
   Descargue e instale el framework Express de manera local ejecutando el gestor de paquetes:
   npm install express

3. **Inicialización del servidor de desarrollo:**
   Ejecute el archivo de arranque principal para poner en marcha la API REST:
   node index.js

   Al completarse con éxito, se desplegará el siguiente mensaje estructurado en su consola:
   Servidor de la API de Aduanas corriendo exitosamente en http://localhost:3000

4. **Interrupción segura del proceso:**
   Para detener por completo la escucha del puerto web, haga clic sobre la terminal y presione el comando combinado Ctrl + C.

---

## 4. Documentación Detallada de Endpoints (Contrato de la API)

El intercambio de información entre el cliente (Postman) y el servidor Express se gestiona exclusivamente en formato JSON. El prefijo global unificado para todas las rutas es /api.

### A. Obtener Catálogo Completo
* Método HTTP: GET
* Ruta: /api/productos
* Descripción: Obtiene un arreglo nativo con todas las mercancías guardadas en el estado de memoria del servidor.
* Código de Estado Exitoso: 200 OK

### B. Registrar una Nueva Mercancía
* Método HTTP: POST
* Ruta: /api/productos
* Descripción: Crea e inserta un nuevo producto en la simulación de persistencia. El identificador (id) se calcula automáticamente sumando 1 al ID del último elemento existente del array.
* Cuerpo de la Petición Requerido (Request Body en JSON):
  Campos obligatorios: nombre (string), precio (number), categoria (string).
* Respuesta Exitosa (Código 201 Created): Indica que el registro fue incorporado con éxito devolviendo el objeto con su ID asignado.
* Respuestas de Error Administradas (Código 400 Bad Request):
  * Por ausencia de campos: Cuando faltan parámetros obligatorios.
  * Por tipo de dato incorrecto: Cuando el campo precio no es enviado como un valor puramente numérico.

### C. Actualizar Atributos por ID
* Método HTTP: PUT
* Ruta: /api/productos/:id
* Descripción: Modifica selectivamente los valores de un producto existente localizándolo mediante el parámetro numérico de la ruta. Soporta actualización parcial.
* Respuesta Exitosa (Código 200 OK): Devuelve el objeto modificado reflejando los nuevos cambios.
* Respuesta de Error por ID Inexistente (Código 404 Not Found): Emitido si el ID solicitado no coincide con ningún producto.

### D. Eliminar Registro por ID
* Método HTTP: DELETE
* Ruta: /api/productos/:id
* Descripción: Remueve permanentemente un objeto del array utilizando su identificador indexado en la ruta.
* Respuesta Exitosa (Código 200 OK): Confirma la eliminación y retorna los datos de la mercancía removida.
* Respuesta de Error (Código 404 Not Found): Emitido si el ID solicitado no existe en el catálogo.

---

## 5. Evidencias de Pruebas Unitarias Funcionales (Postman)

Instrucciones de entrega: Guarde sus capturas de pantalla de Postman en la carpeta raíz del proyecto utilizando los nombres de archivo indicados abajo (en formato .png) para que se rendericen automáticamente en este documento.

### Evidencia 01 - Consulta General de Productos (GET ALL)
Muestra la petición exitosa devolviendo la lista inicial de mercancías aduaneras con código 200 OK.
![Consulta General](./imagenes/get_all.png)

### Evidencia 02 - Inserción Exitosa de Mercancía (POST)
Muestra el envío de un producto válido en formato JSON y la recepción del código de éxito 201 Created.
![Inserción Exitosa](./imagenes/post_valido.png)

### Evidencia 03 - Validación de Errores e Integridad (POST Error 400)
Demuestra el control de excepciones del servidor al rechazar una petición con campos faltantes o precios en texto.
![Validación de Error 400](./imagenes/post_error.png)

### Evidencia 04 - Modificación de Datos del Catálogo (PUT)
Muestra la actualización exitosa de los parámetros de un producto específico mediante la ruta e ID correspondiente.
![Modificación PUT](./imagenes/put_actualizar.png)

### Evidencia 05 - Eliminación de Mercancía del Sistema (DELETE)
Prueba final que confirma la baja física de un registro del arreglo en memoria y el retorno estructural del JSON.
![Eliminación DELETE](./imagenes/delete_producto.png)

### Evidencia 06 - Nueva Consulta General de Productos Despues de todo el Ciclo (GET ALL)
Muestra la petición exitosa devolviendo la lista inicial de mercancías aduaneras con código 200 OK.
![Consulta General](./imagenes/get_all_2.png)
