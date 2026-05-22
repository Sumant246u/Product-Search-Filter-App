import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createProductAPi } from "../api/productApi";
import FormField from "../components/FormField";

const CreateProductPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    rating: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await createProductAPi(formData);
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not create product. Is the backend running on port 5000?"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl">
      <Link to="/" className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-indigo-600">
        ← Back to catalog
      </Link>

      <div className="card-surface p-6 sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">New item</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-slate-900">
          Create product
        </h1>
        <p className="mt-2 text-sm text-slate-500">Add a new product to your catalog.</p>

        {error && (
          <p className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <FormField label="Product name">
            <input
              type="text"
              name="name"
              required
              placeholder="e.g. iPhone 15"
              onChange={handleChange}
              className="input-field"
            />
          </FormField>

          <FormField label="Description">
            <textarea
              name="description"
              rows={3}
              placeholder="Short product description..."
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
                required
                placeholder="999"
                onChange={handleChange}
                className="input-field"
              />
            </FormField>
            <FormField label="Rating">
              <input
                type="number"
                name="rating"
                min="0"
                max="5"
                step="0.1"
                placeholder="4.5"
                onChange={handleChange}
                className="input-field"
              />
            </FormField>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full py-3.5">
            {loading ? "Creating..." : "Create product"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateProductPage;
