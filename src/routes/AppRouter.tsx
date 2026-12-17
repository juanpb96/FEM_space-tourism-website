import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routes } from "./routes";

const router = createBrowserRouter(routes, {
  basename: "/FEM_space-tourism-website/",
});

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
