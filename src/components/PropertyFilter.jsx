import { useState } from "react";

import { Input } from "./Input";
import { Select } from "./Select";
function PropertyFilter({ onFilterChange, filters, setFilters }) {
  // const [search, setSearch] = useState("");
  // const [type, setType] = useState("");
  // const [budget, setBudget] = useState("");

  const handleFilters = (cible, val) => {
    setFilters((prevState) => {
      const newState = { ...prevState, [cible]: val };
      return newState;
    });
    onFilterChange(newState);
  };

  // @TODO :refactoriser et créer un composant générique select et input
  return (
    <div className="filter">
      <i className="fa-solid fa-filter"></i>

      <Input
        placeholder="Rechercher"
        value={filters.search}
        name="search"
        onFilters={handleFilters}
      />

      <Select
        value={filters.type}
        name="type"
        onFilters={handleFilters}
        placeholder="Type de bien"
        options={[
          { valueOption: "appartement", textOption: "Appartement" },
          { valueOption: "luxe", textOption: "Appartement de luxe" },
          { valueOption: "maison", textOption: "Maison" },
          { valueOption: "studio", textOption: "Studio" },
          { valueOption: "loft", textOption: "Loft" },
          { valueOption: "villa", textOption: "Villa" },
          { valueOption: "campagne", textOption: "Maison de campagne" },
        ]}
      />

      <Select
        value={filters.budget}
        name="budget"
        onFilters={handleFilters}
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
