import { Input } from "./Input";
import { Select } from "./Select";
function PropertyFilter({ onFilterChange, filters }) {
  // const [search, setSearch] = useState("");
  // const [type, setType] = useState("");
  // const [budget, setBudget] = useState("");

  // const handleFilters = (cible, val) => {
  //   setFilters((prevState) => {
  //     const newState = { ...prevState, [cible]: val };
  //     return newState;
  //   });
  //   onFilterChange(newState);
  // };

  // @TODO :refactoriser et créer un composant générique select et input
  return (
    <div className="filter">
      <i className="fa-solid fa-filter"></i>

      <Input
        placeholder="Rechercher"
        value={filters.search}
        name="filterSearch"
        onFilters={onFilterChange}
      />

      <Select
        value={filters.type}
        name="filterType"
        onFilters={onFilterChange}
        placeholder="Type de bien"
        options={[
          { valueOption: "Appartement", textOption: "Appartement" },
          {
            valueOption: "Appartement de luxe",
            textOption: "Appartement de luxe",
          },
          { valueOption: "Maison", textOption: "Maison" },
          { valueOption: "Studio", textOption: "Studio" },
          { valueOption: "Loft", textOption: "Loft" },
          { valueOption: "Villa", textOption: "Villa" },
          {
            valueOption: "Maison de campagne",
            textOption: "Maison de campagne",
          },
        ]}
      />

      <Select
        value={filters.budget}
        name="filterBudget"
        onFilters={onFilterChange}
        placeholder="Budget max"
        options={[
          { valueOption: "20000", textOption: "20 000" },
          { valueOption: "40000", textOption: "40 000" },
          { valueOption: "100000", textOption: "100 000" },
          { valueOption: "200000", textOption: "200 000" },
        ]}
      />
    </div>
  );
}

export { PropertyFilter };
