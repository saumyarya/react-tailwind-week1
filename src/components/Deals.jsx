function Deals() {
  const deals = [
    {
      id: 1,
      product: "Bluetooth Speaker",
      original: "$59.99",
      sale: "$29.99",
      discount: "50% OFF",
      stock: 30,
    },
    {
      id: 2,
      product: "Laptop Stand",
      original: "$45.00",
      sale: "$22.50",
      discount: "50% OFF",
      stock: 55,
    },
    {
      id: 3,
      product: "Stainless Water Bottle",
      original: "$28.00",
      sale: "$14.99",
      discount: "46% OFF",
      stock: 10,
    },
    {
      id: 4,
      product: "Wireless Mouse",
      original: "$39.99",
      sale: "$19.99",
      discount: "50% OFF",
      stock: 72,
    },
    {
      id: 5,
      product: "Desk Lamp (LED)",
      original: "$34.99",
      sale: "$17.99",
      discount: "49% OFF",
      stock: 20,
    },
  ];

  return (
    <section id="deals" className="bg-slate-900 py-14 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-yellow-400">
            Flash Deals
          </h2>

          <p className="text-red-500 font-semibold mt-3 md:mt-0">
            Ends in: <span className="text-white">04:32:18</span>
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl">

          <table className="w-full bg-slate-800 text-white">

            <thead className="bg-yellow-400 text-black">

              <tr>
                <th className="p-4 text-left">Product</th>
                <th className="p-4 text-left">Original</th>
                <th className="p-4 text-left">Sale</th>
                <th className="p-4 text-left">Discount</th>
                <th className="p-4 text-left">Stock</th>
                <th className="p-4 text-left">Action</th>
              </tr>

            </thead>

            <tbody>

              {deals.map((deal) => (

                <tr
                  key={deal.id}
                  className="border-b border-slate-700 hover:bg-slate-700 transition"
                >
                  <td className="p-4">{deal.product}</td>

                  <td className="p-4 line-through text-gray-400">
                    {deal.original}
                  </td>

                  <td className="p-4 text-yellow-400 font-bold">
                    {deal.sale}
                  </td>

                  <td className="p-4">

                    <span className="bg-red-500 px-3 py-1 rounded text-xs font-semibold">
                      {deal.discount}
                    </span>

                  </td>

                  <td className="p-4">

                    <div className="flex items-center gap-3">

                      <progress
                        value={deal.stock}
                        max="100"
                        className="w-24"
                      />

                      <span>{deal.stock} left</span>

                    </div>

                  </td>

                  <td className="p-4">

                    <button className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-semibold transition">
                      Grab Deal
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>
    </section>
  );
}

export default Deals;