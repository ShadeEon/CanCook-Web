import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Layout from "./components/Layout.tsx";
import HomePage from "./pages/HomePage.tsx";
import NotFoundPage from "./pages/NotFoundPage.tsx";
import RecipeDetailPage from "./pages/RecipeDetailPage.tsx";
import RecipesPage from "./pages/RecipesPage.tsx";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ServicesPage from "./pages/ServicesPage";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Layout />,
      children: [
        { index: true, element: <HomePage /> },
        { path: "recipes", element: <RecipesPage /> },
        { path: "about", element: <AboutPage /> },
        { path: "services", element: <ServicesPage /> },
        { path: "contact", element: <ContactPage /> },
        { path: "recipes/:recipeId", element: <RecipeDetailPage /> },
        { path: "*", element: <NotFoundPage /> },
      ],
    },
  ],
  // "/" locally if base is unset, "/CanCook-Web/" with the base in vite.config.ts
  { basename: import.meta.env.BASE_URL },
);

export default function App() {
  return <RouterProvider router={router} />;
}
