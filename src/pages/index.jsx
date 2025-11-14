import { createBrowserRouter } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Blog, { loaderBlogs } from "./Blog";
import NotFound from "./NotFound";
import LayoutPublic from "../layout/LayoutPublic";
import Post, { loaderPost } from "./Post";
import Login from "./Login";
import RequireAuth from "../components/RequireAuth";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LayoutPublic />,
    errorElement: <NotFound />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
      {
        index: true,
        element: (
          <RequireAuth>
            <Home />
          </RequireAuth>
        ),
      },
      {
        path: "/about",
        element: (
          <RequireAuth>
            <About />
          </RequireAuth>
        ),
      },
      {
        path: "/blog",
        element: (
          <RequireAuth>
            <Blog />
          </RequireAuth>
        ),
        loader: loaderBlogs,
      },
      {
        path: "/blog/:id",
        element: (
          <RequireAuth>
            <Post />
          </RequireAuth>
        ),
        loader: loaderPost,
      },
    ],
  },
]);