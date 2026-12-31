
import React, { useEffect, useRef, useState } from "react";
import {
  Search,
  Heart,
  ShoppingBag,
  X,
  ChevronDown,
  User,
  Home,
  Store,
  Info,
  Phone,
  UserRound,
  Package,
  LayoutDashboard,
  LogOut,
  LogIn,
  UserPlus,
  Sparkles,
} from "lucide-react";
import api from "../api/axios";
import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";
import { clearWishlist } from "../features/wishlist/wishlistSlice";
import { clearCart } from "../features/cart/cartSlice";
import logo from "../assets/logo.jpg";

export default function Navbar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const categoryRef = useRef(null);
  const profileRef = useRef(null);
  const headerRef = useRef(null);
  const stickyTimerRef = useRef(null);

  const { user } = useSelector((state) => state.auth || {});
  const cartCount = useSelector((state) => state.cart?.totalItems || 0);
  const wishlistCount = useSelector(
    (state) => state.wishlist?.wishlist?.length || 0
  );

  const [mobileMenu, setMobileMenu] = useState(false);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [dropdown, setDropdown] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [cartSticky, setCartSticky] = useState(false);

  useEffect(() => {
    let mounted = true;

    const fetchCategories = async () => {
      try {
        const { data } = await api.get("/categories");
        const list = Array.isArray(data?.categories)
          ? data.categories
          : Array.isArray(data)
            ? data
            : [];

        if (mounted) setCategories(list);
      } catch (error) {
        if (mounted) setCategories([]);
        console.error("Failed to load categories:", error);
      }
    };

    fetchCategories();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleCartAnimation = (event) => {
      const duration = Number(event.detail?.duration) || 2800;

      setCartSticky(true);

      if (stickyTimerRef.current) {
        clearTimeout(stickyTimerRef.current);
      }

      stickyTimerRef.current = setTimeout(() => {
        setCartSticky(false);
        stickyTimerRef.current = null;
      }, duration + 450);
    };

    window.addEventListener("souk:cart-animation-start", handleCartAnimation);

    return () => {
      window.removeEventListener(
        "souk:cart-animation-start",
        handleCartAnimation
      );

      if (stickyTimerRef.current) {
        clearTimeout(stickyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!mobileMenu) return;

    const previousBody = document.body.style.overflow;
    const previousHtml = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousBody;
      document.documentElement.style.overflow = previousHtml;
    };
  }, [mobileMenu]);

  const closeAllMenus = () => {
    setMobileMenu(false);
    setProfileDropdown(false);
    setDropdown(false);
  };

  const closeMobileMenu = () => setMobileMenu(false);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileDropdown(false);
      }

      if (categoryRef.current && !categoryRef.current.contains(event.target)) {
        setDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") closeAllMenus();
    };

    document.addEventListener("keydown", handleEscape);

    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const searchProduct = (event) => {
    event.preventDefault();

    const keyword = search.trim();
    if (!keyword) return;

    closeAllMenus();
    setSearch("");

    navigate(`/shop?${new URLSearchParams({ search: keyword }).toString()}`);
  };

  const handleProfileClick = (event) => {
    event.stopPropagation();

    const desktopMenu = document.querySelector(".desktop-menu");
    const isDesktopHidden =
      !desktopMenu ||
      window.getComputedStyle(desktopMenu).display === "none" ||
      desktopMenu.getClientRects().length === 0;

    if (isDesktopHidden) {
      setMobileMenu((previous) => !previous);
      setProfileDropdown(false);
      setDropdown(false);
    } else {
      setProfileDropdown((previous) => !previous);
      setMobileMenu(false);
      setDropdown(false);
    }
  };

  const logoutHandler = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      await api.post("/users/logout");
    } catch (error) {
      console.error("Logout request failed:", error);
    } finally {
      [
        "token",
        "user",
        "userId",
        "userid",
        "accessToken",
        "refreshToken",
      ].forEach((key) => localStorage.removeItem(key));

      dispatch(logout());
      dispatch(clearWishlist());
      dispatch(clearCart());

      closeAllMenus();
      setIsLoggingOut(false);

      navigate("/", { replace: true });
    }
  };

  const getCategoryPath = (category) => {
    const slug = category?.slug || category?._id;
    return `/category/${encodeURIComponent(slug || "")}`;
  };


const headerStyle = {
    position: "sticky",
    top: 0,
    width: "100%",
    zIndex: 10000,
    background: "rgba(255, 255, 255, 0.98)",
    boxShadow: cartSticky
        ? "0 12px 35px rgba(35, 25, 15, 0.16)"
        : scrolled
            ? "0 5px 22px rgba(35, 25, 15, 0.09)"
            : "0 2px 12px rgba(35, 25, 15, 0.035)",
    borderBottom: "1px solid rgba(173, 139, 89, 0.16)",
    transition: "box-shadow 450ms ease, background 450ms ease",
    willChange: "box-shadow",
};


  const iconLinkStyle = {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const cartBadgeStyle = {
    position: "absolute",
    top: "-7px",
    right: "-8px",
    minWidth: "18px",
    height: "18px",
    padding: "0 4px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50px",
    background: "#ad8b59",
    color: "#fff",
    fontSize: "10px",
    fontWeight: 700,
    lineHeight: 1,
  };

  return (
    <>
      <style>{`
        .navbar {
          box-sizing: border-box;
        }

        .navbar *,
        .navbar *::before,
        .navbar *::after {
          box-sizing: border-box;
        }

        .navbar-container {
          transition: min-height 350ms ease;
        }

        .navbar.cart-animation-active {
          animation: soukNavbarEnter 420ms cubic-bezier(.2,.75,.25,1);
        }

        @keyframes soukNavbarEnter {
          from {
            transform: translateY(-12px);
          }
          to {
            transform: translateY(0);
          }
        }

        .navbar .icon-box,
        .navbar .profile-btn {
          transition: transform 250ms ease, color 250ms ease;
        }

        .navbar .icon-box:hover,
        .navbar .profile-btn:hover {
          transform: translateY(-2px);
          color: #ad8b59;
        }

        .navbar .icon-count {
          background: #ad8b59;
        }

        .navbar .navbar-search {
          min-height: 42px;
        }

        @media (max-width: 767px) {
          .navbar.cart-animation-active {
            animation-duration: 350ms;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .navbar,
          .navbar * {
            transition-duration: 0.01ms !important;
            animation-duration: 0.01ms !important;
          }
        }
      `}</style>

      {isLoggingOut && (
        <div className="souk-logout-overlay">
          <div className="souk-logout-card">
            <div className="souk-logout-icon">
              <div className="souk-logout-spinner" />
            </div>
            <h3>Logging you out</h3>
            <p>Thank you for visiting Souk Fashion House</p>
          </div>
        </div>
      )}

      <header
        ref={headerRef}
        className={`navbar ${scrolled ? "active" : ""} ${
          cartSticky ? "cart-animation-active" : ""
        }`}
        style={headerStyle}
      >
        <div className="navbar-container">
          <Link
            to="/"
            className="logo"
            onClick={closeAllMenus}
            aria-label="Souk Fashion House home"
          >
            <img src={logo} alt="SOUK Fashion House" />
          </Link>

          <nav className="desktop-menu" aria-label="Main navigation">
            <NavLink to="/" end onClick={closeAllMenus}>
              Home
            </NavLink>

            <NavLink to="/shop" onClick={closeAllMenus}>
              Shop
            </NavLink>

            <div className="category-dropdown" ref={categoryRef}>
              <button
                type="button"
                className="filter-category-btn"
                onClick={(event) => {
                  event.stopPropagation();
                  setDropdown((previous) => !previous);
                  setProfileDropdown(false);
                }}
                aria-expanded={dropdown}
                aria-haspopup="true"
              >
                Categories
                <ChevronDown
                  size={16}
                  className={dropdown ? "chevron rotate" : "chevron"}
                />
              </button>

              {dropdown && (
                <div className="desktop-category-menu">
                  <div className="desktop-category-header">
                    <span>SHOP BY CATEGORY</span>
                  </div>

                  {categories.length ? (
                    categories.map((category) => (
                      <Link
                        key={category._id || category.slug || category.name}
                        to={getCategoryPath(category)}
                        onClick={closeAllMenus}
                      >
                        <span>{category.name}</span>
                        <span className="category-arrow">→</span>
                      </Link>
                    ))
                  ) : (
                    <div className="category-empty">
                      No categories available
                    </div>
                  )}
                </div>
              )}
            </div>

            <NavLink to="/about" onClick={closeAllMenus}>
              About
            </NavLink>

            <NavLink to="/contact" onClick={closeAllMenus}>
              Contact
            </NavLink>
          </nav>

          <form
            className="navbar-search"
            onSubmit={searchProduct}
            role="search"
          >
            <Search size={19} />
            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search products"
            />
          </form>

          <div className="navbar-icons">
            <Link
              to="/wishlist"
              className="icon-box"
              onClick={closeAllMenus}
              aria-label={`Wishlist${wishlistCount ? `, ${wishlistCount} items` : ""}`}
              style={iconLinkStyle}
            >
              <Heart size={22} />
              {wishlistCount > 0 && (
                <span className="icon-count" style={cartBadgeStyle}>
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              className="icon-box"
              data-cart-target="true"
              onClick={closeAllMenus}
              aria-label={`Cart${cartCount ? `, ${cartCount} items` : ""}`}
              style={iconLinkStyle}
            >
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="icon-count" style={cartBadgeStyle}>
                  {cartCount}
                </span>
              )}
            </Link>

            <div className="profile-dropdown" ref={profileRef}>
              <button
                type="button"
                className={`profile-btn ${
                  profileDropdown || mobileMenu ? "profile-open" : ""
                }`}
                onClick={handleProfileClick}
                aria-label="Account menu"
                aria-expanded={profileDropdown || mobileMenu}
              >
                <User size={22} />
                <span className="profile-dot" />
              </button>

              <div
                className={`profile-menu ${
                  profileDropdown ? "profile-menu-open" : ""
                }`}
                onClick={(event) => event.stopPropagation()}
                aria-hidden={!profileDropdown}
              >
                <div className="profile-menu-header">
                  <div className="profile-menu-avatar">
                    <User size={25} />
                  </div>
                  <div>
                    <span>{user ? "WELCOME BACK" : "WELCOME TO SOUK"}</span>
                    <strong>{user ? "My Account" : "Your Account"}</strong>
                  </div>
                </div>

                <div className="profile-menu-divider" />

                {!user ? (
                  <>
                    <Link
                      to="/login"
                      onClick={closeAllMenus}
                      className="profile-menu-item"
                    >
                      <span className="profile-item-icon">
                        <LogIn size={19} />
                      </span>
                      <span className="profile-item-content">
                        <strong>Login</strong>
                        <small>Sign in to your account</small>
                      </span>
                      <span className="profile-item-arrow">→</span>
                    </Link>

                    <Link
                      to="/register"
                      onClick={closeAllMenus}
                      className="profile-menu-item"
                    >
                      <span className="profile-item-icon">
                        <UserPlus size={19} />
                      </span>
                      <span className="profile-item-content">
                        <strong>Register</strong>
                        <small>Create a new account</small>
                      </span>
                      <span className="profile-item-arrow">→</span>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      to="/profile"
                      onClick={closeAllMenus}
                      className="profile-menu-item"
                    >
                      <span className="profile-item-icon">
                        <UserRound size={19} />
                      </span>
                      <span className="profile-item-content">
                        <strong>Profile</strong>
                        <small>Manage your account</small>
                      </span>
                      <span className="profile-item-arrow">→</span>
                    </Link>

                    <Link
                      to="/my-orders"
                      onClick={closeAllMenus}
                      className="profile-menu-item"
                    >
                      <span className="profile-item-icon">
                        <Package size={19} />
                      </span>
                      <span className="profile-item-content">
                        <strong>Orders</strong>
                        <small>View your orders</small>
                      </span>
                      <span className="profile-item-arrow">→</span>
                    </Link>

                    {user.role === "admin" && (
                      <Link
                        to="/admin"
                        onClick={closeAllMenus}
                        className="profile-menu-item"
                      >
                        <span className="profile-item-icon">
                          <LayoutDashboard size={19} />
                        </span>
                        <span className="profile-item-content">
                          <strong>Dashboard</strong>
                          <small>Manage your store</small>
                        </span>
                        <span className="profile-item-arrow">→</span>
                      </Link>
                    )}

                    <div className="profile-menu-divider" />

                    <button
                      type="button"
                      className="profile-logout"
                      onClick={logoutHandler}
                      disabled={isLoggingOut}
                    >
                      <span>
                        <LogOut size={19} />
                      </span>
                      Logout
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`mobile-menu-overlay ${
          mobileMenu ? "mobile-overlay-open" : ""
        }`}
        onClick={closeMobileMenu}
        aria-hidden={!mobileMenu}
      />

      <aside
        className={`mobile-menu ${
          mobileMenu ? "mobile-menu-open" : ""
        }`}
        aria-hidden={!mobileMenu}
      >
        <div className="mobile-menu-header">
          <div className="mobile-menu-brand">
            <img src={logo} alt="SOUK Fashion House" />
            <div>
              <strong>SOUK</strong>
              <small>FASHION HOUSE</small>
            </div>
          </div>

          <button
            type="button"
            className="mobile-menu-close"
            onClick={closeMobileMenu}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <div className="mobile-menu-line">
          <span />
          <Sparkles size={13} />
          <span />
        </div>

        <div className="mobile-menu-content">
          <NavLink to="/" end onClick={closeMobileMenu} className="mobile-nav-item">
            <span className="mobile-nav-icon"><Home size={19} /></span>
            <span>Home</span>
            <span className="mobile-nav-arrow">→</span>
          </NavLink>

          <NavLink to="/shop" onClick={closeMobileMenu} className="mobile-nav-item">
            <span className="mobile-nav-icon"><Store size={19} /></span>
            <span>Shop</span>
            <span className="mobile-nav-arrow">→</span>
          </NavLink>

          <div className="mobile-category">
            <div className="mobile-section-title">CATEGORIES</div>
            {categories.length ? (
              categories.map((category) => (
                <Link
                  key={category._id || category.slug || category.name}
                  to={getCategoryPath(category)}
                  onClick={closeMobileMenu}
                  className="mobile-category-item"
                >
                  <span>{category.name}</span>
                  <span>→</span>
                </Link>
              ))
            ) : (
              <div className="mobile-category-item">
                <span>No categories available</span>
              </div>
            )}
          </div>

          <NavLink to="/about" onClick={closeMobileMenu} className="mobile-nav-item">
            <span className="mobile-nav-icon"><Info size={19} /></span>
            <span>About</span>
            <span className="mobile-nav-arrow">→</span>
          </NavLink>

          <NavLink to="/contact" onClick={closeMobileMenu} className="mobile-nav-item">
            <span className="mobile-nav-icon"><Phone size={19} /></span>
            <span>Contact</span>
            <span className="mobile-nav-arrow">→</span>
          </NavLink>

          <NavLink to="/wishlist" onClick={closeMobileMenu} className="mobile-nav-item">
            <span className="mobile-nav-icon"><Heart size={19} /></span>
            <span>Wishlist</span>
            {wishlistCount > 0 && <span className="mobile-count">{wishlistCount}</span>}
            <span className="mobile-nav-arrow">→</span>
          </NavLink>

          <NavLink to="/cart" onClick={closeMobileMenu} className="mobile-nav-item">
            <span className="mobile-nav-icon"><ShoppingBag size={19} /></span>
            <span>Cart</span>
            {cartCount > 0 && <span className="mobile-count">{cartCount}</span>}
            <span className="mobile-nav-arrow">→</span>
          </NavLink>

          <div className="mobile-account-title">ACCOUNT</div>

          {!user ? (
            <>
              <NavLink to="/login" onClick={closeMobileMenu} className="mobile-nav-item">
                <span className="mobile-nav-icon"><LogIn size={19} /></span>
                <span>Login</span>
                <span className="mobile-nav-arrow">→</span>
              </NavLink>

              <NavLink to="/register" onClick={closeMobileMenu} className="mobile-nav-item">
                <span className="mobile-nav-icon"><UserPlus size={19} /></span>
                <span>Register</span>
                <span className="mobile-nav-arrow">→</span>
              </NavLink>
            </>
          ) : (
            <>
              <NavLink to="/profile" onClick={closeMobileMenu} className="mobile-nav-item">
                <span className="mobile-nav-icon"><UserRound size={19} /></span>
                <span>Profile</span>
                <span className="mobile-nav-arrow">→</span>
              </NavLink>

              <NavLink to="/my-orders" onClick={closeMobileMenu} className="mobile-nav-item">
                <span className="mobile-nav-icon"><Package size={19} /></span>
                <span>Orders</span>
                <span className="mobile-nav-arrow">→</span>
              </NavLink>

              {user.role === "admin" && (
                <NavLink to="/admin" onClick={closeMobileMenu} className="mobile-nav-item">
                  <span className="mobile-nav-icon"><LayoutDashboard size={19} /></span>
                  <span>Dashboard</span>
                  <span className="mobile-nav-arrow">→</span>
                </NavLink>
              )}
            </>
          )}
        </div>

        <div className="mobile-menu-footer">
          {!user ? (
            <Link
              to="/register"
              onClick={closeMobileMenu}
              className="mobile-footer-register"
            >
              Create your SOUK account
              <span>→</span>
            </Link>
          ) : (
            <button
              type="button"
              className="mobile-footer-logout"
              onClick={logoutHandler}
              disabled={isLoggingOut}
            >
              <LogOut size={18} />
              Logout
            </button>
          )}

          <div className="mobile-footer-brand">
            <strong>SOUK FASHION HOUSE</strong>
            <small>Timeless fashion, thoughtfully crafted.</small>
          </div>
        </div>
      </aside>
    </>
  );
}
