# Informe final de entrega

## Datos generales

- Nombre del proyecto: Feria Rural Digital - Versión documentada
- Integrantes: (Escribe tu nombre aquí)
- Fecha: 2026-06-06

---

## Resumen del proyecto

Este proyecto es una aplicación web desarrollada para gestionar el registro de visitantes de una feria rural, permitiendo almacenar información validada en una base de datos simulada con JSON Server.

Además, incluye módulos de bitácora de pruebas, checklist de requisitos y un dashboard de seguimiento para visualizar el estado del proyecto.

---

## Funcionalidad incremental agregada

La principal mejora incremental implementada fue la creación de una validación personalizada para el campo de comentarios de los visitantes.

Esta validación evita textos demasiado cortos y bloquea palabras ofensivas, mejorando la calidad de los datos almacenados en el sistema.

---

## Pruebas realizadas

Se realizaron pruebas como:

- Registro de visitantes con datos válidos.
- Validación de formulario vacío.
- Validación de correo electrónico incorrecto.
- Validación de teléfono con menos de 10 dígitos.
- Verificación de almacenamiento en JSON Server.
- Pruebas de bitácora y checklist.
- Revisión del dashboard de estadísticas.

---

## Correcciones aplicadas

Se corrigieron errores relacionados con:

- Validaciones incompletas en el formulario de visitantes.
- Problemas en la validación de comentarios.
- Ajustes en el consumo de API con JSON Server.
- Corrección de errores de carga de módulos JavaScript.

---

## Evidencias adjuntas

- evidencias/consola/ → ejecución del proyecto sin errores críticos.
- evidencias/pruebas/ → formularios y registros funcionando.
- evidencias/json-server/ → API funcionando en localhost:3001.
- evidencias/responsive/ → diseño adaptable en dispositivos móviles.
- evidencias/antes-despues/ → mejoras aplicadas en el sistema.

---

## Conclusiones

Este proyecto permitió comprender el desarrollo de una aplicación web completa con validaciones, consumo de API simulada y documentación técnica estructurada.

Se fortalecieron habilidades en JavaScript modular, manejo de datos con JSON Server y organización de proyectos con buenas prácticas de documentación.

Como mejora futura se podría implementar autenticación de usuarios, edición y eliminación de registros, y una interfaz más avanzada para el dashboard.