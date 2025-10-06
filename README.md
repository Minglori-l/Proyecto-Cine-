# Sistema de Gestión de Cines - Proyecto Cine Glorimar

## Descripción del Proyecto

Este proyecto es una API REST desarrollada en Node.js y Express para la gestión de un sistema de cines. Permite manejar las entidades principales de un cine: películas, funciones, salas y métodos de pago.

El proyecto sigue el principio de **Separación de Intereses** (Separation of Concerns), dividiendo claramente la lógica de controladores y enrutadores.

## Tecnologías Utilizadas

- **Node.js**: Entorno de ejecución de JavaScript
- **Express.js**: Framework web para Node.js
- **MariaDB/MySQL**: Base de datos relacional
- **XAMPP**: Para el servidor de base de datos

## Estructura del Proyecto

```
proyecto-cine-glorimar/
├── controllers/          # Controladores con lógica de negocio
│   ├── PeliculasController.js
│   ├── FuncionesController.js
│   ├── SalasController.js
│   └── MetodosPagoController.js
├── routes/              # Enrutadores Express
│   ├── PeliculasRouter.js
│   ├── FuncionesRouter.js
│   ├── SalasRouter.js
│   └── MetodosPagoRouter.js
├── app.js               # Archivo principal del servidor
├── package.json         # Dependencias del proyecto
├── cine.sql            # Script de la base de datos
└── README.md           # Este archivo
```

## Instalación y Configuración

### Prerrequisitos

- Node.js instalado
- XAMPP con MariaDB/MySQL

### Pasos de Instalación

1. **Clona o descarga el proyecto** en `c:/xampp/htdocs/proyecto-cine-glorimar`

2. **Instala las dependencias**:
   ```bash
   npm install
   ```

3. **Configura la base de datos**:
   - Inicia XAMPP y activa MySQL
   - Importa el archivo `cine.sql` en phpMyAdmin o mediante línea de comandos:
     ```bash
     mysql -u root < cine.sql
     ```

4. **Inicia el servidor**:
   ```bash
   npm start
   ```
   El servidor se ejecutará en `http://localhost:3001`

## API Endpoints

### Películas (`/peliculas`)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/peliculas` | Lista todas las películas |
| GET | `/peliculas/:id` | Obtiene película por ID |
| POST | `/peliculas` | Agrega nueva película |
| PUT | `/peliculas/:id` | Modifica película existente |
| DELETE | `/peliculas/:id` | Elimina película |

**Propiedades**: `titulo`, `duracion`, `anio`

### Funciones (`/funciones`)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/funciones` | Lista todas las funciones |
| GET | `/funciones/:id` | Obtiene función por ID |
| POST | `/funciones` | Agrega nueva función |
| PUT | `/funciones/:id` | Modifica función existente |
| DELETE | `/funciones/:id` | Elimina función |

**Propiedades**: `id_pelicula`, `id_sala`, `fecha_hora`

### Salas (`/salas`)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/salas` | Lista todas las salas |
| GET | `/salas/:id` | Obtiene sala por ID |
| POST | `/salas` | Agrega nueva sala |
| PUT | `/salas/:id` | Modifica sala existente |
| DELETE | `/salas/:id` | Elimina sala |

**Propiedades**: `nombre`, `capacidad`

### Métodos de Pago (`/metodospago`)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/metodospago` | Lista todos los métodos de pago |
| GET | `/metodospago/:id` | Obtiene método de pago por ID |
| POST | `/metodospago` | Agrega nuevo método de pago |
| PUT | `/metodospago/:id` | Modifica método de pago existente |
| DELETE | `/metodospago/:id` | Elimina método de pago |

**Propiedades**: `nombre`

## Pruebas de la API

Puedes probar los endpoints usando curl, Postman o un navegador:

```bash
# Listar películas
curl http://localhost:3001/peliculas

# Obtener película por ID
curl http://localhost:3001/peliculas/1

# Agregar nueva película
curl -X POST http://localhost:3001/peliculas
```

## Estado Actual del Proyecto

- ✅ **Estructura completa**: Carpetas controllers/ y routes/ creadas
- ✅ **Separación de intereses**: Controladores y enrutadores separados
- ✅ **Clases JavaScript**: Todos los controladores implementados como clases
- ✅ **Métodos placeholder**: Métodos básicos listos para implementación
- ✅ **Base de datos**: Esquema creado e importado
- 🔄 **Implementación pendiente**: Consultas reales a base de datos (responsabilidad de "Yo")

## Contribuidores

- **Glorimar**: Estructura del proyecto, separación de intereses, clases y métodos placeholder
- **Yo**: Implementación de consultas HTTP GET para devolver datos de la base de datos
- **Verónica**: Otras funcionalidades pendientes

## Notas Importantes

- Los endpoints actualmente devuelven frases placeholder para verificar funcionamiento
- La implementación real de consultas a base de datos será completada por "Yo"
- El proyecto cumple con los requisitos de la E-Actividad 1.1 de separación de intereses