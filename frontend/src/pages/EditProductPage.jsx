import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getSingleProduct, updateProductApi } from "../api/productApi";
import FormField from "../components/FormField";

const EditProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    rating: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getSingleProduct(id);
      const product = data.product;

      setFormData({
        name: product.name ?? "",
        description: product.description ?? "",
        category: product.category ?? "",
        price: product.price ?? "",
        rating: product.rating ?? "",
      });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load product");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProductApi(id, formData);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update product");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl">
      <Link to="/" className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-indigo-600">
        ← Back to catalog
      </Link>

      <div className="card-surface p-6 sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">Edit item</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-slate-900">
          Update product
        </h1>

        {loading && (
          <div className="mt-8 space-y-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-12 animate-pulse rounded-xl bg-slate-100" />
            ))}
          </div>
        )}

        {error && !loading && (
          <p className="mt-6 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>
        )}

        {!loading && !error && (
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <FormField label="Product name">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input-field"
              />
            </FormField>

            <FormField label="Description">
              <textarea
                name="description"
                rows={3}
                value={formData.description}
                onChange={handleChange}
                className="input-field resize-none"
              />
            </FormField>

            <FormField label="Category">
              <select
                name="category"
                required
                value={formData.category}
                onChange={handleChange}
                className="input-field"
              >
                <option value="">Select category</option>
                <option value="mobile">Mobile</option>
                <option value="laptop">Laptop</option>
                <option value="watch">Watch</option>
              </select>
            </FormField>

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Price (₹)">
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className="input-field"
                />
              </FormField>
              <FormField label="Rating">
                <input
                  type="number"
                  name="rating"
                  value={formData.rating}
                  onChange={handleChange}
                  className="input-field"
                />
              </FormField>
            </div>

            <button type="submit" disabled={saving} className="btn-primary w-full py-3.5">
              {saving ? "Saving..." : "Save changes"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default EditProductPage;
