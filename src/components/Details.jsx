import { useParams } from "react-router-dom";

function Details({ properties }) {
  const { id } = useParams();
  console.log(id);

  const {
    price,
    city,
    zipcode,
    description,
    yearBuilt,
    surface,
    rooms,
    features,
    image,
    available,
    title
  } = properties.find((el) => el.id === id);
  if (!price && !city && !zipcode && !description) {
    return <h2>Pas de propriété.</h2>;
  }
  const availableText = available ? "Disponible" : "Non disponible";
  return (
    <div className="property-card-details">
      <img src={image} alt={title} />

      <h3 className="property-card-title">{title}</h3>
      <div className="separator"></div>
      <p>{price.toLocaleString("fr-FR")} €</p>
      <p>{city} </p>
      <p>{zipcode} </p>
      <p>{description} </p>
      <p>{yearBuilt} </p>
      <p>Attributs: </p>
      {features.map((el) => (
        <p>{el}</p>
      ))}

      <p>{surface} m²</p>
      <p>{rooms} pièces</p>
      <p>{availableText}</p>
    </div>
  );
}

export { Details };
