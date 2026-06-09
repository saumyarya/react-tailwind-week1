function Newsletter() {
  return (
    <section id="newsletter" className="bg-linear-to-br from-blue-500 to-slate-900 text-white py-20 px-6">
      <div className="max-w-5xl mx-auto text-center">

        <header className="mb-10">
          <h2 className="text-4xl font-bold mb-4">
            Stay in the Loop
          </h2>

          <p className="text-gray-300 max-w-2xl mx-auto">
            Subscribe to our newsletter and get exclusive deals,
            new arrivals, and shopping tips delivered straight
            to your inbox.
          </p>
        </header>

        <form className="grid grid-cols-1 md:grid-cols-4 gap-4">

          <input
            type="text"
            placeholder="Your Name"
            className="bg-white text-black rounded-lg px-4 py-3 outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="bg-white text-black rounded-lg px-4 py-3 outline-none"
          />

          <select className="bg-white text-black rounded-lg px-4 py-3 outline-none">

            <option>Interested in...</option>
            <option>Electronics</option>
            <option>Fashion</option>
            <option>Sports</option>
            <option>Home & Garden</option>
            <option>Everything!</option>

          </select>

          <button
            type="submit"
            className="bg-yellow-400 text-slate-900 font-semibold rounded-lg px-6 py-3 hover:bg-yellow-500 transition"
          >
            Subscribe
          </button>

        </form>

        <footer className="mt-6">
          <p className="text-sm text-gray-400">
            No spam, ever. Unsubscribe anytime.
          </p>
        </footer>

      </div>
    </section>
  );
}

export default Newsletter;