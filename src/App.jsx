import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import ReactDOM from "react-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";

import "./App.css";
import Layout from "./components/Layout/Layout";
import Home from "./components/Home/Home";
import Products from "./components/Products/Products";
import Categories from "./components/Categories/Categories";
import Brands from "./components/Brands/Brands";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import Cart from "./components/Cart/Cart";
import Checkout from "./components/Checkout/Checkout";
import AllOrders from "./components/AllOrders/AllOrders";
import BrandDetails from "./components/BrandDetails/BrandDetails";
import Support from "./components/Support/Support";
import Terms from "./components/Terms/Terms";
import Policy from "./components/Policy/Policy";
import ForgetPassword from "./components/ForgetPassword/ForgetPassword";

import WishList from "./components/WishList/WishList";




import NotFound from "./components/NotFound/NotFound";
import Erorr from "./components/Erorr/Erorr";
import CallBack from "./components/CallBack/CallBack";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import AuthContextProvider, { AuthContext } from "./context/authContext";
import Protect from "./components/protect/Protect";
import ProductDetails from "./components/ProductDetails/ProductDetails";
import CartContextProvider from "./context/CartContext";
import WishListContextProvider from "./context/WishListContext";
import { Offline, Online } from "react-detect-offline";

const router = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    errorElement: <Erorr />,
    children: [
      {
        index: true,
        element: (
          <Protect>
            <Home />
          </Protect>
        ),
      },
      {
        path: "categories",
        element: (
          <Protect>
            <Categories />
          </Protect>
        ),
      },
      {
        path: "forgetPassword",
        element: (

            <ForgetPassword />

        ),
      },
      {
        path: "Terms",
        element: (
          
            <Terms />
          
        ),
      },
      {
        path: "Policy",
        element: (
          
            <Policy />
          
        ),
      },
      {
        path: "support",
        element: (
          <Protect>
            <Support />
          </Protect>
        ),
      },
      {
        path: "product-details/:id/:category", //بقولو اللينك هيستقبل معاه الايدي للمنتج و ايدي الكاتيجوري عشان الريليتد برودكت
        element: (
          <Protect>
            <ProductDetails />
          </Protect>
        ),
      },
      {
        path: "brand-details/:id",
        element: (
          <Protect>
            <BrandDetails />
          </Protect>
        ),
      },
      {
        path: "products",
        element: (
          <Protect>
            <Products />
          </Protect>
        ),
      },
      {
        path: "/products/brand/:brandId",
        element: (
          <Protect>
            <Products />
          </Protect>
        ),
      },
      {
        path: "/products/category/:categoryId",
        element: (
          <Protect>
            <Products />
          </Protect>
        ),
      },
      {
        path: "brands",
        element: (
          <Protect>
            <Brands />
          </Protect>
        ),
      },
      
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "cart",
        element: (
          <Protect>
            <Cart />
          </Protect>
        ),
      },
      {
        path: "checkout",
        element: (
          <Protect>
            <Checkout />
          </Protect>
        ),
      },
      {
        path: "allorders",
        element: (
          <Protect>
            <AllOrders />
          </Protect>
        ),
      },
      {
        path: "wishlist",
        element: (
          <Protect>
            <WishList />
          </Protect>
        ),
      },
      {
        path: "callback",
        element: (
          <Protect>
            <CallBack />
          </Protect>
        ),
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

const queryClient = new QueryClient()

function App() {
  return (
    <AuthContextProvider>
      <QueryClientProvider client={queryClient}>
      <CartContextProvider>
        <WishListContextProvider>
        <HelmetProvider>
          {/* <Online>
            <div className="fixed bottom-4 right-4 flex items-center p-4 mb-4 text-sm text-red-700 rounded-lg bg-red-100">
              <svg
                className=" w-4 h-4 me-2 shrink-0 mt-0.5 sm:mt-0"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M10 11h2v5m-2 0h4m-2.592-8.5h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
              <p>
                <span className=" font-medium me-1">Danger alert!</span> Only
                shown when you're online
              </p>
            </div>
          </Online> */}
          <Offline>
            <div className="fixed bottom-4 right-4 flex items-center p-4 mb-4 text-sm text-red-700 rounded-lg bg-red-100">
              <svg
                className=" w-4 h-4 me-2 shrink-0 mt-0.5 sm:mt-0"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M10 11h2v5m-2 0h4m-2.592-8.5h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
              <p>
                <span className=" font-medium me-1">Danger alert!</span> Only
                shown offline (surprise!)
              </p>
            </div>
          </Offline>
          <RouterProvider router={router} />
        </HelmetProvider>
        <ToastContainer position="top-right" autoClose={1500} style={{top:"70px"}}/>
        </WishListContextProvider>
      </CartContextProvider>
      </QueryClientProvider>
    </AuthContextProvider>
  );
}

export default App;
