import React from "react";
import menu from "../assets/icon-menu.svg";
import logo from "../assets/logo.svg";
import cart from "../assets/icon-cart.svg";
import avatar from "../assets/image-avatar.png";
import product1 from "../assets/image-product-1.jpg";
import iconClose from "../assets/icon-close.svg";
import iconDelete from "../assets/icon-delete.svg";

const Nav = ({ cartItem, cost, setCartItem }) => {
  const [isCartOpen, setIsCartOpen] = React.useState(false);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [checkout, setCheckout] = React.useState(false);

  const navLinks = ["Collections", "Men", "Women", "About", "Contact"];

  return (
    <div className="relative w-full max-w-7xl mx-auto flex items-center justify-between px-6 md:px-8 py-6 md:py-8 md:border-b border-gray-200">
      {/* LEFT */}
      <div className="flex items-center gap-4 md:gap-12">
        <img
          className="md:hidden cursor-pointer"
          src={menu}
          alt="Menu"
          onClick={() => setIsMenuOpen(true)}
        />

        <img src={logo} alt="Logo" className="cursor-pointer" />

        <ul className="hidden md:flex items-center gap-8 text-gray-500">
          {navLinks.map((link) => (
            <li
              key={link}
              className="
                relative cursor-pointer py-2
                text-gray-500 hover:text-black
                after:content-[''] after:absolute after:left-0 after:-bottom-9
                after:h-0.5 after:w-full after:bg-orange-500
                after:opacity-0 after:transition-opacity after:duration-500
                hover:after:opacity-100
              "
            >
              {link}
            </li>
          ))}
        </ul>
      </div>

      {/* MOBILE OVERLAY + SIDEBAR */}
      <div
        className={`fixed inset-0 bg-black/50 z-50 md:hidden transition-opacity duration-300
        ${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      >
        <div
          className={`
            absolute left-0 top-0 bottom-0 bg-white
            flex flex-col gap-8 p-6 overflow-hidden
            transition-all duration-300 ease-in-out
            ${isMenuOpen ? "w-80 md:w-96" : "w-0"}
          `}
        >
          <div
            className={`transition-opacity duration-200 ${
              isMenuOpen ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={iconClose}
              alt="close"
              className="w-4 h-4 mt-2 cursor-pointer"
              onClick={() => setIsMenuOpen(false)}
            />

            <ul className="flex flex-col gap-5 text-lg font-bold text-black whitespace-nowrap mt-6">
              {navLinks.map((link) => (
                <li key={link} className="cursor-pointer">
                  {link}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-6 md:gap-8">
        <div
          className="relative cursor-pointer"
          onClick={() => setIsCartOpen(!isCartOpen)}
        >
          <img
            className={`w-6 h-6 active:inset-0 bg-amber-50 ${isCartOpen ? "opacity-100" : "opacity-80"}`}
            src={cart}
            alt="Cart"
          />

          {cartItem > 0 && (
            <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              {cartItem}
            </span>
          )}
        </div>

        <img
          className="w-8 h-8 md:w-12 md:h-12 rounded-full cursor-pointer hover:ring-2 hover:ring-orange-500 transition-all"
          src={avatar}
          alt="Avatar"
          onClick={() => setCheckout(!checkout)}
        />
      </div>

      {/* CART */}
      {isCartOpen && (
        <div
          className={`
            absolute top-24 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-0
            w-[95%] max-w-sm bg-white rounded-xl shadow-2xl border border-gray-100 p-6 z-40
        `}
        >
          <p className="font-bold text-black border-b border-gray-200 pb-5">
            Cart
          </p>

          {cartItem > 0 ? (
            <div className="mt-6 cursor-pointer">
              <div className="flex items-center gap-4">
                <img
                  className="w-12 h-12 rounded object-cover"
                  src={product1}
                  alt="Product"
                />
                <div className="flex-1 text-sm text-gray-500">
                  <p className="truncate max-w-50">
                    Autumn Limited Edition Sneakers
                  </p>

                  <p className="mt-1">
                    $125.00 x {cartItem}
                    <span className="font-bold text-black ml-2">
                      ${cost}.00
                    </span>
                  </p>
                </div>
                <button onClick={() => setCartItem(0)}>
                  <img src={iconDelete} alt="Delete" className="mr-8" />
                </button>{" "}
              </div>
              <div></div>
              {checkout && (
                <div className="mt-6">
                  <button className="bg-orange text-white py-3 px-4 rounded-lg font-bold hover:opacity-80 cursor-pointer mb-3 w-full">
                    Checkout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center min-h-40">
              <p className="text-sm font-bold text-gray-500">
                Your cart is empty.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Nav;
