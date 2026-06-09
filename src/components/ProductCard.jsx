function ProductCard({ product }) {
  return (
    <article className="bg-white rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">

      {product.badge && (
        <span
          className={`absolute mt-4 ml-4 px-3 py-1 rounded-full text-xs font-semibold text-white ${
            product.badge === "Best Seller"
              ? "bg-red-500"
              : product.badge === "New"
              ? "bg-emerald-500"
              : "bg-orange-500"
          }`}
        >
          {product.badge}
        </span>
      )}

      <figure className="p-6 flex justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="h-40 w-40 object-cover rounded-lg"
        />
      </figure>

      <section className="px-6 pb-6">

        <p className="text-yellow-500 text-sm mb-2">
          ★★★★★
          <span className="text-gray-500 ml-2">
            ({product.reviews})
          </span>
        </p>

        <h3 className="text-lg font-semibold text-slate-900 mb-2">
          {product.title}
        </h3>

        <p className="text-gray-500 text-sm mb-4">
          {product.description}
        </p>

        <div className="flex items-center gap-3 mb-5">

          <span className="text-2xl font-bold text-red-500">
            {product.price}
          </span>

          {product.originalPrice && (
            <span className="text-gray-400 line-through">
              {product.originalPrice}
            </span>
          )}

        </div>

        <button className="w-full bg-slate-900 text-white py-3 rounded-lg hover:bg-blue-600 transition">
          Add to Cart
        </button>

      </section>

    </article>
  );
}

export default ProductCard;