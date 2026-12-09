import logo from "../assets/images/logo.png";
import Coin from "../assets/svgs/Coins";
import Hamburger from "../assets/svgs/Hamburger";

const links = ["Home", "Fixture", "Teams", "Schedules"];

export default function Navbar() {
  const items = links.map((link) => (
    <li key={link}>
      <a href="#">{link}</a>
    </li>
  ));

  return (
    <nav className="navbar">
      <div className="flex-1">
        <a href="#">
          <img src={logo} alt="Website logo" className="h-10 w-auto shrink-0" />
        </a>
      </div>

      <div className="flex flex-none items-center gap-3">
        <ul className="menu-horizontal hidden gap-6 md:flex">{items}</ul>

        <div className="flex items-center gap-1">
          <span>100000</span> coins
          <Coin />
        </div>

        <div className="dropdown dropdown-end md:hidden">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost"
            aria-label="Open menu"
          >
            <Hamburger className="size-6"/>
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content rounded-box z-10 w-40 p-3 shadow bg-white"
          >
            {items}
          </ul>
        </div>
      </div>
    </nav>
  );
}
