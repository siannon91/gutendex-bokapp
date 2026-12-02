import { Outlet } from "react-router-dom";
import Header from "./Header";

function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <footer>
        Bokdata og omslag fra{" "}
        <a href="https://openlibrary.org" target="_blank" rel="noreferrer">
          Open Library
        </a>
      </footer>
    </>
  );
}

export default Layout;