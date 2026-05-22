const SelectWrap = ({ children }) => (
  <div className="relative min-w-[10rem] flex-1 sm:min-w-[11rem]">
    {children}
    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </span>
  </div>
);

const FilterBox = ({ category, setCategory, sort, setSort }) => {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <SelectWrap>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="input-field cursor-pointer appearance-none pr-10"
        >
          <option value="">All categories</option>
          <option value="mobile">Mobile</option>
          <option value="laptop">Laptop</option>
          <option value="watch">Watch</option>
        </select>
      </SelectWrap>

      <SelectWrap>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="input-field cursor-pointer appearance-none pr-10"
        >
          <option value="">Sort by</option>
          <option value="low-high">Price: low to high</option>
          <option value="high-low">Price: high to low</option>
          <option value="newest">Newest first</option>
        </select>
      </SelectWrap>
    </div>
  );
};

export default FilterBox;
