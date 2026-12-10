import { Fragment } from "react";
import Trash from "../assets/svgs/Delete";

export default function SelectedPlayers({ selectedPlayers }) {
  return (
    <div>
      {selectedPlayers.length === 0
        ? "Select players first"
        : selectedPlayers.map((player) => (
            <Fragment key={player.id}>
              <div className="flex items-center justify-between border-2 border-gray-200 shadow-xs p-2 mt-2">
                <div className="flex items-center gap-2">
                <img
                  className="w-13 h-13 rounded-full object-cover"
                  src={player.image}
                  alt="selected images"
                />
                <div>
                  <div className="font-bold text-xl">{player.name}</div>
                  <div className="text-gray-400 font-medium ">{player.role}</div>
                </div>
              </div>
              <button>
                <Trash className="size-7 cursor-pointer"/>
              </button>
              </div>
            </Fragment>
          ))}
    </div>
  );
}
