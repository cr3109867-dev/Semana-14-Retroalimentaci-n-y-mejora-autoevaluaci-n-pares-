# Guion de exposicion tecnica

Usa este guion para preparar tu presentacion. No debes memorizar todo, pero si debes tener claro que vas a explicar.

## 1. Saludo e introduccion

Buenos días/tardes.  
El proyecto que voy a presentar se llama **Feria Rural Digital - Versión documentada**.  

El objetivo principal es gestionar el registro de visitantes, realizar validaciones de datos, llevar una bitácora de pruebas y mostrar un dashboard de seguimiento del proyecto.

---

## 2. Problema o necesidad

Este proyecto busca resolver la necesidad de registrar información de visitantes de una feria rural de manera ordenada y validada, evitando datos incorrectos o incompletos.

Además, permite documentar pruebas técnicas y hacer seguimiento del estado del proyecto como si fuera un entorno real de desarrollo.

---

## 3. Tecnologias utilizadas

- HTML: estructura de la interfaz del proyecto.
- CSS: estilos visuales y diseño responsivo.
- JavaScript: lógica del sistema, validaciones y consumo de API.
- Vite: servidor de desarrollo rápido para ejecutar el proyecto.
- JSON Server: simulación de base de datos local con `db.json`.
- Bootstrap: diseño responsivo y componentes visuales.
- SweetAlert2: alertas visuales para acciones del sistema.
- Chart.js: generación de gráficos en el dashboard.

---

## 4. Demostracion funcional

Durante la exposición se mostrará:

1. Ejecución del proyecto con `npm run start`.
2. Registro de un visitante en el formulario.
3. Visualización de datos en JSON Server y dashboard.

---

## 5. Validaciones y pruebas

Se realizaron pruebas como:

- Envío de formulario vacío.
- Validación de correo electrónico incorrecto.
- Validación de teléfono con menos de 10 dígitos.
- Validación de comentarios con longitud mínima y palabras prohibidas.
- Verificación de almacenamiento en JSON Server.

---

## 6. Errores y correcciones

Se identificaron y corrigieron los siguientes problemas:

1. Error de validación en formularios incompletos, solucionado agregando funciones en `validaciones.js`.
2. Problemas con comentarios inválidos, corregido con la función `validarComentario()`.

También se corrigieron errores de carga de módulos y referencias en JavaScript durante la integración.

---

## 7. Documentacion y evidencias

La documentación del proyecto se encuentra organizada en:

- `README_ENTREGA.md`: descripción general del proyecto.
- `docs/bitacora-validacion.md`: registro de pruebas y correcciones.
- `docs/checklist-requisitos.md`: verificación de requisitos cumplidos.
- Carpeta `evidencias/`: capturas de ejecución, pruebas y resultados.

---

## 8. Aprendizaje final

Este proyecto permitió comprender cómo estructurar una aplicación web completa con frontend, validaciones, consumo de API simulada y documentación técnica.

Como mejora futura se podría agregar edición y eliminación de registros, así como autenticación de usuarios para controlar el acceso al sistema.