import { Navigate } from "react-router-dom";

export function PrivateRoute({ children }) {
  let username = localStorage.getItem("username");
  let room = localStorage.getItem("room");

  return room !== null && username !== null ? (
    <>{children}</>
  ) : (
    <Navigate to="/" />
  );
}
