import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import CategoryPage from "./pages/CategoryPage";
import BookDetailsPage from "./pages/BookDetailsPage";
import FavoritesPage from "./pages/FavoritesPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "kategori/:kategori", element: <CategoryPage /> },
      { path: "bok/:id", element: <BookDetailsPage /> },
      { path: "favoritter", element: <FavoritesPage /> },
    ],
  },
], {
  basename: "/gutendex-bokapp",
});

export default router;