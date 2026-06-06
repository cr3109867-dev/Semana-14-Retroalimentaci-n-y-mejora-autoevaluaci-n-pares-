# Decisiones tecnicas del proyecto

En este archivo debes explicar por que tomaste ciertas decisiones durante el desarrollo o mejora del proyecto.

## Decision 1

**Decision tomada:**
Implementar validaciones para nombre, correo electronico y telefono en el formulario de visitantes.

**Motivo:**
Garantizar que los datos ingresados por los usuarios sean correctos antes de almacenarlos en la base de datos.

**Archivo o seccion modificada:**
src/js/validaciones.js y src/js/visitantes.js

**Evidencia:**
evidencias/pruebas/formulario-validado.png

## Decision 2

**Decision tomada:**
Utilizar JSON Server como base de datos local para almacenar visitantes, bitacora, checklist y exposicion.

**Motivo:**
Permite simular una API REST sin necesidad de configurar un servidor o una base de datos real, facilitando el desarrollo y las pruebas.

**Archivo o seccion modificada:**
db.json y src/js/api.js

**Evidencia:**
evidencias/json-server/api-funcionando.png

## Decision 3

**Decision tomada:**
Implementar un dashboard con Chart.js para visualizar el estado de las pruebas registradas.

**Motivo:**
Facilitar el seguimiento del avance del proyecto mediante informacion visual y estadisticas resumidas.

**Archivo o seccion modificada:**
src/js/dashboard.js

**Evidencia:**
evidencias/pruebas/dashboard-grafico.png

## Mejora incremental aplicada

Se agrego una nueva validacion para el campo comentario mediante la funcion `validarComentario()`.

La mejora exige que el comentario tenga minimo 10 caracteres y evita el registro de palabras ofensivas basicas. Esta modificacion permite mejorar la calidad de la informacion almacenada y evita contenido inapropiado dentro del sistema.

**Archivos modificados:**

* src/js/validaciones.js
* src/js/visitantes.js

**Resultado obtenido:**

El sistema ahora rechaza comentarios demasiado cortos o con palabras prohibidas y solo permite registrar informacion que cumpla las reglas definidas.
