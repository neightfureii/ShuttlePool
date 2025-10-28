import React, { useState } from "react";
import { ChevronDown, Filter, Search, Heart, ShoppingCart } from "lucide-react";

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSort, setSelectedSort] = useState("featured");
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [showFilters, setShowFilters] = useState(true);

  const categories = ["All", "Men's", "Women's", "Accessories", "New Arrivals"];
  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
  const colors = [
    { name: "Black", hex: "#000000" },
    { name: "White", hex: "#FFFFFF" },
    { name: "Gray", hex: "#9CA3AF" },
    { name: "Orange", hex: "#EA580C" },
    { name: "Blue", hex: "#3B82F6" },
    { name: "Red", hex: "#EF4444" }
  ];

  const products = [
    {
      id: 1,
      name: "Performance Running Shirt",
      category: "Men's",
      price: 79.99,
      image: "from-blue-400 to-blue-600",
      tag: "New"
    },
    {
      id: 2,
      name: "Compression Leggings",
      category: "Women's",
      price: 89.99,
      image: "from-purple-400 to-purple-600",
      tag: "Best Seller"
    },
    {
      id: 3,
      name: "Training Shorts",
      category: "Men's",
      price: 59.99,
      image: "from-green-400 to-green-600",
      tag: null
    },
    {
      id: 4,
      name: "Sports Bra",
      category: "Women's",
      price: 49.99,
      image: "from-pink-400 to-pink-600",
      tag: "New"
    },
    {
      id: 5,
      name: "Gym Bag",
      category: "Accessories",
      price: 69.99,
      image: "from-gray-600 to-gray-800",
      tag: null
    },
    {
      id: 6,
      name: "Athletic Socks (3-Pack)",
      category: "Accessories",
      price: 24.99,
      image: "from-orange-400 to-orange-600",
      tag: "Best Seller"
    },
    {
      id: 7,
      name: "Hooded Jacket",
      category: "Men's",
      price: 129.99,
      image: "from-indigo-400 to-indigo-600",
      tag: "New"
    },
    {
      id: 8,
      name: "Yoga Pants",
      category: "Women's",
      price: 79.99,
      image: "from-teal-400 to-teal-600",
      tag: null
    },
    {
      id: 9,
      name: "Tank Top",
      category: "Women's",
      price: 39.99,
      image: "from-rose-400 to-rose-600",
      tag: "Best Seller"
    },
    {
      id: 10,
      name: "Training Gloves",
      category: "Accessories",
      price: 34.99,
      image: "from-slate-400 to-slate-600",
      tag: null
    },
    {
      id: 11,
      name: "Performance Polo",
      category: "Men's",
      price: 94.99,
      image: "from-cyan-400 to-cyan-600",
      tag: "New"
    },
    {
      id: 12,
      name: "Windbreaker",
      category: "Women's",
      price: 119.99,
      image: "from-amber-400 to-amber-600",
      tag: null
    }
  ];

  const filteredProducts = products.filter(product => 
    selectedCategory === "All" || product.category === selectedCategory
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="px-4 md:px-8 lg:px-16 py-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            Shop Our Products
          </h1>
          <p className="text-gray-600">
            Discover our complete collection of premium athletic wear
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="px-4 md:px-8 lg:px-16 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-12 pr-4 py-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="flex gap-3 w-full md:w-auto">
              {/* Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-6 py-3 border rounded-full hover:bg-gray-50 transition"
              >
                <Filter size={20} />
                Filters
              </button>

              {/* Sort */}
              <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
                className="px-6 py-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500 appearance-none bg-white cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 md:px-8 lg:px-16 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          {showFilters && (
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="bg-white rounded-xl p-6 sticky top-28">
                {/* Categories */}
                <div className="mb-8">
                  <h3 className="font-semibold text-lg mb-4">Categories</h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`w-full text-left px-4 py-2 rounded-lg transition ${
                          selectedCategory === category
                            ? "bg-orange-600 text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-8">
                  <h3 className="font-semibold text-lg mb-4">Price Range</h3>
                  <div className="space-y-3">
                    <input
                      type="range"
                      min="0"
                      max="200"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>${priceRange[0]}</span>
                      <span>${priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Sizes */}
                <div className="mb-8">
                  <h3 className="font-semibold text-lg mb-4">Size</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {sizes.map((size) => (
                      <button
                        key={size}
                        className="px-3 py-2 border rounded-lg hover:border-orange-600 hover:text-orange-600 transition text-sm"
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Colors */}
                <div>
                  <h3 className="font-semibold text-lg mb-4">Color</h3>
                  <div className="grid grid-cols-4 gap-3">
                    {colors.map((color) => (
                      <button
                        key={color.name}
                        className="w-10 h-10 rounded-full border-2 hover:border-orange-600 transition"
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-gray-600">
                Showing {filteredProducts.length} products
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group bg-white rounded-xl overflow-hidden hover:shadow-xl transition">
                  {/* Product Image */}
                  <div className="relative h-80 overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${product.image}`} />
                    
                    {/* Tag */}
                    {product.tag && (
                      <div className="absolute top-4 left-4 bg-orange-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        {product.tag}
                      </div>
                    )}

                    {/* Quick Actions */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition">
                      <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-orange-600 hover:text-white transition">
                        <Heart size={18} />
                      </button>
                    </div>

                    {/* Quick View Overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                      <button className="px-6 py-3 bg-white text-black rounded-full font-semibold hover:bg-orange-600 hover:text-white transition">
                        Quick View
                      </button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <p className="text-xs text-gray-500 mb-1">{product.category}</p>
                    <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold">${product.price}</span>
                      <button className="p-2 bg-black text-white rounded-full hover:bg-orange-600 transition">
                        <ShoppingCart size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="mt-12 text-center">
              <button className="px-8 py-4 bg-black text-white rounded-full font-semibold hover:bg-orange-600 transition">
                Load More Products
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;