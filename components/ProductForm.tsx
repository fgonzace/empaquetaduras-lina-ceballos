"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import { useFormStatus } from "react-dom";
import { createProduct, updateProduct, type ProductActionState } from "@/app/admin/productos/actions";

type ProductFormCategory = {
  id: string;
  name: string;
};

type ProductFormImage = {
  url: string;
  altText: string | null;
  isPrimary: boolean;
};

type ProductFormData = {
  id: string;
  categoryId: string;
  name: string;
  slug: string;
  description: string | null;
  price: { toString(): string };
  stock: number;
  minStock: number;
  internalSku: string | null;
  isActive: boolean;
  isFeatured: boolean;
  isManufactured: boolean;
  brand: string | null;
  vehicleBrand: string | null;
  vehicleModel: string | null;
  engine: string | null;
  yearFrom: number | null;
  yearTo: number | null;
  images?: ProductFormImage[];
};

type ProductFormProps = {
  product?: ProductFormData;
  categories: ProductFormCategory[];
};

type PreviewImage = {
  url: string;
  name: string;
};

const inputClass = "min-w-0 rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100";
const labelClass = "grid min-w-0 gap-2 text-sm font-bold text-navy";
const initialState: ProductActionState = { ok: false, message: "" };
const allowedImageTypes = ["image/jpeg", "image/png", "image/webp"];
const maxImageCount = 5;
const maxImageSize = 2 * 1024 * 1024;

function SubmitButton({ product, disabled }: { product?: ProductFormData; disabled?: boolean }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending || disabled}
      className="rounded-md bg-orange-500 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-slate-300"
    >
      {pending ? "Guardando..." : product ? "Guardar producto" : "Crear producto"}
    </button>
  );
}

function validateSelectedImages(files: File[]) {
  if (files.length > maxImageCount) {
    return "Puedes seleccionar como maximo 5 imagenes.";
  }

  const invalidType = files.find((file) => !allowedImageTypes.includes(file.type));
  if (invalidType) {
    return "Las imagenes deben estar en formato JPG, PNG o WebP.";
  }

  const oversized = files.find((file) => file.size > maxImageSize);
  if (oversized) {
    return "Cada imagen no puede superar los 2 MB.";
  }

  return "";
}

export function ProductForm({ product, categories }: ProductFormProps) {
  const action = product ? updateProduct : createProduct;
  const [state, formAction] = useActionState(action, initialState);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewImages, setPreviewImages] = useState<PreviewImage[]>([]);
  const productImages = product?.images ?? [];
  const localImageError = useMemo(() => validateSelectedImages(selectedFiles), [selectedFiles]);
  const visibleImages = previewImages.length > 0 ? previewImages : productImages.map((image) => ({ url: image.url, name: image.altText ?? product?.name ?? "Imagen del producto" }));
  const primaryImage = visibleImages[0];

  useEffect(() => {
    const previews = selectedFiles.map((file) => ({
      url: URL.createObjectURL(file),
      name: file.name,
    }));

    setPreviewImages(previews);

    return () => {
      previews.forEach((preview) => URL.revokeObjectURL(preview.url));
    };
  }, [selectedFiles]);

  return (
    <form action={formAction} encType="multipart/form-data" className="grid min-w-0 gap-5 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
      {product ? <input type="hidden" name="id" value={product.id} /> : null}

      {state.message ? (
        <div className={`rounded-md border px-4 py-3 text-sm font-bold ${state.ok ? "border-green-200 bg-green-50 text-green-700" : "border-red-200 bg-red-50 text-red-700"}`}>
          {state.message}
        </div>
      ) : null}

      {localImageError ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
          {localImageError}
        </div>
      ) : null}

      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="grid min-w-0 gap-4">
          <div className="grid min-w-0 gap-4 md:grid-cols-2 xl:grid-cols-3">
            <label className={labelClass}>
              Nombre
              <input name="name" required defaultValue={product?.name} className={inputClass} />
            </label>
            <label className={labelClass}>
              Slug
              <input name="slug" defaultValue={product?.slug} className={inputClass} />
              <span className="text-xs font-semibold leading-5 text-slate-500">Se genera desde el nombre si lo dejas vacio. Se usa en /producto/slug y debe ser unico.</span>
            </label>
            <label className={labelClass}>
              Categoria
              <select name="categoryId" required defaultValue={product?.categoryId ?? ""} className={inputClass}>
                <option value="" disabled>Seleccionar categoria</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
            </label>
          </div>

          <label className={labelClass}>
            Descripcion
            <textarea name="description" rows={3} defaultValue={product?.description ?? ""} className={inputClass} />
          </label>
        </div>

        <div className="grid gap-3 rounded-lg border border-zinc-200 bg-zinc-50 p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-black text-navy">Imagenes del producto</p>
            <span className="rounded bg-white px-2 py-1 text-xs font-black text-slate-500">{visibleImages.length}/5</span>
          </div>
          <div className="grid h-36 place-items-center overflow-hidden rounded-md border border-dashed border-zinc-300 bg-white">
            {primaryImage ? (
              <img src={primaryImage.url} alt={primaryImage.name} className="h-full w-full object-contain p-2" />
            ) : (
              <span className="px-4 text-center text-xs font-bold text-slate-400">Debes cargar entre 1 y 5 imagenes.</span>
            )}
          </div>
          {visibleImages.length > 0 ? (
            <div className="grid grid-cols-5 gap-2">
              {visibleImages.map((image, index) => (
                <div key={`${image.url}-${index}`} className="grid aspect-square place-items-center overflow-hidden rounded border border-zinc-200 bg-white">
                  <img src={image.url} alt={image.name} className="h-full w-full object-contain p-1" />
                </div>
              ))}
            </div>
          ) : null}
          <label className="grid gap-2 text-sm font-bold text-navy">
            Cargar imagenes
            <input
              name="images"
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp"
              onChange={(event) => setSelectedFiles(Array.from(event.target.files ?? []))}
              className="min-w-0 rounded-md border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 file:mr-3 file:rounded file:border-0 file:bg-orange-500 file:px-3 file:py-2 file:text-xs file:font-bold file:text-white"
            />
          </label>
          <p className="text-xs font-semibold leading-5 text-slate-500">
            Selecciona minimo 1 y maximo 5 imagenes. Recomendado 1200 x 900 px. JPG, PNG o WebP. Maximo 2 MB cada una.
          </p>
        </div>
      </div>

      <div className="grid min-w-0 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <label className={labelClass}>
          Precio
          <input name="price" type="number" min="1" step="1" required defaultValue={product?.price.toString()} className={inputClass} />
        </label>
        <label className={labelClass}>
          Stock
          <input name="stock" type="number" min={0} required defaultValue={product?.stock ?? 0} className={inputClass} />
        </label>
        <label className={labelClass}>
          Stock minimo
          <input name="minStock" type="number" min={0} required defaultValue={product?.minStock ?? 0} className={inputClass} />
        </label>
        <label className={labelClass}>
          SKU interno
          <input name="internalSku" defaultValue={product?.internalSku ?? ""} className={inputClass} />
        </label>
      </div>

      <div className="grid min-w-0 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <label className={labelClass}>
          Marca
          <input name="brand" defaultValue={product?.brand ?? ""} className={inputClass} />
        </label>
        <label className={labelClass}>
          Marca vehiculo
          <input name="vehicleBrand" defaultValue={product?.vehicleBrand ?? ""} className={inputClass} />
        </label>
        <label className={labelClass}>
          Modelo vehiculo
          <input name="vehicleModel" defaultValue={product?.vehicleModel ?? ""} className={inputClass} />
        </label>
        <label className={labelClass}>
          Motor
          <input name="engine" defaultValue={product?.engine ?? ""} className={inputClass} />
        </label>
      </div>

      <div className="grid min-w-0 gap-4 sm:grid-cols-2 md:max-w-xl">
        <label className={labelClass}>
          Ano desde
          <input name="yearFrom" type="number" min={1900} defaultValue={product?.yearFrom ?? ""} className={inputClass} />
        </label>
        <label className={labelClass}>
          Ano hasta
          <input name="yearTo" type="number" min={1900} defaultValue={product?.yearTo ?? ""} className={inputClass} />
        </label>
      </div>

      <div className="grid min-w-0 gap-3 md:grid-cols-3 md:items-center">
        <label className="flex min-w-0 items-center gap-3 rounded-md border border-zinc-200 px-3 py-3 text-sm font-bold text-navy">
          <input name="isActive" type="checkbox" defaultChecked={product?.isActive ?? true} className="h-4 w-4 shrink-0 accent-orange-500" />
          Producto activo
        </label>
        <label className="flex min-w-0 items-center gap-3 rounded-md border border-zinc-200 px-3 py-3 text-sm font-bold text-navy">
          <input name="isFeatured" type="checkbox" defaultChecked={product?.isFeatured ?? false} className="h-4 w-4 shrink-0 accent-orange-500" />
          Destacado
        </label>
        <label className="flex min-w-0 items-center gap-3 rounded-md border border-zinc-200 px-3 py-3 text-sm font-bold text-navy">
          <input name="isManufactured" type="checkbox" defaultChecked={product?.isManufactured ?? false} className="h-4 w-4 shrink-0 accent-orange-500" />
          Fabricado
        </label>
      </div>

      <div className="flex justify-end">
        <SubmitButton product={product} disabled={Boolean(localImageError)} />
      </div>
    </form>
  );
}
