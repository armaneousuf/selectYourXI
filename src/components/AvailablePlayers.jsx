import { use, useState } from "react";
import PlayerCard from "./PlayerCard";

export default function AvailablePlayers({
  playersPromise,
  selectedPlayers,
  handleChoosePlayer,
}) {
  const [activeTab, setActiveTab] = useState("available");
  const players = use(playersPromise);
  return (
    <section className="mt-10">
      <div className="flex items-center justify-between p-2 flex-col">
        <div>
          <p className="text-2xl mb-2">
            {activeTab === "available"
              ? "Available Players"
              : "Selected Players"}{" "}
            {activeTab === "selected" && (
              <span>{selectedPlayers.length}/6</span>
            )}
          </p>
        </div>
        <div className="flex gap-3 rounded-2xl border border-gray-300 p-2 text-xl">
          <button
            onClick={() => setActiveTab("available")}
            className={`btn rounded-xl border-none px-5 py-2 cursor-pointer ${activeTab === "available" ? "bg-[#E7FE29]" : "bg-gray-200"} `}
          >
            Available
          </button>
          <button
            onClick={() => setActiveTab("selected")}
            className={`btn rounded-xl border-none px-5 py-2 cursor-pointer ${activeTab === "selected" ? "bg-[#E7FE29]" : "bg-gray-200"} `}
          >
            Selected <span>{selectedPlayers.length}</span>
          </button>
        </div>
      </div>

      {activeTab === "available" && (
        <div className="grid grid-cols-1 gap-4 p-2 md:grid-cols-2 lg:grid-cols-3 border border-gray-50 rounded">
          {players.map((player) => (
            <PlayerCard
              key={player.id}
              player={player}
              handleChoosePlayer={handleChoosePlayer}
              selectedPlayers={selectedPlayers.some((id) => id === player.id)}
            />
          ))}
        </div>
      )}

      {activeTab === "selected" && (
        <div>
          <div>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fugit,
            sapiente.
          </div>
          <div>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cumque,
            debitis.
          </div>
          <div>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eligendi,
            cumque.
          </div>
          <div>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut, sint!
          </div>
          <div>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fugit,
            sapiente.
          </div>
          <div>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cumque,
            debitis.
          </div>
          <div>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eligendi,
            cumque.
          </div>
          <div>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut, sint!
          </div>
          <div>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fugit,
            sapiente.
          </div>
          <div>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cumque,
            debitis.
          </div>
          <div>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eligendi,
            cumque.
          </div>
          <div>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut, sint!
          </div>
          <div>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fugit,
            sapiente.
          </div>
          <div>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cumque,
            debitis.
          </div>
          <div>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eligendi,
            cumque.
          </div>
          <div>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut, sint!
          </div>
        </div>
      )}
    </section>
  );
}
