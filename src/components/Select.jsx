function Select({ value, name, onFilters, placeholder, options }) {
  return (
    <select
      value={value}
      name={name}
      onChange={(e) => onFilters(e.target.name, e.target.value)}
    >
      <option value="">{placeholder}</option>
      {options.map(({ valueOption, textOption }) => (
        <option value={valueOption}>{textOption}</option>
      ))}
    </select>
  );
}

export { Select };
