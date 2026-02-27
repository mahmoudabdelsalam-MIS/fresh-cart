import React, { useContext, useEffect, useState } from "react";
import { Table } from "flowbite-react";
import { Button } from "flowbite-react";

import classes from "./cart.module.css";
import { CartContext } from "../../context/CartContext";
import { AuthContext } from "../../context/authContext";
import ProductDetails from "../ProductDetails/ProductDetails";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Cart() {
  const { cartDetails, removeFromCart, updateCart, clearCart } = useContext(CartContext);

  async function removeProductFromCart(productId) {
    const res = await removeFromCart(productId);
    if (res.status === "success") {
      toast.success("product count updated suuceffly");
    } else {
      toast.dark("faild to update");
    }
  }
  

  async function updateQuantity(productId, count) {
    const res = await updateCart(productId, count);
    if (res.status === "success") {
      toast.success("product removed suuceffly");
    } else {
      toast.dark("faild to remove");
    }
  }

  useEffect(() => {
    document.title = 'cart page'
  } , [])

  return (
    <div>
      <>
        <section className="py-20">
          <div className="container mx-auto px-3">
            <h2 className="text-3xl font-semibold">cart</h2>

            {cartDetails && cartDetails.products.length > 0 ? (//لو ف منتجات ف الكارت
              <div className="space-y-4">
                <button
                  onClick={clearCart}
                  type="button"
                  className="text-white bg-red-600 hover:bg-red-700 focus:ring-4 focus:ring-red-300 shadow-sm font-medium rounded-lg text-sm px-4 py-2.5 focus:outline-none"
                >
                  <i className="fa-solid fa-trash"></i>
                </button>
                <div className="flex justify-end">
                  <h3 className="text-lg">
                    total proce :
                    <span className="text-green-500">
                      {cartDetails.totalCartPrice}
                    </span>
                  </h3>
                </div>
                <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
                  <table className="w-full text-sm text-left rtl:text-right text-body">
                    <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
                      <tr>
                        <th scope="col" className="px-16 py-3">
                          <span className="sr-only">Image</span>
                        </th>
                        <th scope="col" className="px-6 py-3 font-medium">
                          Product
                        </th>
                        <th scope="col" className="px-6 py-3 font-medium">
                          Qty
                        </th>
                        <th scope="col" className="px-6 py-3 font-medium">
                          Price
                        </th>
                        <th scope="col" className="px-6 py-3 font-medium">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartDetails.products.map((product) => (
                        <tr
                          key={product.id}
                          className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium"
                        >
                          <td className="p-4">
                            <img
                              src={product.product.imageCover}
                              className="w-16 md:w-24 max-w-full max-h-full"
                              alt={product.product.title}
                            />
                          </td>
                          <td className="px-6 py-4 font-semibold text-heading">
                            {product.product.title}
                          </td>
                          <td className="px-6 py-4">
                            <form className="max-w-xs mx-auto">
                              <label
                                htmlFor="counter-input-1"
                                className="sr-only"
                              >
                                Choose quantity:
                              </label>
                              <div className="relative flex items-center">
                                <button
                                  onClick={() =>
                                    updateQuantity(
                                      product.product.id,
                                      product.count - 1
                                    )
                                  }
                                  type="button"
                                  id="decrement-button-1"
                                  data-input-counter-decrement="counter-input-1"
                                  className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6"
                                >
                                  <svg
                                    className="w-3 h-3 text-heading"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      stroke="currentColor"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth="2"
                                      d="M5 12h14"
                                    />
                                  </svg>
                                </button>
                                <span>{product.count}</span>
                                <button
                                  onClick={() =>
                                    updateQuantity(
                                      product.product.id,
                                      product.count + 1
                                    )
                                  }
                                  type="button"
                                  id="increment-button-1"
                                  data-input-counter-increment="counter-input-1"
                                  className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6"
                                >
                                  <svg
                                    className="w-3 h-3 text-heading"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      stroke="currentColor"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth="2"
                                      d="M5 12h14m-7 7V5"
                                    />
                                  </svg>
                                </button>
                              </div>
                            </form>
                          </td>
                          <td className="px-6 py-4 font-semibold text-heading">
                            ${product.price * product.count} EGP
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() =>
                                removeProductFromCart(product.product.id)
                              }
                              href="#"
                              className="font-medium text-fg-danger hover:underline"
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <Link
                  className="bg-green-600 block text-center text-white px-4 py-2 rounded  hover:bg-green-700 w-40 m-auto mt-2"
                  to="/checkout"
                >
                  CheckOut
                </Link>
              </div>
            ) : (//لو مفيش منتجات ف الكارت
              <div
                className="p-4 mb-4 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
                role="alert"
              >
                <span className="font-medium">Danger alert!</span> Thare no
                items in cart , you can start shopping from{" "}
                <Link to={"/"}>here</Link>
              </div>
            )}
          </div>
        </section>
      </>
    </div>
  );
}
