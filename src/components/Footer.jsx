function Footer() {
  const quickLinks = [
    "Home",
    "Products",
    "Flash Deals",
    "New Arrivals",
    "Best Sellers",
  ];

  const customerLinks = [
    "My Account",
    "Track My Order",
    "Returns & Refunds",
    "FAQs",
    "Contact Support",
  ];

  const companyLinks = [
    "About Us",
    "Careers",
    "Press",
    "Blog",
    "Affiliate Program",
  ];

  const socialLinks = [
    "Facebook",
    "Twitter",
    "Instagram",
    "YouTube",
  ];

  return (
    <footer id="contact" className="bg-black text-gray-400">

      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

        <div>
          <h3 className="text-2xl font-bold text-white mb-4">
            ShopEasy
          </h3>

          <p className="text-sm leading-7 mb-5">
            Your trusted online marketplace since 2020.
            Quality products, fast delivery and unbeatable prices.
          </p>

          <div className="flex flex-wrap gap-2">

            {socialLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="bg-gray-800 hover:bg-yellow-400 hover:text-black transition px-3 py-1 rounded text-sm"
              >
                {link}
              </a>
            ))}

          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">
            Quick Links
          </h4>

          <ul className="space-y-3">

            {quickLinks.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="hover:text-yellow-400 transition"
                >
                  {item}
                </a>
              </li>
            ))}

          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">
            Customer Service
          </h4>

          <ul className="space-y-3">

            {customerLinks.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="hover:text-yellow-400 transition"
                >
                  {item}
                </a>
              </li>
            ))}

          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">
            Company
          </h4>

          <ul className="space-y-3">

            {companyLinks.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="hover:text-yellow-400 transition"
                >
                  {item}
                </a>
              </li>
            ))}

          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">
            Contact Us
          </h4>

          <div className="space-y-3 text-sm leading-6">
            <p>
              123 Market Street
              <br />
              San Francisco, CA 94105
            </p>

            <p>Phone: (555) 123-4567</p>

            <p>Email: support@shopeasy.com</p>

            <p>Hours: Mon–Fri, 9am–6pm PST</p>
          </div>
        </div>

      </div>

      <div className="border-t border-gray-800">

        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm">
            © 2024 WebdevBootCamp. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-5 text-sm">

            <a href="#" className="hover:text-yellow-400 transition">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-yellow-400 transition">
              Terms of Service
            </a>

            <a href="#" className="hover:text-yellow-400 transition">
              Cookie Policy
            </a>

            <a href="#" className="hover:text-yellow-400 transition">
              Sitemap
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;