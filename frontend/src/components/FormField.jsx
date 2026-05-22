const FormField = ({ label, children }) => (
  <label className="block space-y-1.5">
    <span className="text-sm font-semibold text-slate-700">{label}</span>
    {children}
  </label>
);

export default FormField;
