export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <>
      <footer className="footer lg:footer-horizontal mb-5  p-6 sm:p-10 mt-10 bg-[#0E111F] text-white rounded">
        <nav>
          <h6 className="footer-title">Services</h6>
          <a className="link link-hover">Branding</a>
          <a className="link link-hover">Design</a>
          <a className="link link-hover">Marketing</a>
          <a className="link link-hover">Advertisement</a>
        </nav>
        <nav>
          <h6 className="footer-title">Company</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Jobs</a>
          <a className="link link-hover">Press kit</a>
        </nav>
        <nav>
          <h6 className="footer-title">Legal</h6>
          <a className="link link-hover">Terms of use</a>
          <a className="link link-hover">Privacy policy</a>
          <a className="link link-hover">Cookie policy</a>
        </nav>
        <form onSubmit={(e) => e.preventDefault()}>
          <h6 className="footer-title">Newsletter</h6>
          <fieldset className="w-full sm:w-80">
            <label htmlFor="footer-email">Enter your email address</label>
            <div className="join w-full">
              <input
                type="email"
                id="footer-email"
                required
                placeholder="username@site.com"
                className="input join-item w-full border-gray-300 focus:border-gray-500 focus:outline-none mr-2"
              />
              <button
                type="submit"
                className="btn join-item border-none bg-[#E7FE29] text-black hover:brightness-95"
              >
                Subscribe
              </button>
            </div>
          </fieldset>
        </form>
      </footer>
      <p className="text-center text-sm pb-5">
        © {year} All rights reserved.
      </p>
    </>
  );
}
