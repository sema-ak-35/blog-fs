import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/auth-context";
import PageLoader from "../loader/page-loader";

const Protected = () => {
  // auth contexten kullanıcı verilerini al
  const { loading, user } = useAuth();

  // yükleme devam ediyorsa loader bas ekrana
  if (loading) return <PageLoader />;

  // user yoksa ana ssayfaya yönlendir
  if (!user) return <Navigate to="/" />;

  return (
    // alt route un içeriğini ekrana bas
    <Outlet />
  );
};

export default Protected;
