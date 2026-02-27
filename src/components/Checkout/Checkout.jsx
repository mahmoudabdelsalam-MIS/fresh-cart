import React, { useContext, useState } from "react";
import classes from "./Checkout.module.css";
import { FloatingLabel } from "flowbite-react";
import { Button, Alert } from "flowbite-react";
import { HiInformationCircle } from "react-icons/hi";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { toast } from "react-toastify";

export default function Checkout() {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOnline, setIsOnline] = useState(false);
  const { handelePayment } = useContext(CartContext);
  const initialValues = {
    details: "Adress",
    city: "",
    phone: "Alex",
  };

  async function onSubmit(values) {
    console.log("submit", values);
    const res = await handelePayment(values, isOnline);
    if (res.status === "success") {
      if (isOnline) {
        location.href = res.session.url;
      } else {
        toast.success("success");
        
        setTimeout(() => {
          navigate("/allorders");
        }, 3000);
      }
    } else {
      toast.error("erorrr");
    }
  }

  const formik = useFormik({
    initialValues,
    onSubmit,
  });

  return (
    <div>
      <>
        <section className={`{${classes.Checkout}} py-20`}>
          <div className="container mx-auto px-3 mb-6">
            <div className="max-w-xl mx-auto">
              <h2 className="text-xl font-bold ">Checkout</h2>

              <form onSubmit={formik.handleSubmit}>
                <FloatingLabel
                  type="text"
                  variant="outlined"
                  label="Adress"
                  name="details"
                  value={formik.values.details}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />

                <FloatingLabel
                  type="email"
                  variant="outlined"
                  label="city"
                  name="city"
                  value={formik.values.city}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />

                <FloatingLabel
                  type="tel"
                  variant="outlined"
                  label="Phone"
                  name="phone"
                  value={formik.values.phone}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                <div className="flex items-center mb-4">
                  <input
                    onChange={(e) => setIsOnline(!isOnline)}
                    id="default-checkbox"
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                  />
                  <label
                    htmlFor="default-checkbox"
                    className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                  >
                    Pay online
                  </label>
                </div>
                <Button className="w-full" type="submit" color="green">
                  pay now
                </Button>
              </form>
            </div>
          </div>
        </section>
      </>
    </div>
  );
}
