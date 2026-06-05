import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store';
import { fetchProducts, deleteProduct } from '../store/productSlice';
import toast from 'react-hot-toast';

export const ProductListPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const products = useAppSelector((state) => state.products?.items ?? []);
  const loading = useAppSelector((state) => state.products?.loading ?? false);
  const error = useAppSelector((state) => state.products?.error ?? null);

  // pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const totalPages = Math.ceil(products.length / pageSize);

  // delete confirmation state
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [productToDelete, setProductToDelete] = useState<{ id: string; name: string } | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    dispatch(fetchProducts({ page: currentPage, perPage: pageSize }));
  }, [dispatch, currentPage]);

  const handleDeleteClick = (id: string, name: string) => {
    setProductToDelete({ id, name });
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = async () => {
    if (!productToDelete) return;
    
    setIsDeleting(true);
    try {
      await dispatch(deleteProduct(productToDelete.id)).unwrap();
      toast.success('Product deleted successfully');
      setShowDeleteConfirm(false);
      setProductToDelete(null);
    } catch (err: any) {
      toast.error('Delete failed: ' + (err?.message || 'unknown error'));
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
    setProductToDelete(null);
  };

  const paginatedProducts = products.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-gray-800 via-gray-900 to-black text-slate-200">
      <h1 className="text-3xl font-bold mb-6 text-center">Product Management</h1>

      <div className="flex justify-between mb-4">
        <button
          className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded text-white"
          onClick={() => navigate('/admin/products/create')}
        >
          + Create Product
        </button>
        {loading && <span className="text-sm text-gray-400">Loading products...</span>}
      </div>

      {error && <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">Error: {error}</div>}

      {loading && products.length === 0 ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="animate-pulse rounded-3xl border border-slate-700/40 bg-slate-900/40 h-12"></div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-700 bg-slate-900/50 p-12 text-center">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="mx-auto h-16 w-16 text-slate-500 mb-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m0 0C5.405 5.37 7.693 4.5 12 4.5c4.307 0 6.595.87 8.25 1.875" />
          </svg>
          <h3 className="text-lg font-semibold text-slate-300">No products found</h3>
          <p className="mt-2 text-sm text-slate-400">Get started by creating your first product.</p>
          <button
            onClick={() => navigate('/admin/products/create')}
            className="mt-6 rounded-2xl bg-indigo-600 px-6 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Create Product
          </button>
        </div>
      ) : (
        <>
          <div className="grid gap-4">
            <div className="rounded-3xl border border-slate-700/80 bg-slate-950/80 p-5 shadow-2xl shadow-slate-950/30 backdrop-blur-xl sm:flex sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">Product Catalog</h2>
                <p className="mt-1 text-sm text-slate-400">Showing {paginatedProducts.length} of {products.length} products across inventory, categories, and SKU details.</p>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-0">
                <span className="rounded-2xl bg-slate-900/90 px-3 py-2 text-sm text-slate-300">Page {currentPage} of {totalPages || 1}</span>
                <span className="rounded-2xl bg-indigo-500/10 px-3 py-2 text-sm text-indigo-200">Active: {products.filter((product) => product.isActive).length}</span>
              </div>
            </div>

            <div className="hidden lg:block overflow-x-auto rounded-3xl border border-slate-700/80 bg-slate-900/80 shadow-lg shadow-slate-950/20">
              <table className="min-w-full divide-y divide-slate-800">
                <thead className="bg-slate-950/90 text-slate-400">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold uppercase tracking-wider">Name</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold uppercase tracking-wider">SKU</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold uppercase tracking-wider">Category</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold uppercase tracking-wider">Price</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold uppercase tracking-wider">Stock</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold uppercase tracking-wider">Reorder</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 bg-slate-900/80">
                  {paginatedProducts.map((product) => (
                    <tr key={product.id} className="transition hover:bg-slate-800/80">
                      <td className="px-4 py-4 text-sm font-medium text-white">{product.name}</td>
                      <td className="px-4 py-4 text-sm text-slate-300">{product.sku}</td>
                      <td className="px-4 py-4 text-sm text-slate-300">{product.category}</td>
                      <td className="px-4 py-4 text-sm text-slate-200">{'$' + product.price.toFixed(2)}</td>
                      <td className="px-4 py-4 text-sm text-slate-200">{product.stock}</td>
                      <td className="px-4 py-4 text-sm text-slate-200">{product.reorderLevel}</td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${product.isActive ? 'bg-emerald-500/10 text-emerald-300' : 'bg-rose-500/10 text-rose-300'}`}>
                          {product.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-4 py-4 space-x-2">
                        <button
                          className="rounded-2xl bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
                          onClick={() => navigate(`/admin/products/edit/${product.id}`)}
                        >
                          Edit
                        </button>
                        <button
                          className="rounded-2xl bg-red-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-500"
                          onClick={() => handleDeleteClick(product.id, product.name)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid gap-4 lg:hidden">
              {paginatedProducts.map((product) => (
                <article key={product.id} className="rounded-3xl border border-slate-700/80 bg-slate-900/90 p-5 shadow-lg shadow-slate-950/20">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{product.name}</h3>
                      <p className="mt-1 text-sm text-slate-400">SKU: {product.sku}</p>
                      <p className="mt-1 text-sm text-slate-400">Category: {product.category}</p>
                    </div>
                    <div className="text-right">
                      <span className="inline-flex rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">{product.isActive ? 'Active' : 'Inactive'}</span>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-slate-800/90 bg-slate-950/80 p-3">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Price</p>
                      <p className="mt-1 text-base font-semibold text-white">{'$' + product.price.toFixed(2)}</p>
                    </div>
                    <div className="rounded-2xl border border-slate-800/90 bg-slate-950/80 p-3">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Stock</p>
                      <p className="mt-1 text-base font-semibold text-white">{product.stock}</p>
                    </div>
                    <div className="rounded-2xl border border-slate-800/90 bg-slate-950/80 p-3">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Reorder</p>
                      <p className="mt-1 text-base font-semibold text-white">{product.reorderLevel}</p>
                    </div>
                    <div className="rounded-2xl border border-slate-800/90 bg-slate-950/80 p-3">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Status</p>
                      <p className="mt-1 text-base font-semibold text-white">{product.isActive ? 'Active' : 'Inactive'}</p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-slate-400">{product.description ?? 'No description provided.'}</p>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      className="flex-1 rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
                      onClick={() => navigate(`/admin/products/edit/${product.id}`)}
                    >
                      Edit
                    </button>
                    <button
                      className="flex-1 rounded-2xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-500"
                      onClick={() => handleDeleteClick(product.id, product.name)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Pagination Controls */}
          <div className="flex justify-center items-center mt-4 space-x-4">
            <button
              className="px-3 py-1 bg-gray-600 hover:bg-gray-700 rounded disabled:opacity-50"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            >
              Prev
            </button>
            <span>
              Page {currentPage} of {totalPages || 1}
            </span>
            <button
              className="px-3 py-1 bg-gray-600 hover:bg-gray-700 rounded disabled:opacity-50"
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            >
              Next
            </button>
          </div>
        </>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && productToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="relative max-w-sm mx-4 rounded-3xl border border-slate-700/80 bg-slate-950/95 p-6 shadow-2xl shadow-slate-950/50 backdrop-blur-xl">
            <div className="mb-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/10">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6 text-rose-500">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c.866 1.5 2.926 2.875 5.303 2.875s4.437-1.375 5.303-2.875M3.75 4.5h16.5M2.25 8.25h19.5M3.75 19.5h16.5" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-white">Delete Product?</h2>
              <p className="mt-2 text-sm text-slate-400">
                Are you sure you want to delete <span className="font-semibold text-slate-200">"</span>
                <span className="font-semibold text-slate-200">{productToDelete.name}</span>
                <span className="font-semibold text-slate-200">"</span>? This action cannot be undone.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                className="flex-1 rounded-2xl border border-slate-700/90 bg-slate-800/90 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-700 disabled:opacity-50"
                onClick={handleCancelDelete}
                disabled={isDeleting}
              >
                Cancel
              </button>
              <button
                className="flex-1 rounded-2xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-500 disabled:opacity-50 flex items-center justify-center gap-2"
                onClick={handleConfirmDelete}
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <>
                    <svg className="h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Deleting...
                  </>
                ) : (
                  'Delete Product'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
