# FIGURALAB – BACKEND (API REST)

Servidor backend que provee los endpoints utilizados por el frontend del proyecto **FiguraLab**.  
Incluye autenticación, manejo de roles, CRUD de usuarios y productos, y validaciones.

## Descripción del Proyecto
Este backend implementa la API REST que permite:
- Autenticar usuarios (login)
- Manejar roles (admin / usuario)
- Administrar usuarios (crear, editar, eliminar)
- Administrar productos
- Entregar datos al frontend de React
- Validaciones y seguridad mediante tokens
Es consumido por el frontend de FiguraLab a través de peticiones HTTP.

## Tecnologías Utilizadas
- Node.js  
- Express  
- JWT (Json Web Token)
- Swagger 

## Instalación y Ejecución
1. Clonar el repositorio
```bash
git clone https://github.com/TU-USUARIO/figuralab-backend

2. Instalar dependencias
- bash
- Copiar código
- npm install

3. Crear archivo .env
- Ejemplo de configuración:
    - PORT=3000
    - JWT_SECRET=superclave
    - DB_URL=mongodb://localhost:27017/figuralab

4. Ejecutar el servidor
- npm start

Servidor disponible en:
- http://localhost:3000/api

## Endpoints Principales
## Autenticación
- POST /auth/login
- Devuelve token y datos del usuario.

## Usuarios (solo ADMIN)
- GET /users
- POST /users
- PUT /users/:id
- DELETE /users/:id

## Productos
- GET /products
- GET /products/:id
- POST /products
- PUT /products/:id
- DELETE /products/:id

## Integración con Frontend
El frontend consume esta API usando:
- Authorization: Bearer <token>

La URL base utilizada por React:
- http://localhost:3000/api

## Estructura del Backend
/src
  /controllers
  /routes
  /models
  /middleware
  /config
server.js

## Scripts
- npm start
- npm run dev

## Seguridad Implementada
- JWT para autenticación
- Encriptación de contraseñas con bcrypt
- Rutas protegidas según rol
- Validación de datos de entrada
- Restricciones: no se puede eliminar al admin principal

Proyecto desarrollado por:
- Karina Martínez
- Jacqueline Zamora