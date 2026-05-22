import ProductCard from "./ProductCard";

const ProductList = ({ products, handleDelete }) => {
  if (products.length === 0) {
    return (
      <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 px-6 py-16 text-center">
        <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-3xl">
          🔍
        </span>
        <h3 className="font-display text-xl font-bold text-slate-800">
          No products found
        </h3>
        <p className="mt-2 max-w-sm text-sm text-slate-500">
          Try adjusting your search or filters, or add a new product to the catalog.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} handleDelete={handleDelete} />
      ))}
    </div>
  );
};

export default ProductList;
