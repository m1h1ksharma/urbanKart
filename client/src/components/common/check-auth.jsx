import { Navigate, useLocation } from "react-router-dom";

function CheckAuth({ isAuthenticated, user, children }) {
  const location = useLocation();

  // If not authenticated and not on login/register => redirect to login
  if (
    !isAuthenticated &&
    !(location.pathname.includes("/login") || location.pathname.includes("/register"))
  ) {
    return <Navigate to="/auth/login" />;
  }

  // If authenticated and trying to go to login/register => redirect based on role
  if (
    isAuthenticated &&
    (location.pathname.includes("/login") || location.pathname.includes("/register"))
  ) {
    if(user?.role === "admin"){
      return <Navigate to="/admin/dashboard" />
     }else{
     return <Navigate to="/shop/home"/>}
  }

  // If authenticated, and admin trying to access shopping pages => redirect to admin
  if (isAuthenticated && user?.role === "admin" && location.pathname.startsWith("/shop")) {
    return <Navigate to="/admin/dashboard" />;
  }

  // If authenticated, and user (non-admin) trying to access admin pages => redirect to unauth page
  if (isAuthenticated && user?.role !== "admin" && location.pathname.startsWith("/admin")) {
    return <Navigate to="/unauth-page" />;
  }

  return <>{children}</>;
}

export default CheckAuth;

