import features from "../data/features";

function Features() {
  return (
    <section id="features" className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Why Shop with ShopEasy?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-gray-50 border border-gray-200 rounded-xl p-8 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-5xl mb-5">
                {feature.icon}
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {feature.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Features;