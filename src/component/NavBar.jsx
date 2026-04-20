const NavBar = ({ carts }) => {
  return (
    <div className="w-full border-b bg-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">

        {/* LEFT (Logo) */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-blue-500">
            DigiTools
          </h1>
        </div>

        {/* CENTER (Menu) */}
        <div className="flex-1 hidden md:flex justify-center">
          <ul className="flex gap-8 text-sm font-medium text-gray-700">
            <li className="cursor-pointer hover:text-blue-500">Products</li>
            <li className="cursor-pointer hover:text-blue-500">Features</li>
            <li className="cursor-pointer hover:text-blue-500">Pricing</li>
            <li className="cursor-pointer hover:text-blue-500">Testimonials</li>
            <li className="cursor-pointer hover:text-blue-500">FAQ</li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="flex-1 flex justify-end items-center gap-6">

          {/* Cart */}
          <div className="relative cursor-pointer">
            <img className="w-5 opacity-70" src="/shopping-cart.png" alt="" />
            {carts.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 rounded-full">
                {carts.length}
              </span>
            )}
          </div>

          {/* Login */}
          <p className="text-sm font-medium cursor-pointer hover:text-blue-500">
            Login
          </p>

          {/* Button */}
          <button className="px-5 py-2 text-sm rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md">
            Get Started
          </button>
        </div>

      </div>
    </div>
  );
};
export default NavBar;