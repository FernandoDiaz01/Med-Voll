import { Navigate, Outlet } from "react-router-dom"


export const ProtectedRoute = () => {
    const accessToken = sessionStorage.getItem('accessToken');
  
    return accessToken ? <Outlet/> : <Navigate to="/login" />;
}



