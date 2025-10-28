import { ChevronRight } from "lucide-react";

const Home = () => {
  return (
    <div>
      <section className="relative overflow-hidden min-h-screen lg:h-screen">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-gray-50" />

        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-48 h-48 md:w-72 md:h-72 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full blur-3xl animate-pulse" />
          <div
            className="absolute bottom-20 right-10 w-64 h-64 md:w-96 md:h-96 bg-gradient-to-br from-orange-300 to-orange-500 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "1s" }}
          />
        </div>

        <div className="relative min-h-screen lg:h-full flex items-center px-4 md:px-8 lg:px-16 py-12 lg:py-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full max-w-7xl mx-auto">
            {/* Text Content */}
            <div className="text-center lg:text-left order-2 lg:order-1">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 md:mb-6 animate-fade-in">
                Premium Athletic{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                  Wear
                </span>
              </h1>
              <p
                className="text-base sm:text-lg text-gray-600 mb-6 md:mb-8 max-w-xl mx-auto lg:mx-0 animate-fade-in"
                style={{ animationDelay: "0.2s" }}
              >
                Engineered for performance. Designed for style. Crafted for
                those who refuse to compromise.
              </p>
              <button
                className="group px-6 sm:px-8 py-3 sm:py-4 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition inline-flex items-center gap-2 animate-fade-in"
                style={{ animationDelay: "0.4s" }}
              >
                Shop New Arrivals
                <ChevronRight
                  size={20}
                  className="group-hover:translate-x-1 transition"
                />
              </button>
            </div>

            {/* Hero Image */}
            <div
              className="relative h-64 sm:h-80 md:h-96 lg:h-full flex items-center justify-center animate-fade-in order-1 lg:order-2"
              style={{ animationDelay: "0.3s" }}
            >
              <div className="relative animate-float w-full max-w-sm lg:max-w-none">
                {/* Placeholder for Athletic Wear Image */}
                <img
                  src="hoodie-nobg.png"
                  alt="Premium Athletic Hoodie"
                  className="w-full h-auto object-contain drop-shadow-2xl"
                />

                {/* Floating accent circles */}
                <div className="absolute -top-4 -left-4 w-16 h-16 sm:w-24 sm:h-24 bg-orange-400 rounded-full opacity-20 animate-pulse" />
                <div
                  className="absolute -bottom-4 -right-4 w-20 h-20 sm:w-32 sm:h-32 bg-orange-600 rounded-full opacity-20 animate-pulse"
                  style={{ animationDelay: "0.5s" }}
                />
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes fade-in {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          .animate-fade-in {
            animation: fade-in 0.8s ease-out forwards;
            opacity: 0;
          }

          @keyframes float {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-20px);
            }
          }

          .animate-float {
            animation: float 4s ease-in-out infinite;
          }
        `}</style>
      </section>

      {/* Featured Collections */}
      <section className="px-4 md:px-8 lg:px-16 py-12 md:py-20">
        <div className="mb-8 md:mb-12 text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 md:mb-4">
            Featured Collections
          </h2>
          <p className="text-gray-600 text-sm md:text-base">
            Explore our curated selection of premium athletic wear
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {["Men's", "Women's", "Accessories"].map((category) => (
            <div
              key={category}
              className="group relative h-64 sm:h-72 md:h-80 rounded-xl overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-700" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition" />
              <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6 text-white">
                <h3 className="text-xl md:text-2xl font-bold mb-2">
                  {category}
                </h3>
                <p className="text-xs md:text-sm text-gray-200 mb-3 md:mb-4">
                  Discover the latest trends
                </p>
                <button className="w-fit px-5 md:px-6 py-2 bg-white text-black rounded-full text-xs md:text-sm font-semibold hover:bg-gray-200 transition">
                  Shop Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="px-4 md:px-8 lg:px-16 py-12 md:py-20 bg-gray-50">
        <div className="mb-8 md:mb-12 text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 md:mb-4">
            Best Sellers
          </h2>
          <p className="text-gray-600 text-sm md:text-base">
            Most loved by our community
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="group bg-white rounded-lg p-3 md:p-0">
              <div className="relative bg-gray-300 rounded-lg h-48 sm:h-56 md:h-64 overflow-hidden mb-3 md:mb-4">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-400 to-gray-500" />
                <div className="absolute top-3 md:top-4 right-3 md:right-4 bg-orange-600 text-white px-2 md:px-3 py-1 rounded-full text-xs font-semibold">
                  New
                </div>
              </div>
              <div className="px-2 md:px-0">
                <h3 className="font-semibold text-base md:text-lg mb-1 md:mb-2">
                  Premium Running Shirt
                </h3>
                <p className="text-gray-600 text-xs md:text-sm mb-2 md:mb-3">
                  Comfortable & breathable
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-base md:text-lg font-bold">$79.99</span>
                  <button className="px-3 sm:px-4 py-1.5 sm:py-2 bg-black text-white rounded-full text-xs sm:text-sm font-medium group-hover:bg-orange-600 transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="px-4 md:px-8 lg:px-16 py-12 md:py-20">
        <div className="bg-gradient-to-r from-black to-gray-900 rounded-xl md:rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">
            Stay Updated
          </h2>
          <p className="text-gray-300 text-sm md:text-base mb-6 md:mb-8 max-w-md mx-auto">
            Get exclusive access to new collections and special offers
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-2.5 md:py-3 rounded-full text-white outline-none focus:ring-2 focus:ring-orange-500 text-sm md:text-base"
            />
            <button className="px-6 md:px-8 py-2.5 md:py-3 bg-orange-600 text-white rounded-full font-semibold hover:bg-orange-700 transition text-sm md:text-base whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
