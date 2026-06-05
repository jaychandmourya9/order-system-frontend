import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store';
import { createProduct, updateProduct, fetchProducts } from '../store/productSlice';
import { productSchema, type ProductInput } from '../schemas/productSchema';
import toast from 'react-hot-toast';

export const ProductFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const products = useAppSelector((state) => state.products?.items ?? []);

  const [validationError, setValidationError] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('0');
  const [stock, setStock] = useState('0');
  const [reorderLevel, setReorderLevel] = useState('0');
  const [isActive, setIsActive] = useState(true);
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (isEdit) {
      // Ensure products are loaded
      if (products.length === 0) {
        dispatch(fetchProducts({ page: 1, perPage: 50 }));
      } else if (id) {
        const prod = products.find((p) => p.id === id);
        if (prod) {
          setName(prod.name);
          setSku(prod.sku);
          setCategory(prod.category);
          setPrice(prod.price.toString());
          setStock(prod.stock.toString());
          setReorderLevel(prod.reorderLevel.toString());
          setIsActive(prod.isActive);
          setDescription(prod.description ?? '');
        }
      }
    }
  }, [isEdit, id, products, dispatch]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    const values: ProductInput = {
      name,
      sku,
      category,
      price: Number(price),
      stock: Number(stock),
      reorderLevel: Number(reorderLevel),
      isActive,
      description: description || undefined,
    };

    const result = productSchema.safeParse(values);
    if (!result.success) {
      setValidationError(result.error.issues.map((issue) => issue.message).join(' | '));
      return;
    }

    try {
      if (isEdit && id) {
        await dispatch(updateProduct({ id, ...result.data })).unwrap();
        toast.success('Product updated');
      } else {
        await dispatch(createProduct(result.data)).unwrap();
        toast.success('Product created');
      }
      navigate('/admin/products');
    } catch (err: any) {
      toast.error('Save failed: ' + (err?.message || 'unknown error'));
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.16),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.22),_transparent_30%),linear-gradient(180deg,#020617_0%,#0f172a_100%)] text-slate-100 px-4 py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 lg:flex-row">
        <section className="flex-1 rounded-[2rem] border border-slate-700/70 bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
          <div className="mb-8 space-y-4">
            <span className="inline-flex rounded-full border border-slate-700/90 bg-slate-900/80 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-400">
              Product editor
            </span>
            <h1 className="text-3xl font-semibold tracking-tight text-white">
              {isEdit ? 'Edit product' : 'Create product'}
            </h1>
            <p className="max-w-2xl text-slate-400 leading-7">
              Manage your product catalog with a clean, responsive interface. Use this form to add new items or update existing product details quickly.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-6">
            {validationError ? (
              <div className="rounded-3xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">
                {validationError}
              </div>
            ) : null}

            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block text-sm font-medium text-slate-300">
                Name <span className="text-rose-400">*</span>
                <input
                  type="text"
                  className="mt-2 w-full rounded-2xl border border-slate-700/90 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </label>

              <label className="block text-sm font-medium text-slate-300">
                SKU <span className="text-rose-400">*</span>
                <input
                  type="text"
                  className="mt-2 w-full rounded-2xl border border-slate-700/90 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  required
                />
              </label>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block text-sm font-medium text-slate-300">
                Category <span className="text-rose-400">*</span>
                <input
                  type="text"
                  className="mt-2 w-full rounded-2xl border border-slate-700/90 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                />
              </label>

              <label className="block text-sm font-medium text-slate-300">
                Price <span className="text-rose-400">*</span>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  className="mt-2 w-full rounded-2xl border border-slate-700/90 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </label>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block text-sm font-medium text-slate-300">
                Stock <span className="text-rose-400">*</span>
                <input
                  type="number"
                  min="0"
                  className="mt-2 w-full rounded-2xl border border-slate-700/90 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  required
                />
              </label>

              <label className="block text-sm font-medium text-slate-300">
                Reorder level <span className="text-rose-400">*</span>
                <input
                  type="number"
                  min="0"
                  className="mt-2 w-full rounded-2xl border border-slate-700/90 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  value={reorderLevel}
                  onChange={(e) => setReorderLevel(e.target.value)}
                  required
                />
              </label>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 items-end">
              <label className="block text-sm font-medium text-slate-300">
                Active
                <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-700/90 bg-slate-900/90 px-4 py-3">
                  <input
                    type="checkbox"
                    className="h-5 w-5 rounded border-slate-600 bg-slate-700 text-indigo-500 focus:ring-indigo-500"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                  />
                  <span className="text-slate-200">Product is active</span>
                </div>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
              <div className="rounded-3xl border border-slate-700/80 bg-slate-900/80 px-5 py-4 text-sm text-slate-400">
                Required fields are marked with <span className="text-white">*</span>. The product will appear in the product list after saving.
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  className="inline-flex justify-center rounded-2xl border border-slate-700/90 bg-slate-800/90 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-700"
                  onClick={() => navigate('/admin/products')}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex justify-center rounded-2xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400"
                >
                  {isEdit ? 'Update product' : 'Create product'}
                </button>
              </div>
            </div>
          </form>
        </section>

        <aside className="hidden w-full max-w-sm rounded-[2rem] border border-slate-700/70 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur-xl lg:block">
          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Quick tip</p>
              <p className="mt-3 text-slate-300">
                Use concise product titles and clear descriptions so customers can scan faster in the product list.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Best practice</p>
              <ul className="mt-3 space-y-3 text-sm text-slate-400">
                <li>• Keep the price accurate to two decimal places.</li>
                <li>• Fill in a helpful description for better search results.</li>
                <li>• Preview the product list after saving to confirm details.</li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
