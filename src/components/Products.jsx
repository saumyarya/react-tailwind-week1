import ProductCard from "./ProductCard";
import products from "../data/products";

function Products() {
  return (
    <section id="products" className="bg-gray-100 py-16 px-6">

      <div className="max-w-7xl mx-auto">

        <header className="flex flex-col md:flex-row justify-between items-center mb-10">

          <h2 className="text-4xl font-bold text-slate-900">
            Featured Products
          </h2>

          <a
            href="#"
            className="text-blue-500 font-semibold hover:underline mt-3 md:mt-0"
          >
            View All →
          </a>

        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </section>

      </div>

    </section>
  );
}

export default Products;