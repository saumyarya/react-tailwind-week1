import reviews from "../data/reviews";

function Reviews() {
  return (
    <section id="reviews" className="bg-gray-100 py-16 px-6">

      <div className="max-w-7xl mx-auto">

        <header className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900">
            What Our Customers Say
          </h2>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {reviews.map((review) => (
            <article
              key={review.id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition"
            >

              <p className="text-yellow-500 text-xl mb-4">
                {review.rating}
              </p>

              <blockquote className="text-gray-600 italic leading-7 mb-6">
                "{review.text}"
              </blockquote>

              <footer>

                <h3 className="font-semibold text-slate-900">
                  {review.name}
                </h3>

                <p className="text-sm text-emerald-600">
                  {review.tag}
                </p>

              </footer>

            </article>
          ))}

        </section>

      </div>

    </section>
  );
}

export default Reviews;