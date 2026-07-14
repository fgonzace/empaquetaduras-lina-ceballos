# Feature 012: Galeria de imagenes por producto

## Objetivo
Permitir que cada producto tenga una galeria controlada de imagenes, con minimo 1 y maximo 5 imagenes, y que la ficha publica muestre solo las imagenes realmente cargadas.

## Alcance MVP
- El administrador puede seleccionar entre 1 y 5 imagenes por producto.
- En creacion de producto se exige al menos 1 imagen.
- En edicion, si se cargan nuevas imagenes, reemplazan la galeria actual del producto.
- Un producto no puede quedar sin imagenes desde el administrador.
- La primera imagen cargada queda como imagen principal.
- Catalogo y ficha usan la imagen principal.
- La ficha muestra miniaturas solo de imagenes cargadas, sin repetir imagenes artificialmente.

## Reglas de imagen
- Formatos permitidos: JPG, JPEG, PNG y WebP.
- Peso maximo: 2 MB por imagen.
- Cantidad minima: 1 imagen.
- Cantidad maxima: 5 imagenes.
- Dimension recomendada: 1200 x 900 px.
- Si un producto antiguo no tiene imagen registrada, se mantiene el fallback visual hasta que sea editado.

## Criterios de aceptacion
- El input del formulario permite seleccionar multiples imagenes.
- El servidor rechaza 0 imagenes en productos nuevos.
- El servidor rechaza mas de 5 imagenes.
- El servidor rechaza formatos no permitidos o archivos sobre 2 MB.
- La ficha del producto muestra una miniatura por cada imagen cargada.
- Si existe solo 1 imagen, se muestra solo 1 miniatura.
