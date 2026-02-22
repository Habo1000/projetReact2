import { PropertyList } from "../components/PropertyList";
import { PropertyFilter } from "../components/PropertyFilter";
import { useMemo, useState } from "react";

export function HomePage({ properties }) {
  const [favoriteList, setFavoriteList] = useState([]);
  const [filters, setFilters] = useState({
    filterSearch: "",
    filterType: "",
    filterBudget: "",
  });

  const handleFilterChange = (cible, val) => {
    setFilters((prevState) => {
      const newState = { ...prevState, [cible]: val };
      return newState;
    });
    
  };

  const filteredList = useMemo(() => {
    const search = filters.filterSearch?.trim().toLowerCase();
    const type = filters.filterType;
    const budget = filters.filterBudget;

    console.log(filters);

    if (!search && !type && !budget) {
      return properties;
    }
      
    return properties.filter((property) => {
      const matchSearch =
        search === "" || property.title.toLowerCase().includes(search);
      const matchType = type === "" || property.type === type;
      const matchBudget = budget === "" || property.price <= Number(budget);
      return matchSearch && matchType && matchBudget;
    });

  }, [filters, properties]);

  function handleToggleFavorite(id) {
    const newTab = favoriteList.includes(id)
      ? favoriteList.filter((fav) => fav !== id)
      : [...favoriteList, id];
    return setFavoriteList(newTab);
  }

  // phase render

  // ICI, j'update les propriétés

  // @TODO :

  return (
    <>
      <PropertyFilter onFilterChange={handleFilterChange,filters,setFilters} />
      <PropertyList
        // soit j'envoie toutes les props (au démarage), soit j'envoie des propriétés filtrées
        properties={filteredList}
        onToggleFavorite={handleToggleFavorite}
        favoriteList={favoriteList}
      />
    </>
  );
}
