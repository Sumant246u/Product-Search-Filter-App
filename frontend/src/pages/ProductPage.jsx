import { useEffect, useState } from "react";
import { Deleteproduct, getProductsAPi } from "../api/productApi";
import SearchBar from "../components/SearchBar";
import FilterBox from "../components/FilterBox";
import ProductList from "../components/ProductList";

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getProductsAPi({ search, category, sort });
      setProducts(data.products);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts();
    }, 500);
    return () => clearTimeout(timer);
  }, [search, category, sort]);

  const handleDelete = async (id) => {
    try {
      await Deleteproduct(id);
      fetchProducts();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <section className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
          Product catalog
        </p>
        <h1 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Discover & manage products
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Search, filter by category, sort by price, and manage your inventory in one place.
        </p>
      </section>

      <div className="card-surface p-6 sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <SearchBar search={search} setSearch={setSearch} />
          <FilterBox category={category} setCategory={setCategory} sort={sort} setSort={setSort} />
        </div>

        {loading ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-64 animate-pulse rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200/80"
              />
            ))}
          </div>
        ) : (
          <ProductList products={products} handleDelete={handleDelete} />
        )}
      </div>
    </>
  );
};

export default ProductPage;
