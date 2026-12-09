import ProfileIcon from "../assets/svgs/ProfileIcon";
import Flag from "../assets/svgs/Flag";
export default function AvailablePlayersCards() {
  return (
    <div className="grid grid-cols-1 gap-4 p-2 md:grid-cols-2 lg:grid-cols-3">
      <div className="p-1.5 mt-2 w-70 shadow rounded-xl">
        <div>
          <img
            className="h-48 w-full rounded-xl object-cover"
            src="https://images.unsplash.com/photo-1796475296987-02d3954a5a1e?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="alt image"
          />
        </div>
        <div>
          <p className="flex items-center gap-3 mt-2">
            <ProfileIcon className="size-5 shrink-0" />
            <span>Demo name</span>
          </p>

          <div className="flex items-center justify-between mt-3 border-b-2 border-gray-100">
            <p className="flex gap-2">
              <Flag className="size-5" />
              <span>Country</span>
            </p>
            <p>
              <button>All-rounder</button>
            </p>
          </div>
          <div className="mt-2">
            <p className="font-bold">Rating</p>
            <div className="flex justify-between mt-2">
              <p>Left-Hand-Bat</p>
              <p className="text-gray-400">Left-Hand-Bat</p>
            </div>
            <div className="flex justify-between items-center mt-2">
              <p>Price: $5000</p>
              <button className="cursor-pointer rounded border border-gray-300 px-3 py-1 text-gray-400 hover:bg-gray-50">
                Choose Player
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
