import { useState } from "react";

function PropertyForm({ onAddProperty }) {
  const [title, setTitle] = useState("");
  const [type, setType] = useState("");
  const [price, setPrice] = useState("");
  const [surface, setSurface] = useState("");
  const [rooms, setRooms] = useState("");
  const [city, setCity] = useState("");
  const [image, setImage] = useState("");
  const [zipcode, setZipcode] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !price || !city.trim()) return;
    const newProperty = {
      id: Date.now(),
      available: true,
      title,
      type,
      surface,
      price,
      rooms,
      city,
      image,
      zipcode,
      description,
      features: [],
    };
    onAddProperty(newProperty);
    setTitle("");
    setType("");
    setPrice("");
    setSurface("");
    setRooms("");
    setCity("");
    setZipcode("");
    setDescription("");
    setImage("");
  }
  return (
    <form id="form" className="property-form" onSubmit={handleSubmit}>
      <h2>Ajouter un bien immobilier</h2>
      {/* <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Titre du bien"
        required
      />
      <select
        value={type}
        onChange={(e) => {
          setType(e.target.value);
        }}
      >
        <option>Type de bien</option>
        <option>Appartement</option>
        <option>Appartement de luxe</option>
        <option>Maison</option>
        <option>Studio</option>
        <option>Loft</option>
        <option>Villa</option>
        <option>Maison de campagne</option>
      </select>
      <input
        type="number"
        value={price}
        onChange={(e) => {
          setPrice(e.target.value);
        }}
        placeholder="Prix"
        required
      />
      <input
        type="number"
        value={surface}
        onChange={(e) => {
          setSurface(e.target.value);
        }}
        placeholder="Surface au m²"
      />
      <input
        type="number"
        value={rooms}
        onChange={(e) => {
          setRooms(e.target.value);
        }}
        placeholder="Nombre de pièces"
      />
      <input
        value={city}
        onChange={(e) => {
          setCity(e.target.value);
        }}
        placeholder="Ville"
        required
      />
      <input
        type="number"
        value={zipcode}
        onChange={(e) => {
          setZipcode(e.target.value);
        }}
        placeholder="Code postal"
      />
      <input
        value={description}
        onChange={(e) => {
          setDescription(e.target.value);
        }}
        placeholder="Description du bien"
      />
      <input
        type="url"
        value={image}
        onChange={(e) => {
          setImage(e.target.value);
        }}
        placeholder="URL de l'image"
      /> */}
      <button type="submit">Ajouter le bien</button>
    </form>
  );
}

export { PropertyForm };
