import { Suspense } from "react";
import "./App.css";
import AvailablePlayers from "./components/AvailablePlayers";
import Navbar from "./components/Navbar";
import SelectedPlayers from "./components/SelectedPlayers";
import Header from "./components/Header";

const fetchPlayers = async () => {
  const response = await fetch("/players.json");
  return response.json();
};

const playersPromise = fetchPlayers();

function App() {
  return (
    <main className="max-w-300 mx-auto">
      <Navbar />
      <Header />
      <Suspense
        fallback={<span className="loading loading-ring loading-xl"></span>}
      >
        <AvailablePlayers playersPromise={playersPromise} />
      </Suspense>
      <SelectedPlayers />
    </main>
  );
}

export default App;
