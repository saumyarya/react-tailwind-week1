import categories from "../data/categories";

function Categories() {
  return (
    <section id="categories" className="bg-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
          Shop by Category
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center hover:shadow-lg hover:-translate-y-1 transition duration-300 cursor-pointer"
            >
              <div className="text-5xl mb-3">{category.icon}</div>

              <h3 className="font-semibold text-gray-800">
                {category.name}
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                {category.count}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;