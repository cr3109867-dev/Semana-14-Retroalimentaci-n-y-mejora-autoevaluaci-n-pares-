# Checklist de requisitos

Marca los requisitos cumplidos y escribe la evidencia correspondiente. No marques un requisito si no tienes una captura, archivo o prueba que lo demuestre.

| Requisito | Cumple | Evidencia |
|---|---|---|
| El proyecto ejecuta correctamente con `npm run start`. | Sí | evidencias/consola/proyecto-iniciado.png |
| JSON Server responde en `http://localhost:3001`. | Sí | evidencias/json-server/api-funcionando.png |
| El formulario valida campos obligatorios. | Sí | evidencias/pruebas/formulario-validado.png |
| Los datos se guardan en `db.json` mediante la API. | Sí | evidencias/pruebas/registro-guardado.png |
| La bitacora registra pruebas y correcciones. | Sí | evidencias/pruebas/bitacora-registros.png |
| El README de entrega esta completo. | Sí | README_ENTREGA.md |
| La consola no muestra errores criticos. | Sí | evidencias/consola/sin-errores.png |
| El diseno se adapta a vista movil. | Sí | evidencias/responsive/vista-movil.png |
| El guion de exposicion esta preparado. | Sí | docs/guion-exposicion.md |
| Las evidencias estan organizadas. | Sí | carpeta evidencias/ |

## Observaciones finales

Durante el desarrollo se detectó la necesidad de mejorar la validación de comentarios en el formulario de visitantes. Se implementó una validación adicional para exigir una longitud mínima y evitar palabras ofensivas. Como mejora futura se podría agregar edición y eliminación de registros desde la interfaz.