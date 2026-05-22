import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getSingleProduct } from "../api/productApi";
import { getCategoryStyle } from "../utils/categoryStyle";

const SingleProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getSingleProduct(id);
      setProduct(data.product);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load product");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl">
        <div className="card-surface h-80 animate-pulse bg-gradient-to-br from-slate-100 to-slate-200/60" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-lg text-center">
        <div className="card-surface p-10">
          <p className="text-4xl">😕</p>
          <p className="mt-4 font-semibold text-red-600">{error || "Product not found"}</p>
          <Link to="/" className="btn-primary mt-6 inline-flex">
            Back to catalog
          </Link>
        </div>
      </div>
    );
  }

  const style = getCategoryStyle(product.category);

  return (
    <div className="mx-auto max-w-3xl">
      <Link to="/" className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-indigo-600">
        ← Back to catalog
      </Link>

      <article className="card-surface overflow-hidden">
        <div className={`h-2 bg-gradient-to-r ${style.accent}`} />

        <div className="p-8 sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-3xl">
                {style.icon}
              </span>
              <div>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${style.badge}`}
                >
                  {product.category}
                </span>
                <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  {product.name}
                </h1>
              </div>
            </div>

            <div className="text-right">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">Price</p>
              <p className="font-display text-4xl font-bold text-indigo-600">
                ₹{product.price}
              </p>
            </div>
          </div>

          <p className="mt-8 text-lg leading-relaxed text-slate-600">
            {product.description || "No description provided for this product."}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-8">
            <div className="flex items-center gap-2 rounded-xl bg-amber-50 px-4 py-3">
              <span className="text-xl text-amber-500">★</span>
              <div>
                <p className="text-xs font-medium text-amber-800/70">Rating</p>
                <p className="font-bold text-amber-900">{product.rating || "—"} / 5</p>
              </div>
            </div>

            <Link
              to={`/edit-product/${product._id}`}
              className="btn-primary ml-auto"
            >
              Edit product
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
};

export default SingleProductPage;
