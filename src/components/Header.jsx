import { FaHeart, FaShoppingCart, FaUser } from "react-icons/fa";

function Header() {
  return (
    <header className="bg-slate-900 text-white px-6 py-4">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
        
        <section className="text-center lg:text-left">
          <h1 className="text-3xl font-bold text-yellow-400">
            ShopEasy
          </h1>

          <p className="text-sm text-gray-400">
            Your one-stop shop
          </p>
        </section>

        <section className="w-full max-w-xl">
          <form className="flex">
            <input
              type="text"
              placeholder="Search for products..."
              className="flex-1 px-4 py-2 bg-white text-black rounded-l-md outline-none"
            />

            <button
              type="submit"
              className="bg-yellow-400 text-slate-900 px-6 py-2 rounded-r-md font-semibold hover:bg-yellow-500 transition"
            >
              Search
            </button>
          </form>
        </section>

        <section className="flex flex-col items-center lg:items-end gap-3">

          <nav aria-label="Primary Navigation">
            <ul className="flex flex-wrap justify-center gap-5 text-sm">

              <li>
                <a href="#home" className="hover:text-yellow-400 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#products" className="hover:text-yellow-400 transition">
                  Products
                </a>
              </li>

              <li>
                <a href="#deals" className="hover:text-yellow-400 transition">
                  Deals
                </a>
              </li>

              <li>
                <a href="#features" className="hover:text-yellow-400 transition">
                  About
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-yellow-400 transition">
                  Contact
                </a>
              </li>

            </ul>
          </nav>

          <section className="flex gap-5 text-sm">

            <a
              href="#"
              className="flex items-center gap-2 hover:text-yellow-400 transition"
            >
              <FaHeart />
              Wishlist (0)
            </a>

            <a
              href="#"
              className="flex items-center gap-2 text-yellow-400 font-semibold"
            >
              <FaShoppingCart />
              Cart (0)
            </a>

            <a
              href="#"
              className="flex items-center gap-2 hover:text-yellow-400 transition"
            >
              <FaUser />
              Sign In
            </a>

          </section>

        </section>

      </div>
    </header>
  );
}

export default Header;