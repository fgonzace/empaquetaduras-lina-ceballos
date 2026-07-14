# Plan: Feature 013

## Estrategia
Usar `useActionState` en el formulario de productos para consumir Server Actions que devuelven estado estructurado.

## Cambios tecnicos
- Convertir `ProductForm` en componente cliente.
- Ajustar `createProduct` y `updateProduct` para devolver `{ ok, message }`.
- Mantener la logica interna de guardado y validacion en funciones privadas.
- Agregar un boton con `useFormStatus`.
- Mostrar banner de exito o error segun resultado.
