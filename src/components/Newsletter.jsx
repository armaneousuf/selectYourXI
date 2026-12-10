import bgShadow from "../assets/images/bg-shadow.png";
export default function Newsletter() {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div
      className="max-w-6xl py-10 px-4 sm:px-6 lg:px-8 lg:py-16 mt-10 rounded bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgShadow})` }}
    >
      <div className="max-w-xl text-center mx-auto">
        <h2 className="mb-5 text-2xl font-bold md:text-3xl md:leading-tight">
          Subscribe to our Newsletter
        </h2>
        <p>Get the latest updates and news right in your inbox!</p>

        <form onSubmit={handleSubmit}>
          <div className="mt-5 lg:mt-8 flex flex-col items-center gap-2 sm:flex-row sm:gap-3">
            <div className="w-full">
              <label htmlFor="newsletter-email" className="sr-only">
                Email
              </label>
              <input
                type="email"
                id="newsletter-email"
                name="email"
                required
                placeholder="Enter your email"
                className="py-2.5 sm:py-3 px-4 block w-full rounded-lg border border-gray-300 sm:text-sm placeholder:text-gray-400 focus:border-gray-500 focus:outline-none disabled:opacity-50 disabled:pointer-events-none"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto whitespace-nowrap py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg bg-[#E7FE29] cursor-pointer hover:brightness-95 disabled:opacity-50 disabled:pointer-events-none"
            >
              Subscribe
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
