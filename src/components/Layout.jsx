import { Link, Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <header>
        <Link to="/">Gutendex Bokapp</Link>
        <Link to="/favoritter">Favoritter</Link>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;