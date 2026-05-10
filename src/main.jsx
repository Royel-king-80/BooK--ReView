import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import Root from "./Components/Root/Root";
import Home from "./Components/Home/Home";
import ListedBooks from "./Components/ListedBooks/ListedBooks";
import BookDetails from "./Components/BookDetails/BookDetails"; // 👈 ADD
import PagesToRead from "./Components/PagesToRead/PagesToRead";
import NotFound from "./Components/NotFound/NotFound";
import About from "./Components/About/About";
import Contact from "./Components/Contact/Contact";

const router = createBrowserRouter([
{
  path: "/",
  element: <Root />,
  children: [
    {
      index: true,
      element: <Home />,
    },
    {
      path: "/listed-books",
      element: <ListedBooks />,
    },
    {
      path: "/book/:id",
      element: <BookDetails />,
    },
    {
      path: "/pages-to-read",
      element: <PagesToRead />,
    },
     {
        path: "*",
        element: <NotFound />,
      },
      {
  path: "/about",
  element: <About />
},
{
  path: "/contact",
  element: <Contact />
}
  ],
}
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
