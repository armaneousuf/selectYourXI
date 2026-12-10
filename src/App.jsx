import { Suspense, useState } from "react";
import "./App.css";
import AvailablePlayers from "./components/AvailablePlayers";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
const fetchPlayers = async () => {
  const response = await fetch("/players.json");
  return response.json();
};

const playersPromise = fetchPlayers();

function App() {
  const [coins, setCoins] = useState(10000);
  const [selectedPlayers, setSelectedPlayers] = useState([]);

  const handleChoosePlayer = (player) => {
    if (player.price > coins) {
      return alert("You don't have sufficient coins");
    }
    setSelectedPlayers((prev) => [...prev, player]);
    setCoins((prev) => prev - player.price);
  };

  const handleRemovePlayers = (player) => {
    setSelectedPlayers((prev) => prev.filter((selected) => selected.id !== player.id));
    setCoins((prev) => prev + player.price)
  };

  return (
    <main className="max-w-300 mx-auto">
      <Navbar coins={coins} />
      <Header />
      <Suspense
        fallback={<span className="loading loading-ring loading-xl"></span>}
      >
        <AvailablePlayers
          playersPromise={playersPromise}
          selectedPlayers={selectedPlayers}
          handleChoosePlayer={handleChoosePlayer}
          handleRemovePlayers={handleRemovePlayers}
        />
      </Suspense>
    </main>
  );
}

export default App;
