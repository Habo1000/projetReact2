import { useState } from "react";
import { Route, Routes } from "react-router-dom";

import { NavBar } from "./components/NavBar";
import { PropertyForm } from "./components/PropertyForm";
import { NotFound } from "./components/NotFound";
import { HomePage } from "./pages/HomePage";
import { Details } from "./components/Details";

import propertiesData from "./data/properties.json";

import "./App.css";

function App() {
  const [properties, setProperties] = useState([propertiesData]);

  const handleAddProperty = (properties) => {
    setProperties((prev) => [{ ...properties }, ...prev]);
  };

  // @TODO : ajouter une route pour voir une propriété individuelle
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage properties={properties[0]} />} />
        <Route
          path="/add"
          element={<PropertyForm onAddProperty={handleAddProperty} />}
        />
        <Route
          path="/details/:id"
          element={<Details properties={properties[0]} />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {/* <Footer /> */}
    </>
  );
}

export default App;
