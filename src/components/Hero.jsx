import { useEffect } from "react";
import { gsap } from "gsap";

function Hero() {
  useEffect(() => {
  gsap.fromTo(
    ".hero-content",
    { opacity: 0, y: 60 },
    { opacity: 1, y: 0, duration: 1 }
  );

  gsap.fromTo(
    ".hero-stat",
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      stagger: 0.2,
      delay: 0.5,
      duration: 0.8,
    }
  );
}, []);

  return (
    <section id="home" className="bg-linear-to-br from-slate-900 to-blue-900 text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">

        <section className="hero-content text-center">

          <span className="inline-block bg-yellow-400 text-slate-900 font-semibold px-4 py-2 rounded-full text-sm mb-6">
            Summer Sale — Up to 60% Off
          </span>

          <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Everything you need,
            <br />
            delivered fast.
          </h2>

          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10">
            Shop thousands of products at unbeatable prices.
            New arrivals every week.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">

            <button className="bg-yellow-400 text-slate-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition">
              Shop Now
            </button>

            <button className="border-2 border-white px-8 py-3 rounded-lg hover:bg-white hover:text-slate-900 transition">
              View Deals
            </button>

          </div>

        </section>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/20 mt-20 pt-10">

          <article className="hero-stat text-center">
            <h3 className="text-4xl font-bold text-yellow-400">
              50K+
            </h3>

            <p className="text-gray-400 mt-2">
              Products
            </p>
          </article>

          <article className="hero-stat text-center">
            <h3 className="text-4xl font-bold text-yellow-400">
              1M+
            </h3>

            <p className="text-gray-400 mt-2">
              Happy Customers
            </p>
          </article>

          <article className="hero-stat text-center">
            <h3 className="text-4xl font-bold text-yellow-400">
              4.8
            </h3>

            <p className="text-gray-400 mt-2">
              Avg Rating
            </p>
          </article>

          <article className="hero-stat text-center">
            <h3 className="text-4xl font-bold text-yellow-400">
              24/7
            </h3>

            <p className="text-gray-400 mt-2">
              Support
            </p>
          </article>

        </section>

      </div>
    </section>
  );
}

export default Hero;