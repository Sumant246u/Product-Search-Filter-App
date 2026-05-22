import { Link } from "react-router-dom";
import { getCategoryStyle } from "../utils/categoryStyle";

const ProductCard = ({ product, handleDelete }) => {
  const style = getCategoryStyle(product.category);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10">
      <div className={`h-1.5 bg-gradient-to-r ${style.accent}`} />

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <span className="text-2xl" aria-hidden>
            {style.icon}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${style.badge}`}
          >
            {product.category}
          </span>
        </div>

        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 line-clamp-1">
          {product.name}
        </h2>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500 line-clamp-2">
          {product.description || "No description provided."}
        </p>

        <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">Price</p>
            <p className="font-display text-2xl font-bold text-indigo-600">
              ₹{product.price}
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-sm font-semibold text-amber-700">
            <span>★</span>
            <span>{product.rating || "—"}</span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Link to={`/products/${product._id}`} className="btn-ghost flex-1 sm:flex-none">
            View
          </Link>
          <Link
            to={`/edit-product/${product._id}`}
            className="btn-ghost flex-1 border-indigo-200 text-indigo-700 hover:bg-indigo-50 sm:flex-none"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={() => handleDelete(product._id)}
            className="btn-danger flex-1 sm:flex-none"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
