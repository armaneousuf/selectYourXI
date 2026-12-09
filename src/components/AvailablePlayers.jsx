import { use } from "react";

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
        <div className="card grid grid-cols-3 gap-2">
        <div className="cards">1</div>
        <div className="cards">2</div>
        <div className="cards">3</div>
        <div className="cards">4</div>
        <div className="cards">5</div>
        <div className="cards">6</div>
        <div className="cards">7</div>
        <div className="cards">8</div>
        <div className="cards">9</div>
        <div className="cards">10</div>
        <div className="cards">11</div>
        <div className="cards">12</div>
        </div>
      </div>
    </section>
  );
}
