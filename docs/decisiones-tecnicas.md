Decisiones técnicas – Mejora incremental
1. Validación de comentarios
Problema detectado: El sistema permitía comentarios demasiado cortos o inapropiados.

Corrección aplicada: Se implementó la función validarComentario() en validaciones.js para controlar longitud mínima y palabras prohibidas.

Evidencia:

Antes: comentarios inválidos aceptados.

Después: comentarios rechazados correctamente.



Impacto: Mejora la calidad de los datos y refuerza la seguridad del sistema.

2. Mejora responsive
Problema detectado: En pantallas pequeñas, el formulario y el menú se descuadraban.

Corrección aplicada: Se añadieron reglas CSS con @media (max-width: 768px) en styles.css para reorganizar el menú y compactar el formulario.

Evidencia:

Antes: elementos desordenados en móvil.

Después: formulario y menú adaptados correctamente.



Impacto: Mejor experiencia de usuario en dispositivos móviles y cumplimiento de buenas prácticas de accesibilidad.

3. Alertas personalizadas con SweetAlert2
Problema detectado: Las alertas eran básicas y poco claras.

Corrección aplicada: Se personalizaron las funciones mostrarExito y mostrarError en ui.js para incluir íconos, colores y estilos con SweetAlert2.

Evidencia:

Antes: alertas simples sin íconos.

Después: alertas con íconos y estilos personalizados.



Impacto: Mejora la claridad de los mensajes al usuario y refuerza la calidad visual del proyecto.

Conclusión
Las mejoras incrementales aplicadas demuestran la capacidad de evolucionar el proyecto de manera profesional:

Validación de comentarios para datos más confiables.

Diseño responsive para mejor experiencia en móviles.

Alertas personalizadas para comunicación más clara con el usuario.

Estas decisiones técnicas fortalecen la calidad, usabilidad y presentación del sistema.