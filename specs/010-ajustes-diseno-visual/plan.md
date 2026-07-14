# Plan de Implementacion: Ajustes de Diseno Visual

## Resumen

Aplicar una pasada visual transversal sobre componentes reutilizables y paginas principales, sin modificar persistencia ni flujos funcionales.

## Archivos

- `components/Header.tsx`
- `components/HeroSection.tsx`
- `components/ProductCard.tsx`
- `components/CategoryCard.tsx`
- `components/BenefitCard.tsx`
- `components/AdminSidebar.tsx`
- `components/AdminTopbar.tsx`
- `components/KpiCard.tsx`
- `components/CartClient.tsx`
- `app/page.tsx`
- `app/catalogo/page.tsx`
- `app/producto/[slug]/page.tsx`
- `app/fabricacion/page.tsx`
- `app/admin/dashboard/page.tsx`
- `app/globals.css`

## Enfoque

1. Reforzar hero y header publico.
2. Mejorar tarjetas reutilizables de catalogo.
3. Pulir catalogo, detalle y carrito con mejor jerarquia visual.
4. Ajustar admin para mayor legibilidad operativa.
5. Validar build de produccion con Docker.

## Validacion

```bash
make build-prod
```
