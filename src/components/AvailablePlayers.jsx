import { use } from "react";
import AvailablePlayersCards from "./AvailablePlayersCards";

export default function AvailablePlayers({ playersPromise }) {
  const players = use(playersPromise);
  console.log(players);
  return (
    <section className="mt-10">
      <div className="flex items-center justify-between border-2 border-red-500 p-2">
        <div>
          <p className="text-2xl ">Available Players</p>
        </div>
        <div className="text-xl">
          <button>Available</button> {" "}
          <button>
            Selected <span>0</span>
          </button>
        </div>
      </div>

      <div className="border-2 border-teal-700 h-100 mt-5">
        <AvailablePlayersCards />
      </div>
    </section>
  );
}
