import { useEffect, useState } from "react";
import Header from "./components/Header";
import PlantList from "./components/PlantList";
import NewPlantForm from "./components/NewPlantForm";
import Search from "./components/Search";

function App() {
  const [plants, setPlants] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch all plants on load
  useEffect(() => {
    fetch("http://localhost:6001/plants")
      .then((r) => r.json())
      .then((data) => setPlants(data));
  }, []);

  // Add plant
  function handleAddPlant(newPlant) {
    setPlants([...plants, newPlant]);
  }

  // Filter by search
  const filteredPlants = plants.filter((plant) =>
    plant.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Header />

      <div className="app">
        <NewPlantForm onAddPlant={handleAddPlant} />

        <Search search={search} setSearch={setSearch} />

        <PlantList plants={filteredPlants} />
      </div>
    </div>
  );
}

export default App;
