<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# 🚗 Car Dealership API

Una API REST completa para la gestión de un concesionario de automóviles, desarrollada con **NestJS** y **TypeScript**. Este proyecto permite gestionar vehículos, marcas y proporciona datos de semilla para poblar la base de datos.

## 📋 Características

- ✅ **Gestión completa de vehículos (CRUD)**
- ✅ **Gestión de marcas de automóviles**
- ✅ **Validación de datos con DTOs**
- ✅ **Manejo de errores personalizado**
- ✅ **Identificadores únicos UUID**
- ✅ **Datos de semilla (Seed Data)**
- ✅ **Documentación de API**
- ✅ **Arquitectura modular y escalable**

## 🛠️ Tecnologías Utilizadas

### Framework Principal
- **[NestJS](https://nestjs.com/)** - Framework progresivo de Node.js para aplicaciones escalables
- **[TypeScript](https://www.typescriptlang.org/)** - Superset tipado de JavaScript

### Dependencias Principales
- **[class-validator](https://github.com/typestack/class-validator)** - Validación de DTOs basada en decoradores
- **[class-transformer](https://github.com/typestack/class-transformer)** - Transformación de objetos
- **[uuid](https://github.com/uuidjs/uuid)** - Generación de identificadores únicos
- **[rxjs](https://rxjs.dev/)** - Programación reactiva

### Herramientas de Desarrollo
- **[Jest](https://jestjs.io/)** - Framework de testing
- **[ESLint](https://eslint.org/)** - Linter para mantener calidad de código
- **[Prettier](https://prettier.io/)** - Formateador de código

## 🚀 Instalación y Configuración

### Prerrequisitos

Asegúrate de tener instalado:
- **Node.js** (versión 18 o superior)
- **npm** (viene incluido con Node.js)
- **Git**

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd car-dealership
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno** (opcional)
   ```bash
   # Crear archivo .env en la raíz del proyecto
   PORT=3000
   ```

4. **Ejecutar la aplicación**
   ```bash
   # Modo desarrollo (con hot reload)
   npm run start:dev
   
   # Modo producción
   npm run start:prod
   ```

5. **Verificar instalación**
   - Abre tu navegador en `http://localhost:3000`
   - Deberías ver un mensaje de bienvenida

## 📚 Estructura del Proyecto

```
car-dealership/
├── src/
│   ├── cars/                    # Módulo de vehículos
│   │   ├── dto/                 # Data Transfer Objects
│   │   ├── interfaces/          # Interfaces TypeScript
│   │   ├── cars.controller.ts   # Controlador REST
│   │   ├── cars.service.ts      # Lógica de negocio
│   │   └── cars.module.ts       # Módulo de vehículos
│   ├── brands/                  # Módulo de marcas
│   │   ├── dto/                 # DTOs para marcas
│   │   ├── entities/            # Entidades de marcas
│   │   ├── brands.controller.ts # Controlador de marcas
│   │   ├── brands.service.ts    # Servicio de marcas
│   │   └── brands.module.ts     # Módulo de marcas
│   ├── seed/                    # Datos de semilla
│   │   ├── seed.controller.ts   # Controlador de seed
│   │   ├── seed.service.ts      # Servicio de seed
│   │   └── seed.module.ts       # Módulo de seed
│   ├── app.controller.ts        # Controlador principal
│   ├── app.service.ts          # Servicio principal
│   ├── app.module.ts           # Módulo raíz
│   └── main.ts                 # Punto de entrada
├── test/                       # Pruebas E2E
├── package.json               # Dependencias y scripts
└── README.md                 # Este archivo
```

## 🔧 API Endpoints

### 🚗 Vehículos (`/cars`)

| Método | Endpoint | Descripción | Validaciones |
|--------|----------|-------------|--------------|
| `GET` | `/cars` | Obtener todos los vehículos | - |
| `GET` | `/cars/:id` | Obtener vehículo por ID | UUID válido |
| `POST` | `/cars` | Crear nuevo vehículo | Brand y model requeridos |
| `PATCH` | `/cars/:id` | Actualizar vehículo | UUID válido, datos opcionales |
| `DELETE` | `/cars/:id` | Eliminar vehículo | UUID válido |

**Ejemplo de vehículo:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "brand": "Toyota",
  "model": "Corolla"
}
```

### 🏷️ Marcas (`/brands`)

| Método | Endpoint | Descripción | Validaciones |
|--------|----------|-------------|--------------|
| `GET` | `/brands` | Obtener todas las marcas | - |
| `GET` | `/brands/:id` | Obtener marca por ID | UUID válido |
| `POST` | `/brands` | Crear nueva marca | Name requerido |
| `PATCH` | `/brands/:id` | Actualizar marca | UUID válido |
| `DELETE` | `/brands/:id` | Eliminar marca | UUID válido |

**Ejemplo de marca:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "Toyota",
  "createdAt": 1640995200000,
  "updatedAt": 1640995200000
}
```

### 🌱 Datos de Semilla (`/seed`)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/seed` | Poblar la base de datos con datos de ejemplo |

## 🧪 Testing

```bash
# Ejecutar pruebas unitarias
npm run test

# Ejecutar pruebas en modo watch
npm run test:watch

# Ejecutar pruebas E2E
npm run test:e2e

# Generar reporte de cobertura
npm run test:cov
```

## 🔍 Validaciones

### DTOs (Data Transfer Objects)

La aplicación utiliza **class-validator** para validar los datos de entrada:

- **CreateCarDto**: Valida la creación de vehículos
- **UpdateCarDto**: Valida la actualización de vehículos
- **CreateBrandDto**: Valida la creación de marcas
- **UpdateBrandDto**: Valida la actualización de marcas

### Validaciones UUID

Todos los endpoints que requieren un ID utilizan `ParseUUIDPipe` para asegurar que el formato del UUID sea válido.

## 🚨 Manejo de Errores

La aplicación maneja los siguientes tipos de errores:

- **404 Not Found**: Cuando un recurso no existe
- **400 Bad Request**: Cuando los datos de entrada son inválidos
- **422 Unprocessable Entity**: Cuando el UUID no tiene el formato correcto

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run start          # Iniciar en modo normal
npm run start:dev      # Iniciar en modo desarrollo (hot reload)
npm run start:debug    # Iniciar en modo debug
npm run start:prod     # Iniciar en modo producción

# Building
npm run build          # Compilar la aplicación

# Testing
npm run test           # Ejecutar pruebas unitarias
npm run test:watch     # Pruebas en modo watch
npm run test:cov       # Pruebas con cobertura
npm run test:debug     # Pruebas en modo debug
npm run test:e2e       # Pruebas end-to-end

# Linting y formato
npm run lint           # Ejecutar ESLint
npm run format         # Formatear código con Prettier
```

## 🌟 Características Avanzadas

### Arquitectura Modular
- Cada funcionalidad está encapsulada en su propio módulo
- Separación clara de responsabilidades
- Fácil mantenimiento y escalabilidad

### Inyección de Dependencias
- Utiliza el sistema de DI de NestJS
- Servicios reutilizables y testeable
- Bajo acoplamiento entre componentes

### Pipes de Validación
- Validación automática de datos de entrada
- Transformación de tipos
- Manejo de errores consistente

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Notas de Desarrollo

### Buenas Prácticas Implementadas

- **DTOs** para validación de entrada
- **Interfaces** para tipado fuerte
- **Servicios** para lógica de negocio
- **Controladores** solo para manejo de HTTP
- **Módulos** para organización del código
- **Pipes** para validación y transformación
- **Exception Filters** para manejo de errores

### Próximas Mejoras

- [ ] Integración con base de datos (TypeORM/Prisma)
- [ ] Autenticación y autorización (JWT)
- [ ] Documentación con Swagger/OpenAPI
- [ ] Rate limiting
- [ ] Logs estructurados
- [ ] Docker containerization
- [ ] CI/CD pipeline

