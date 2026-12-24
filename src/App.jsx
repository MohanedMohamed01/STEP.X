import Footer from "./Componant/Footer/Footer"
import Layout from "./Componant/Layaout/Layout"
import Navbar from "./Componant/Navbar/Navbar"
import Home from "./Componant/Home/Home"
import { createBrowserRouter,RouterProvider } from "react-router-dom"
import Products from "./Componant/Products/Products"
import ProductDetails from "./Componant/Product/Product"
import Product from "./Componant/Product/Product";
import NotFound from "./Componant/NotFound/NotFound"
import Login from "./Componant/Login/Login";
import Register from "./Componant/Register/Register";



function App() {

  let pathes = createBrowserRouter([
    {path: "", element: <Layout/>, children: [
    {index:true, element: <Home/>},
    {path: "Products", element: <Products/>},
    {path:"Products/:id", element: <Product/>}
    ]},
    {path: "/Login", element: <Login/>},
    {path: "/Register", element: <Register/>},
    {path:"*", element: <NotFound/>}
  ])

  return (
    <>

  <RouterProvider router={pathes}></RouterProvider>
  
     </>
  )
}

export default App
