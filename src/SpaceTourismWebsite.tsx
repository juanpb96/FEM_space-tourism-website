import { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Header } from "./components/Header/Header";
import { useDocumentTitle } from "./hooks/useDocumentTitle";
import { useRouteChangeFocus } from "./hooks/useRouteChangeFocus";
import "./styles/main.scss";

export const SpaceTourismWebsite = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useDocumentTitle();
  useRouteChangeFocus();

  useEffect(() => {
    if (location.pathname === "/") {
      navigate("/home");
    }
  }, [location.pathname, navigate]);

  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <Outlet />
    </MotionConfig>
  );
};
