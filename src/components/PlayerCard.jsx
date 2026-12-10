import ProfileIcon from "../assets/svgs/ProfileIcon";
import Flag from "../assets/svgs/Flag";
export default function PlayerCard({
  player,
  handleChoosePlayer,
  selectedPlayers,
}) {
  return (
    <div>
      <div className="p-1.5 mt-2  shadow rounded-xl">
        <div>
          <img
            className="h-48 w-full rounded-xl object-cover"
            src={player.image}
            alt="alt image"
          />
        </div>
        <div>
          <p className="flex items-center gap-3 mt-2">
            <ProfileIcon className="size-5 shrink-0" />
            <span>{player.name}</span>
          </p>

          <div className="flex items-center justify-between mt-3 border-b-2 border-gray-100">
            <p className="flex gap-2">
              <Flag className="size-5" />
              <span>{player.country}</span>
            </p>
            <p>
              <button>{player.role}</button>
            </p>
          </div>
          <div className="mt-2">
            <div className="flex items-center justify-between">
              <p>Rating: </p>
              <p className="font-bold">{player.rating}</p>
            </div>
            <div className="flex justify-between mt-2">
              <p>{player.battingStyle}</p>
              <p className="text-gray-400">{player.bowlingStyle}</p>
            </div>
            <div className="flex justify-between items-center mt-2">
              <p>${player.price}</p>
              <button
                onClick={() => handleChoosePlayer(player)}
                disabled={selectedPlayers}
                className="cursor-pointer rounded-xl border border-gray-300 px-3 py-1 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {selectedPlayers ? "Selected" : "Choose player"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
