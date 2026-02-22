import { PropertyCard } from "./PropertyCard";

function PropertyList({ properties, onToggleFavorite, favoriteList }) {
  if (!properties || properties.length === 0) {
    return (
      <main>
        <h2>Aucun bien immobilier disponible</h2>
      </main>
    );
  }
  console.log(properties);

  return (
    <main>
      <h2>Parcourez nos derniers biens immobiliers</h2>
      <div className="property-list">
        {properties.map((property) => (
          <PropertyCard
            {...property}
            onToggleFavorite={onToggleFavorite}
            favoriteList={favoriteList}
          />
        ))}
      </div>
    </main>
  );
}

export { PropertyList };
