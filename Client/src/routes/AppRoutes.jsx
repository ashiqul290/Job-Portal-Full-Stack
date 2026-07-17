import { createBrowserRouter } from "react-router";
import RootLayout from "../components/layout/RootLayout";
import Home from "../pages/Home";
import Category from "../pages/Category";
import Article from "../pages/Article";
import Latest from "../pages/Latest";
import Trending from "../pages/Trending";
import Search from "../pages/Search";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Login from "../pages/Login";
import Register from "../pages/Register";
import NotFound from "../pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "category/:slug", Component: Category },
      { path: "article/:slug", Component: Article },
      { path: "latest", Component: Latest },
      { path: "trending", Component: Trending },
      { path: "search", Component: Search },
      { path: "about", Component: About },
      { path: "contact", Component: Contact },
    ],
  },
  { path: "/login", Component: Login },
  { path: "/register", Component: Register },
  { path: "*", Component: NotFound },
]);
