import React from "react";
import IndexNavbar from "components/Navbars/IndexNavbar.js";
import PublicationsPage from "components/Publications/Publications.js";

function Publications() {
  document.documentElement.classList.remove("nav-open");
  React.useEffect(() => {
    document.body.classList.add("index");
    return function cleanup() {
      document.body.classList.remove("index");
    };
  });
  return (
    <>
      <IndexNavbar />
      <PublicationsPage />
    </>
  );
}

export default Publications;
