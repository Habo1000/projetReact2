function Input({ placeholder, value, name, onFilters }) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      name={name}
      onChange={(e) => onFilters(e.target.name, e.target.value)}
    />
  );
}

export { Input };
