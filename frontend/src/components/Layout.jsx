import { Link, useLocation } from "react-router-dom";

const Layout = ({ children }) => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <div className="page-shell">
      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link to="/" className="group flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-lg font-bold text-white shadow-lg shadow-indigo-500/30">
              S
            </span>
            <div>
              <p className="font-display text-lg font-bold tracking-tight text-slate-900">
                ShopVault
              </p>
              <p className="text-xs text-slate-500">Search · Filter · Manage</p>
            </div>
          </Link>

          <nav className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                isHome
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              Catalog
            </Link>
            <Link to="/create-product" className="btn-primary text-sm">
              + Add Product
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6">{children}</main>
    </div>
  );
};

export default Layout;
