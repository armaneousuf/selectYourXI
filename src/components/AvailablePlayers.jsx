import { use } from "react";

export default function AvailablePlayers({ playersPromise }) {
    const players = use(playersPromise)
    console.log(players)
  return(
    <div>
        Available players
    </div>
  );
}
