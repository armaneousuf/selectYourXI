import { Suspense, useState } from "react";
import "./App.css";
import AvailablePlayers from "./components/AvailablePlayers";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import { toast, ToastContainer } from "react-toastify";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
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
      return toast("You don't have sufficient coins");
    }

    if(selectedPlayers.length >= 6) {
      return toast("You can only select 6 players")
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
      <Newsletter />
      <Footer />
      <ToastContainer />
    </main>
  );
}

export default App;
