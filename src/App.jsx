import "./App.css";
import AvailablePlayers from "./components/AvailablePlayers";
import Navbar from "./components/Navbar";
import SelectedPlayers from "./components/SelectedPlayers";



function App() {
  return (
    <main className="max-w-300 mx-auto">
      <Navbar />
      <AvailablePlayers />
      <SelectedPlayers />
    </main>
  );
}

export default App;
