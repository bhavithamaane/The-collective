import React, { useState, useMemo } from 'react';
import { Plus, Search, Pencil, Trash2, Minus } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { CATEGORIES, formatPrice } from '../../utils/formatters';
import { ProductFormModal } from '../../components/admin/ProductFormModal';

export function AdminProductsPage() {
  const { products, createProduct, updateProduct, deleteProduct } = useAdmin();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCat = catFilter === 'All' || p.category === catFilter;
      const matchesQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [products, search, catFilter]);

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleSave = async (payload) => {
    if (editingProduct) {
      await updateProduct(editingProduct.id, payload);
    } else {
      await createProduct(payload);
    }
  };

  const handleDelete = async (product) => {
    if (window.confirm(`Delete "${product.name}" from the catalog?`)) {
      await deleteProduct(product.id);
    }
  };

  const adjustStock = async (product, delta) => {
    const nextQty = Math.max(0, (product.stockQuantity || 0) + delta);
    await updateProduct(product.id, {
      stockQuantity: nextQty,
      status: nextQty === 0 ? 'Out of Stock' : product.status === 'Out of Stock' ? 'Active' : product.status,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-[0.26em] uppercase text-[#73706A] mb-1">
            Catalog & Inventory
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl text-[#111111]">
            Products ({products.length})
          </h1>
        </div>
        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-5 py-3 bg-[#111111] hover:bg-[#222220] text-white text-xs tracking-[0.18em] uppercase font-semibold cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-white border border-[#E6DEC8] p-4 flex flex-col sm:flex-row gap-3 justify-between">
        <div className="flex items-center border border-[#C7BFB0] px-3 py-2 flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#73706A] mr-2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products by name or category..."
            className="w-full text-xs focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`px-3 py-2 text-[11px] uppercase tracking-[0.12em] border shrink-0 cursor-pointer ${
                catFilter === cat
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-[#FAF8F5] text-[#111111] border-[#E6DEC8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white border border-[#E6DEC8] overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#E6DEC8] bg-[#FAF8F5] text-[10px] tracking-[0.18em] uppercase text-[#73706A]">
              <th className="py-3.5 px-4">Product</th>
              <th className="py-3.5 px-4">Category</th>
              <th className="py-3.5 px-4">Pricing</th>
              <th className="py-3.5 px-4">Sizes & Colours</th>
              <th className="py-3.5 px-4">Inventory</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6DEC8]">
            {filtered.map((product) => (
              <tr key={product.id} className="hover:bg-[#FAF8F5]/70">
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-3 min-w-[210px]">
                    <img
                      src={product.images?.[0] || '/images/prod-tee-beige.jpg'}
                      alt={product.name}
                      className="w-11 h-14 object-cover bg-[#F2EDE4] shrink-0"
                    />
                    <div>
                      <p className="font-medium text-[#111111]">{product.name}</p>
                      <p className="text-[10px] text-[#73706A]">
                        {(product.images || []).length} photos
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-3.5 px-4 text-[#222220]">{product.category}</td>
                <td className="py-3.5 px-4">
                  <p className="font-semibold text-[#111111]">
                    {formatPrice(product.sellingPrice)}
                  </p>
                  {product.originalPrice > product.sellingPrice && (
                    <p className="text-[11px] text-[#73706A] line-through">
                      {formatPrice(product.originalPrice)}
                    </p>
                  )}
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex flex-wrap gap-1 mb-1.5">
                    {(product.sizes || []).map((s) => (
                      <span
                        key={s}
                        className="px-1.5 py-0.5 bg-[#F2EDE4] text-[10px] font-medium"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1">
                    {(product.colours || []).map((c) => (
                      <span
                        key={c.name}
                        title={c.name}
                        className="w-3 h-3 rounded-full border border-black/20"
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </td>
                <td className="py-3.5 px-4">
                  <div className="inline-flex items-center border border-[#C7BFB0] bg-white">
                    <button
                      type="button"
                      onClick={() => adjustStock(product, -1)}
                      className="p-1 hover:bg-[#F2EDE4] cursor-pointer"
                      aria-label="Decrease stock"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-2.5 font-semibold">{product.stockQuantity}</span>
                    <button
                      type="button"
                      onClick={() => adjustStock(product, 1)}
                      className="p-1 hover:bg-[#F2EDE4] cursor-pointer"
                      aria-label="Increase stock"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </td>
                <td className="py-3.5 px-4">
                  <span
                    className={`px-2.5 py-1 text-[10px] tracking-[0.14em] uppercase font-semibold ${
                      product.status === 'Active'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : product.status === 'Out of Stock'
                          ? 'bg-red-50 text-red-800 border border-red-200'
                          : 'bg-stone-100 text-stone-700 border border-stone-300'
                    }`}
                  >
                    {product.status}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(product)}
                      className="p-2 border border-[#E6DEC8] hover:border-[#111111] text-[#111111] cursor-pointer"
                      title="Edit product"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(product)}
                      className="p-2 border border-[#E6DEC8] hover:border-red-600 hover:text-red-700 text-[#73706A] cursor-pointer"
                      title="Delete product"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ProductFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialProduct={editingProduct}
        onSave={handleSave}
      />
    </div>
  );
}
