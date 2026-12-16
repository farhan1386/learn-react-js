import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import homeRoutes from "../../features/Home/routes.jsx";
import weekRoutes from "../../features/Weeks/routes.jsx";

const AppRoutes = () => {
  const { pathname, search, hash } = useLocation();
  const combinedRoutes = [...homeRoutes, ...weekRoutes];

  if (pathname !== pathname.toLowerCase()) {
    return <Navigate to={`${pathname.toLowerCase()}${search}${hash}`} replace />;
  }

  return (
    <Routes>
      {combinedRoutes.map((route) => (
        <Route key={route.path} path={route.path} element={route.element} />
      ))}
      <Route
        path="*"
        element={
          <div style={{ padding: 40, fontFamily: "monospace" }}>
            <h3>Unmatched URL: {pathname}</h3>
            <p>Loaded routes: {JSON.stringify(combinedRoutes.map((r) => r.path))}</p>
          </div>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
