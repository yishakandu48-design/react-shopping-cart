import { Outlet } from "react-router";
import NavBar from "./NavBar";

export default function LayOut() {
  return (
    <>
      <NavBar />
      <main>
        <Outlet />
      </main>
    </>
  );
}
