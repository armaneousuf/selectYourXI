import { use } from "react";
import PlayerCard from "./PlayerCard";

export default function AvailablePlayers({ playersPromise }) {
  const players = use(playersPromise);
  return (
    <section className="mt-10">
      <div className="flex items-center justify-between p-2 flex-col">
        <div>
          <p className="text-2xl mb-2">Available Players</p>
        </div>
        <div className="flex gap-1 rounded-2xl border border-gray-300 p-2 text-xl">
          <button className="btn rounded-xl border-none bg-[#E7FE29] px-5 py-2 cursor-pointer">
            Available
          </button>
          <button className="btn rounded-xl px-5 py-2 cursor-pointer border-none bg-orange-100">
            Selected <span>0</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 p-2 md:grid-cols-2 lg:grid-cols-3 border border-gray-50 rounded">
        {players.map((player) => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </div>
    </section>
  );
}
