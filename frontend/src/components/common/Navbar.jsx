import { Link, NavLink, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "../../context/CartContext";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import CartDrawer from "./CartDrawer";

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { cartItems } = useContext(CartContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHomeTop = location.pathname === "/" && !scrolled;

  const linkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition duration-300 ${
      isActive
        ? "bg-brand-700 text-white shadow-sm"
        : "text-slate-700 hover:bg-white/80 dark:text-slate-200 dark:hover:bg-slate-800"
    }`;

  return (
    <>
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isHomeTop
          ? "border-b border-slate-200 bg-white/95 shadow-sm dark:border-slate-800 dark:bg-slate-950/95"
          : "glass-nav"
      }`}
    >
      <div className="app-container flex h-16 items-center justify-between">
        <Link
          to="/"
          className={`text-2xl font-bold tracking-tight ${
            "text-brand-700 dark:text-brand-100"
          }`}
        >
          Smart Cart
        </Link>

        <div className="flex items-center gap-2 md:hidden">
          <button
            className="btn-secondary"
            onClick={() => setCartOpen(true)}
          >
            Cart ({cartItems.length})
          </button>
          <button
            className="btn-secondary"
            onClick={() => setOpen((prev) => !prev)}
          >
            Menu
          </button>
        </div>

        <nav className="hidden items-center gap-2 md:flex">
          <NavLink className={linkClass} to="/products" onClick={closeMenu}>
            Products
          </NavLink>
          <button className={linkClass({ isActive: false })} onClick={() => setCartOpen(true)}>
            Cart ({cartItems.length})
          </button>
          {user ? (
            <>
              <NavLink className={linkClass} to="/orders" onClick={closeMenu}>
                Orders
              </NavLink>
              <NavLink className={linkClass} to="/profile" onClick={closeMenu}>
                Profile
              </NavLink>
              {isAdmin && (
                <NavLink className={linkClass} to="/admin" onClick={closeMenu}>
                  Admin
                </NavLink>
              )}
              <button
                className="btn-primary"
                onClick={() => {
                  logout();
                  closeMenu();
                  navigate("/login");
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink className={linkClass} to="/login" onClick={closeMenu}>
                Login
              </NavLink>
              <NavLink className={linkClass} to="/register" onClick={closeMenu}>
                Register
              </NavLink>
            </>
          )}
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              className="fixed inset-0 z-[55] bg-black/35 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
            />
            <motion.nav
              className="fixed right-0 top-0 z-[56] flex h-full w-80 flex-col gap-3 border-l border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950 md:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
            >
              <button className="btn-secondary mb-2" onClick={closeMenu}>
                Close
              </button>
              <NavLink className={linkClass} to="/products" onClick={closeMenu}>
                Products
              </NavLink>
              <button className="btn-secondary text-left" onClick={() => { setCartOpen(true); closeMenu(); }}>
                Cart ({cartItems.length})
              </button>
              {user ? (
                <>
                  <NavLink className={linkClass} to="/orders" onClick={closeMenu}>
                    Orders
                  </NavLink>
                  <NavLink className={linkClass} to="/profile" onClick={closeMenu}>
                    Profile
                  </NavLink>
                  {isAdmin && (
                    <NavLink className={linkClass} to="/admin" onClick={closeMenu}>
                      Admin
                    </NavLink>
                  )}
                  <button
                    className="btn-primary text-left"
                    onClick={() => {
                      logout();
                      closeMenu();
                      navigate("/login");
                    }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <NavLink className={linkClass} to="/login" onClick={closeMenu}>
                    Login
                  </NavLink>
                  <NavLink className={linkClass} to="/register" onClick={closeMenu}>
                    Register
                  </NavLink>
                </>
              )}
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
    <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
};

export default Navbar;
