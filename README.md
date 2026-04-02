# Gestor de Tareas - Meteor + React

## Descripción

Este proyecto es una aplicación web base desarrollada con **Meteor.js** y **React**, orientada a la gestión de tareas por categorías.

La aplicación fue planteada como parte de una exposición académica sobre el framework **Meteor.js**, con el objetivo de mostrar una estructura inicial funcional, organizada y visualmente presentable, dejando espacio para que el resto del equipo continúe con la implementación completa del CRUD.

---

## Objetivo del proyecto

Desarrollar una aplicación sencilla que permita gestionar tareas y categorías, utilizando Meteor.js como framework principal y React para la construcción de la interfaz.

---

## Tecnologías utilizadas

- **Meteor.js**
- **React**
- **MongoDB** (a través de las colecciones de Meteor)
- **JavaScript**
- **CSS**

---

## Funcionalidad planteada

La idea general del sistema es permitir:

- Registrar categorías
- Visualizar categorías registradas
- Registrar tareas
- Asociar tareas a una categoría
- Visualizar tareas registradas
- Gestionar el estado de las tareas

Actualmente, el proyecto queda como una **base estructural y visual**, lista para ser completada por el equipo.

---

## Modelos del sistema

### Categoría
Representa una clasificación para agrupar tareas.

**Campos principales:**
- `_id`
- `nombre`
- `color`
- `createdAt`

### Tarea
Representa una actividad o pendiente dentro del sistema.

**Campos principales:**
- `_id`
- `titulo`
- `descripcion`
- `categoriaId`
- `estado`
- `createdAt`

---

## Relación entre entidades

- Una **categoría** puede tener muchas **tareas**
- Cada **tarea** pertenece a una sola **categoría**

---

## Estructura del proyecto

```bash
gestor-tareas-meteor/
│
├── client/
│   ├── main.html
│   └── main.jsx
│
├── imports/
│   ├── api/
│   │   ├── CategoriasCollection.js
│   │   └── TareasCollection.js
│   │
│   └── ui/
│       ├── App.jsx
│       ├── CategoriaForm.jsx
│       ├── TareaForm.jsx
│       └── styles.css
│
├── server/
│   └── main.js
│
├── package.json
└── README.md
```

---

## Estado actual del proyecto

Actualmente el proyecto incluye:

- Estructura base del proyecto en Meteor + React
- Definición de colecciones
- Interfaz principal organizada
- Formularios visuales para categorías y tareas
- Listado visual de categorías y tareas
- Estilos CSS para mejorar la presentación

---

## Trabajo pendiente

Para completar el proyecto, el equipo debe implementar:

- Inserción completa de datos del lado servidor
- Actualización de registros
- Eliminación de tareas y categorías
- Cambio de estado de tareas
- Validaciones más robustas
- Mejoras en experiencia de usuario
- Posible separación adicional por componentes

---

## Cómo ejecutar el proyecto

1. Abrir una terminal en la carpeta del proyecto
2. Asegurar que Meteor esté en el PATH
3. Ejecutar:

```bash
meteor
```

4. Abrir en el navegador:

```bash
http://localhost:3000
```

---

## Propósito académico

Este proyecto fue desarrollado como apoyo para una exposición sobre **Meteor.js**, buscando evidenciar:

- La estructura de un proyecto en Meteor
- La integración con React
- El uso de colecciones tipo MongoDB
- La organización por módulos
- La facilidad para construir aplicaciones full stack con una sola tecnología principal

---

## Integrantes

- Pendiente por completar con los nombres del grupo

---

## Observación

Este repositorio representa una base funcional y visual del sistema, diseñada para continuar el desarrollo de manera colaborativa y repartir equitativamente las tareas restantes del CRUD.
