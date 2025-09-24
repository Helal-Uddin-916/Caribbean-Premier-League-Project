import React from "react";
import { Link, Outlet } from "react-router-dom";
import InpageNavigate from "./InpageNavigate";

function Navbar() {
  return (
    <div className="w-[100%] lg:w-[50%] min-h-screen mx-auto bg-gray-900 text-white">
      <InpageNavigate
        teams={[
          { title: "Matches", path: "/" },
          { title: "News", path: "/news" },
          { title: "Table", path: "/pointstable" },
        ]}
      ></InpageNavigate>
      {/* <Link to={"/"}>
          <h1>Matches</h1>
        </Link>
        <Link to={"/pointstable"}>
          <h1>Table</h1>
        </Link> */}
      <Outlet />
    </div>
  );
}

export default Navbar;
