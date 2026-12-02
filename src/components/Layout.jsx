import { Outlet } from "react-router-dom";
import Header from "./Header";
import FloatingButtons from "./FloatingButtons";

function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <FloatingButtons />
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