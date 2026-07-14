# Feature 014: Previsualizacion de imagenes en administrador

## Objetivo
Mejorar la experiencia del administrador al cargar imagenes de producto mostrando una previsualizacion inmediata antes de guardar.

## Alcance MVP
- Al seleccionar imagenes, el formulario muestra miniaturas temporales.
- El contador cambia segun las imagenes seleccionadas.
- Si se seleccionan mas de 5 imagenes, se muestra una alerta local antes de enviar.
- Si alguna imagen supera 2 MB o tiene formato no permitido, se muestra una alerta local.
- La validacion de servidor se mantiene como fuente final de verdad.

## Fuera de alcance
- Reordenamiento manual de imagenes.
- Eliminacion individual de imagenes existentes.
- Recorte o edicion de imagenes.

## Criterios de aceptacion
- El administrador puede ver las imagenes seleccionadas antes de guardar.
- El boton se bloquea si hay error local de imagenes.
- El build del proyecto termina correctamente.
