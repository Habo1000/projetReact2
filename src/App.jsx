import { useState } from "react";
import { Route, Routes } from "react-router-dom";

import { NavBar } from "./components/NavBar";
import { PropertyForm } from "./components/PropertyForm";
import { NotFound } from "./components/NotFound";
import { HomePage } from "./pages/HomePage";
import { Details } from "./components/Details";

import propertiesData from "./data/properties.json";

import "./App.css";
import { PropertyList } from "./components/PropertyList";

function App() {
  const [properties, setProperties] = useState(propertiesData);

  const handleAddProperty = (properties) => {
    setProperties((prev) => [{ ...properties }, ...prev]);
  };

  const [favoriteList, setFavoriteList] = useState([]);
  function handleToggleFavorite(id) {
    const newTab = favoriteList.includes(id)
      ? favoriteList.filter((fav) => fav !== id)
      : [...favoriteList, id];
    return setFavoriteList(newTab);
  }

  console.log("render App, favoriteList:", favoriteList);

  const filteredFavoriteList = properties.filter((p) =>
    favoriteList.includes(p.id),
  );
  console.log(filteredFavoriteList);

  return (
    <>
      <NavBar />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              properties={properties}
              onToggleFavorite={handleToggleFavorite}
              favoriteList={favoriteList}
            />
          }
        />
        <Route
          path="/add"
          element={<PropertyForm onAddProperty={handleAddProperty} />}
        />
        <Route
          path="/details/:id"
          element={<Details properties={properties} />}
        />
        <Route
          path="/fav"
          element={
            <PropertyList
              properties={filteredFavoriteList}
              onToggleFavorite={handleToggleFavorite}
              favoriteList={favoriteList}
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
