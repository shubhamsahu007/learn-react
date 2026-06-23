import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import {
  BrowserRouter,
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  Router,
  RouterProvider,
} from "react-router-dom";
import Layout from "./Layout.jsx";
import Home from "./components/Home/Home.jsx";
import About from "./components/About/About.jsx";
import Contact from "./components/Contact/Contact.jsx";
import User from "./components/User/User.jsx";
import Github,{githubInfoLoader} from "./components/Github/Github.jsx";

// there are two ways to render 1.
// const router = createBrowserRouter([
//   {
//     path:'/',
//     element:<Layout/>,
//     children:[
//       {
//         path:'/',
//         element:<Home/>
//       },
//       {
//         path:'/about',
//         element:<About/>
//       }
//     ]
//   }
// ])

// 2nd way ie best and easy way

const router = createBrowserRouter(
  createRoutesFromElements(
    // using createRoutesFromElements we are write your routes with own styles This method came from reactRouter

    <Route path="/" element={<Layout />}>
      <Route path ="/home" element={<Home/>}/>
      <Route path ="/about" element={<About/>}/>
      <Route path ="/contact" element={<Contact/>}/>
      <Route path ="/user/:userid" element={<User/>}/>
      <Route
       loader={githubInfoLoader}
       path ="/github" 
       element={<Github/>}/>
       
    </Route>
  ),
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
