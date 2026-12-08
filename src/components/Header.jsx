import bgShadow from "../assets/images/bg-shadow.png";
import banner from "../assets/images/banner-main.png";

export default function Header() {
  return (
    <section
      className="m-4 flex min-h-100 flex-col items-center justify-center gap-4 rounded-2xl bg-[#030712] bg-cover bg-center bg-no-repeat px-4 py-10 text-center text-white"
      style={{ backgroundImage: `url(${bgShadow})` }}
    >
      <img className="w-30" src={banner} alt="Cricket banner logo" />
      <h1 className="text-3xl font-bold">
        Assemble Your Ultimate Dream 11 Cricket Team
      </h1>
      <p className="text-lg text-gray-400">Beyond Boundaries Beyond Limits</p>
      <div className="border-2 border-lime-300 rounded-lg p-0.5">
        <button className="cursor-pointer rounded-lg bg-lime-300 px-5 py-2 font-bold text-black">
          Claim Free Credit
        </button>
      </div>
    </section>
  );
}
