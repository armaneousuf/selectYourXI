import { Fragment } from "react";

export default function SelectedPlayers({ selectedPlayers }) {
    console.log(selectedPlayers[0]);
  return (
    <div>
        {selectedPlayers.length === 0 ? "Select players first" : 
        selectedPlayers.map((player) => (
            <Fragment key={player.id}>
                <div className="cards">
                    <div className="flex">
                        <img src={player.image} alt="" />
                        <p>{player.name}</p>
                        <p>{player.role}</p>
                    </div>
                    <button>delete</button>
                </div>
            </Fragment>
        ))
        }
    </div>
)
}
