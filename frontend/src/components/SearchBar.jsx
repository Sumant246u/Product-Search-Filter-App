const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="relative w-full md:max-w-md">
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" />
        </svg>
      </span>
      <input
        className="input-field !pl-11"
        onChange={(e) => setSearch(e.target.value)}
        value={search}
        type="text"
        placeholder="Search by name or description..."
      />
    </div>
  );
};

export default SearchBar;
