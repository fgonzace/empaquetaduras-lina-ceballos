# Feature 013: Feedback de validacion en formulario de productos

## Objetivo
Mostrar mensajes claros dentro del administrador cuando la creacion o edicion de productos falla o se completa correctamente.

## Alcance MVP
- El formulario de productos muestra mensajes de exito.
- El formulario de productos muestra mensajes de error sin llevar al usuario a una pantalla de error.
- Las validaciones de imagen, slug, SKU, categoria, stock y anos quedan visibles para el administrador.
- El boton de envio muestra estado de guardado mientras se procesa.

## Fuera de alcance
- Sistema global de toasts.
- Validacion cliente avanzada.
- Historial de errores.

## Criterios de aceptacion
- Al subir mas de 5 imagenes se muestra error en el formulario.
- Al no subir imagen en producto nuevo se muestra error en el formulario.
- Al guardar correctamente se muestra confirmacion.
- El build del proyecto termina correctamente.
