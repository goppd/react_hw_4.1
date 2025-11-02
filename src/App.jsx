import { useState } from "react";
import CitySelector from "./components/CitySelector";
import CityCard from "./components/CityCard";
import "./App.css";

function App() {
  const [selectedCity, setSelectedCity] = useState(null);
  return (
    <div className="container">
      <h1>City Cards</h1>
      <CitySelector onCitySelect={setSelectedCity} />
      {selectedCity && <CityCard city={selectedCity} />}
    </div>
  );
}

export default App;
