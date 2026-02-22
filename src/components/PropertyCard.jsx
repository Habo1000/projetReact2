import { Link } from "react-router-dom";

import { HeartIcon } from "./HeartIcon";

function PropertyCard({
  id,
  image,
  title,
  price,
  city,
  surface,
  rooms,
  available,
  onToggleFavorite,
  favoriteList,
}) {
  const availableText = available ? "Disponible" : "Non disponible";
  return (
    <div className="property-card">
      <Link to={`/details/${id}`}>
        <img src={image} alt={title} />
      </Link>
      <HeartIcon
        id={id}
        onToggleFavorite={onToggleFavorite}
        favoriteList={favoriteList}
      />
      <h3 className="property-card-title">{title}</h3>
      <div className="separator"></div>
      <p>{price.toLocaleString("fr-FR")} €</p>
      <p>{city} </p>
      <p>{surface} m²</p>
      <p>{rooms} pièces</p>
      <p>{availableText}</p>
    </div>
  );
}

export { PropertyCard };
