import { Outlet, Navigate, useLocation } from "react-router";

export default function Authentication() {
  const location = useLocation();

  console.log(sessionStorage);

  const auth = sessionStorage.getItem("loggedIn") || false;

  if (!auth)
    return (
      <Navigate
        to="/login"
        state={{
          message: "Please login first to get access dashboard host",
          from: location,
        }}
        replace={true}
      />
    );
  return <Outlet />;
}
