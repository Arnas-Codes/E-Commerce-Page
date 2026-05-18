import React from "react";
import product1 from "../assets/image-product-1.jpg";
import product2 from "../assets/image-product-2.jpg";
import product3 from "../assets/image-product-3.jpg";
import product4 from "../assets/image-product-4.jpg";

import product1T from "../assets/image-product-1-thumbnail.jpg";
import product2T from "../assets/image-product-2-thumbnail.jpg";
import product3T from "../assets/image-product-3-thumbnail.jpg";
import product4T from "../assets/image-product-4-thumbnail.jpg";

import iconCart from "../assets/icon-cart.svg";
import iconMinus from "../assets/icon-minus.svg";
import iconPlus from "../assets/icon-plus.svg";

import nextBtn from "../assets/icon-next.svg";
import previousBtn from "../assets/icon-previous.svg";
import closeBtn from "../assets/icon-close.svg";

const Body = ({ count, setCount, setCart }) => {
  const [activeImage, setActiveImage] = React.useState(0);
  const [open, setOpen] = React.useState(false);

  const linkImage = [product1, product2, product3, product4];
  const linkImageT = [product1T, product2T, product3T, product4T];

  const prev = () => {
    setActiveImage((p) => (p - 1 + linkImage.length) % linkImage.length);
  };

  const next = () => {
    setActiveImage((p) => (p + 1) % linkImage.length);
  };

  return (
    <>
      <div className="flex flex-col md:flex-row items-center justify-center gap-16 md:px-6">
        <section className="w-full md:w-1/2 max-w-md flex flex-col items-center">
          <div className="relative w-full">
            <button
              onClick={prev}
              className="md:hidden absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md cursor-pointer"
            >
              <img src={previousBtn} alt="prev" className="w-3 h-3" />
            </button>

            <img
              onClick={() => setOpen(true)}
              className="w-full rounded-2xl cursor-pointer"
              src={linkImage[activeImage]}
              alt="product"
            />

            <button
              onClick={next}
              className="md:hidden absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md cursor-pointer"
            >
              <img src={nextBtn} alt="next" className="w-3 h-3  " />
            </button>
          </div>

          <div className="hidden md:flex gap-5 mt-4 w-full justify-center">
            {linkImageT.map((image, i) => (
              <img
                key={i}
                onClick={() => setActiveImage(i)}
                src={image}
                className={`w-20 h-20 object-cover rounded-2xl border-2 cursor-pointer transition
                ${
                  activeImage === i
                    ? "border-orange-500 opacity-60"
                    : "border-transparent hover:opacity-60"
                }`}
                alt="thumbnail"
              />
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-5 w-full md:w-1/2 px-4 max-w-md">
          <h2 className="text-sm tracking-widest font-bold text-dark-grayish-blue">
            SNEAKER COMPANY
          </h2>

          <h1 className="text-3xl font-bold">Fall Limited Edition Sneakers</h1>

          <p className="text-dark-grayish-blue leading-7">
            These low-profile sneakers are your perfect casual wear companion.
            Featuring a durable rubber outer sole, they’ll withstand everything
            the weather can offer.
          </p>

          <div className="flex items-center justify-between gap-5">
            <div className="flex items-center gap-5">
              <p className="text-2xl font-bold">$125.00</p>

              <p className="text-sm font-bold bg-very-dark-blue py-0.5 rounded-md px-2.5 text-white">
                50%
              </p>
            </div>

            <p className="text-lg text-dark-grayish-blue line-through pr-8">
              $250.00
            </p>
          </div>

          <div className="flex items-center justify-between px-4 py-3 bg-gray-100 rounded-lg">
            <button
              className="p-2 h-8 w-8 cursor-pointer"
              onClick={() => setCount(Math.max(0, count - 1))}
            >
              <img src={iconMinus} alt="minus" />
            </button>

            <p className="text-md font-bold">{count}</p>

            <button
              className="p-2 h-8 w-8 cursor-pointer"
              onClick={() => setCount(count + 1)}
            >
              <img src={iconPlus} alt="plus" />
            </button>
          </div>

          <button
            onClick={() => setCart()}
            className="flex items-center justify-center gap-2 bg-orange text-black font-bold tracking-wide py-3 rounded-lg cursor-pointer hover:opacity-80"
          >
            <img className="invert brightness-200" src={iconCart} alt="cart" />
            Add to cart
          </button>
        </section>
      </div>

      {open && (
        <>
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/75 z-40"
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="relative w-137.5 flex flex-col items-center">
              <button
                onClick={() => setOpen(false)}
                className="absolute -top-10 right-0"
              >
                <img src={closeBtn} alt="close" className="w-5 invert" />
              </button>

              <button
                onClick={prev}
                className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full flex items-center justify-center cursor-pointer"
              >
                <img src={previousBtn} alt="prev" className="w-4 " />
              </button>

              <img
                src={linkImage[activeImage]}
                alt="product"
                className="w-full rounded-3xl"
              />

              <button
                onClick={next}
                className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full flex items-center justify-center cursor-pointer"
              >
                <img src={nextBtn} alt="next" className="w-4" />
              </button>

              <div className="flex gap-5 mt-8">
                {linkImageT.map((image, i) => (
                  <img
                    key={i}
                    onClick={() => setActiveImage(i)}
                    src={image}
                    className={`w-20 h-20 object-cover rounded-2xl cursor-pointer bg-white
                    ${
                      activeImage === i
                        ? "border-orange-500 opacity-60"
                        : "hover:opacity-60"
                    }`}
                    alt="thumbnail"
                  />
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Body;
