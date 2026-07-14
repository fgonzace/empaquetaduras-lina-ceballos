# Plan: Feature 014

## Estrategia
Extender `ProductForm` como componente cliente usando `useState`, `useMemo` y `URL.createObjectURL`.

## Cambios tecnicos
- Escuchar `onChange` del input multiple.
- Generar URLs temporales para previsualizacion.
- Limpiar URLs temporales con `URL.revokeObjectURL`.
- Calcular error local por cantidad, formato y peso.
- Pasar estado de error al boton de envio.
