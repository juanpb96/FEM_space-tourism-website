import { SpaceTourismWebsite } from "../SpaceTourismWebsite";
import { Home } from "../pages/Home";
import { Destination } from "../pages/Destination";
import { Crew } from "../pages/Crew";
import { Technology } from "../pages/Technology";
import { ErrorPage } from "../pages/ErrorPage";

// Routes of the website, shared by the app router and the stories
export const routes = [
  {
    path: "/",
    element: <SpaceTourismWebsite />,
    children: [
      {
        path: "home",
        handle: { title: "Home" },
        element: <Home />,
      },
      {
        path: "destination",
        handle: { title: "Destination" },
        element: <Destination />,
      },
      {
        path: "crew",
        handle: { title: "Crew" },
        element: <Crew />,
      },
      {
        path: "technology",
        handle: { title: "Technology" },
        element: <Technology />,
      },
      {
        path: "*",
        handle: { title: "Page not found" },
        element: <ErrorPage />,
      },
    ],
  },
];
