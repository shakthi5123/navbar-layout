import { useState } from "react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">BrandX</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-medium">

          {/* Mega Menu Trigger */}
          <li
            className="relative cursor-pointer"
            onMouseEnter={() => setMegaMenuOpen(true)}
            onMouseLeave={() => setMegaMenuOpen(false)}
          >
            <span className="flex items-center gap-1 hover:text-blue-600">
              Products ▼
            </span>

            {/* Mega Menu */}
            {megaMenuOpen && (
              <div className="absolute left-0 w-[600px] bg-white shadow-lg border-t p-6 grid grid-cols-3 gap-6 animate-fadeIn">
                <MegaMenuColumn
                  title="Phones"
                  items={["iPhone Series", "Galaxy S Series", "Pixel Phones"]}
                />
                <MegaMenuColumn
                  title="Laptops"
                  items={["MacBook", "Surface", "Gaming Laptops"]}
                />
                <MegaMenuColumn
                  title="Accessories"
                  items={["Smart Watches", "Headphones", "Chargers"]}
                />
              </div>
            )}
          </li>

          <li className="hover:text-blue-600 cursor-pointer">Pricing</li>
          <li className="hover:text-blue-600 cursor-pointer">Blog</li>
          <li className="hover:text-blue-600 cursor-pointer">Contact</li>
        </ul>

        {/* Right Side */}
        <div className="hidden md:flex">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md">
            Login
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Sidebar */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white shadow-md p-6 space-y-4 animate-slideDown">
          <p className="cursor-pointer">Products</p>
          <p className="cursor-pointer">Pricing</p>
          <p className="cursor-pointer">Blog</p>
          <p className="cursor-pointer">Contact</p>
        </div>
      )}
    </nav>
  );
}

/* Reusable Mega Menu Column Component */
function MegaMenuColumn({ title, items }) {
  return (
    <div>
      <h4 className="font-semibold mb-2">{title}</h4>
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item} className="cursor-pointer hover:text-blue-600">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

