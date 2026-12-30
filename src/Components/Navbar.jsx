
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

  const { user } = useSelector((state) => state.auth || {});

  const cartCount = useSelector(
    (state) => state.cart?.totalItems || 0
  );

  const wishlistCount = useSelector(
    (state) => state.wishlist?.wishlist?.length || 0
  );

  /* =====================================
     STATES
  ===================================== */

  const [mobileMenu, setMobileMenu] = useState(false);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);

  const [dropdown, setDropdown] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);

  const [scrolled, setScrolled] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  /* =====================================
     GET CATEGORIES
  ===================================== */

  useEffect(() => {
    let isMounted = true;

    const fetchCategories = async () => {
      try {
        const { data } = await api.get("/categories");

        const categoryList = Array.isArray(data?.categories)
          ? data.categories
          : Array.isArray(data)
            ? data
            : [];

        if (isMounted) {
          setCategories(categoryList);
        }
      } catch (error) {
        console.error("Failed to load categories:", error);

        if (isMounted) {
          setCategories([]);
        }
      }
    };

    fetchCategories();

    return () => {
      isMounted = false;
    };
  }, []);

  /* =====================================
     NAVBAR SCROLL EFFECT
  ===================================== */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* =====================================
     LOCK BODY WHEN MOBILE MENU IS OPEN
  ===================================== */

  useEffect(() => {
    if (!mobileMenu) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow =
      document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow =
        previousHtmlOverflow;
    };
  }, [mobileMenu]);

  /* =====================================
     CLOSE ALL MENUS
  ===================================== */

  const closeAllMenus = () => {
    setMobileMenu(false);
    setProfileDropdown(false);
    setDropdown(false);
  };

  const closeMobileMenu = () => {
    setMobileMenu(false);
  };

  /* =====================================
     CLOSE PROFILE DROPDOWN ON OUTSIDE CLICK
  ===================================== */

  useEffect(() => {
    const handleOutsideProfileClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileDropdown(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleOutsideProfileClick
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideProfileClick
      );
    };
  }, []);

  /* =====================================
     CLOSE CATEGORY DROPDOWN ON OUTSIDE CLICK
  ===================================== */

  useEffect(() => {
    const handleOutsideCategoryClick = (event) => {
      if (
        categoryRef.current &&
        !categoryRef.current.contains(event.target)
      ) {
        setDropdown(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleOutsideCategoryClick
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideCategoryClick
      );
    };
  }, []);

  /* =====================================
     CLOSE MENUS WITH ESCAPE KEY
  ===================================== */

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeAllMenus();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  /* =====================================
     SEARCH PRODUCTS
  ===================================== */

  const searchProduct = (event) => {
    event.preventDefault();

    const keyword = search.trim();

    if (!keyword) return;

    const params = new URLSearchParams({
      search: keyword,
    });

    closeAllMenus();
    setSearch("");

    navigate(`/shop?${params.toString()}`);
  };

  /* =====================================
     PROFILE BUTTON

     Desktop:
     Opens the profile dropdown.

     Mobile:
     Opens the mobile navigation drawer.

     Detects the actual visibility of the
     desktop navigation rather than relying
     on a hardcoded screen-width breakpoint.
  ===================================== */

  const handleProfileClick = (event) => {
    event.stopPropagation();

    const desktopNavigation =
      document.querySelector(".desktop-menu");

    const desktopNavigationHidden =
      !desktopNavigation ||
      window.getComputedStyle(desktopNavigation).display ===
        "none" ||
      desktopNavigation.getClientRects().length === 0;

    if (desktopNavigationHidden) {
      setMobileMenu((previous) => !previous);
      setProfileDropdown(false);
      setDropdown(false);
    } else {
      setProfileDropdown((previous) => !previous);
      setMobileMenu(false);
      setDropdown(false);
    }
  };

  /* =====================================
     LOGOUT
  ===================================== */

  const logoutHandler = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      await api.post("/users/logout");
    } catch (error) {
      // The local session will still be cleared if
      // the server logout request fails.
      console.error("Logout request failed:", error);
    } finally {
      const storageKeys = [
        "token",
        "user",
        "userId",
        "userid",
        "accessToken",
        "refreshToken",
      ];

      storageKeys.forEach((key) => {
        localStorage.removeItem(key);
      });

      dispatch(logout());
      dispatch(clearWishlist());
      dispatch(clearCart());

      closeAllMenus();

      setIsLoggingOut(false);

      navigate("/", {
        replace: true,
      });
    }
  };

  /* =====================================
     CATEGORY LINK
  ===================================== */

  const getCategoryPath = (category) => {
    const categorySlug = category?.slug || category?._id;

    return `/category/${encodeURIComponent(categorySlug || "")}`;
  };

  return (
    <>
      {/* =====================================
          LOGOUT LOADING OVERLAY
      ===================================== */}

      {isLoggingOut && (
        <div className="souk-logout-overlay">
          <div className="souk-logout-card">
            <div className="souk-logout-icon">
              <div className="souk-logout-spinner" />
            </div>

            <h3>Logging you out</h3>

            <p>
              Thank you for visiting Souk Fashion House
            </p>
          </div>
        </div>
      )}

      {/* =====================================
          MAIN NAVBAR
      ===================================== */}

      <header
        className={`navbar ${scrolled ? "active" : ""}`}
      >
        <div className="navbar-container">

          {/* LOGO */}

          <Link
            to="/"
            className="logo"
            onClick={closeAllMenus}
            aria-label="Souk Fashion House home"
          >
            <img
              src={logo}
              alt="SOUK Fashion House"
            />
          </Link>

          {/* =====================================
              DESKTOP NAVIGATION
          ===================================== */}

          <nav
            className="desktop-menu"
            aria-label="Main navigation"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? "active-link" : ""
              }
              onClick={closeAllMenus}
            >
              Home
            </NavLink>

            <NavLink
              to="/shop"
              className={({ isActive }) =>
                isActive ? "active-link" : ""
              }
              onClick={closeAllMenus}
            >
              Shop
            </NavLink>

            {/* CATEGORIES */}

            <div
              className="category-dropdown"
              ref={categoryRef}
            >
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
                  className={
                    dropdown
                      ? "chevron rotate"
                      : "chevron"
                  }
                />
              </button>

              {dropdown && (
                <div className="desktop-category-menu">
                  <div className="desktop-category-header">
                    <span>SHOP BY CATEGORY</span>
                  </div>

                  {categories.length > 0 ? (
                    categories.map((category) => (
                      <Link
                        key={
                          category._id ||
                          category.slug ||
                          category.name
                        }
                        to={getCategoryPath(category)}
                        onClick={closeAllMenus}
                      >
                        <span>{category.name}</span>

                        <span className="category-arrow">
                          →
                        </span>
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

            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "active-link" : ""
              }
              onClick={closeAllMenus}
            >
              About
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? "active-link" : ""
              }
              onClick={closeAllMenus}
            >
              Contact
            </NavLink>
          </nav>

          {/* =====================================
              DESKTOP SEARCH
          ===================================== */}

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
              onChange={(event) => {
                setSearch(event.target.value);
              }}
              aria-label="Search products"
            />
          </form>

          {/* =====================================
              RIGHT SIDE ICONS
          ===================================== */}

          <div className="navbar-icons">

            {/* WISHLIST */}

            <Link
              to="/wishlist"
              className="icon-box"
              onClick={closeAllMenus}
              aria-label={`Wishlist${wishlistCount > 0
                ? `, ${wishlistCount} items`
                : ""
                }`}
            >
              <Heart size={22} />

              {wishlistCount > 0 && (
                <span className="icon-count">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* CART */}

            <Link
              to="/cart"
              className="icon-box"
              data-cart-target="true"
              onClick={closeAllMenus}
              aria-label={`Cart${cartCount > 0
                ? `, ${cartCount} items`
                : ""
                }`}
            >
              <ShoppingBag size={22} />

              {cartCount > 0 && (
                <span className="icon-count">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* =====================================
                PROFILE BUTTON
            ===================================== */}

            <div
              className="profile-dropdown"
              ref={profileRef}
            >
              <button
                type="button"
                className={`profile-btn ${
                  profileDropdown || mobileMenu
                    ? "profile-open"
                    : ""
                }`}
                onClick={handleProfileClick}
                aria-label="Account menu"
                aria-expanded={
                  profileDropdown || mobileMenu
                }
              >
                <User size={22} />

                <span className="profile-dot" />
              </button>

              {/* =====================================
                  DESKTOP PROFILE DROPDOWN
              ===================================== */}

              <div
                className={`profile-menu ${
                  profileDropdown
                    ? "profile-menu-open"
                    : ""
                }`}
                onClick={(event) => {
                  event.stopPropagation();
                }}
                aria-hidden={!profileDropdown}
              >
                {/* ACCOUNT HEADER */}

                <div className="profile-menu-header">
                  <div className="profile-menu-avatar">
                    <User size={25} />
                  </div>

                  <div>
                    <span>
                      {user
                        ? "WELCOME BACK"
                        : "WELCOME TO SOUK"}
                    </span>

                    <strong>
                      {user ? "My Account" : "Your Account"}
                    </strong>
                  </div>
                </div>

                <div className="profile-menu-divider" />

                {/* GUEST MENU */}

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

                        <small>
                          Sign in to your account
                        </small>
                      </span>

                      <span className="profile-item-arrow">
                        →
                      </span>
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

                        <small>
                          Create a new account
                        </small>
                      </span>

                      <span className="profile-item-arrow">
                        →
                      </span>
                    </Link>
                  </>
                ) : (
                  <>
                    {/* LOGGED-IN USER MENU */}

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

                        <small>
                          Manage your account
                        </small>
                      </span>

                      <span className="profile-item-arrow">
                        →
                      </span>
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

                        <small>
                          View your orders
                        </small>
                      </span>

                      <span className="profile-item-arrow">
                        →
                      </span>
                    </Link>

                    {/* ADMIN DASHBOARD */}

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

                          <small>
                            Manage your store
                          </small>
                        </span>

                        <span className="profile-item-arrow">
                          →
                        </span>
                      </Link>
                    )}

                    <div className="profile-menu-divider" />

                    {/* LOGOUT */}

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

      {/* =========================================
          MOBILE MENU OVERLAY
      ========================================= */}

      <div
        className={`mobile-menu-overlay ${
          mobileMenu ? "mobile-overlay-open" : ""
        }`}
        onClick={closeMobileMenu}
        aria-hidden={!mobileMenu}
      />

      {/* =========================================
          MOBILE DRAWER
      ========================================= */}

      <aside
        className={`mobile-menu ${
          mobileMenu ? "mobile-menu-open" : ""
        }`}
        aria-hidden={!mobileMenu}
      >
        {/* DRAWER HEADER */}

        <div className="mobile-menu-header">
          <div className="mobile-menu-brand">
            <img
              src={logo}
              alt="SOUK Fashion House"
            />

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

        {/* DECORATIVE LINE */}

        <div className="mobile-menu-line">
          <span />
          <Sparkles size={13} />
          <span />
        </div>

        {/* DRAWER CONTENT */}

        <div className="mobile-menu-content">

          {/* HOME */}

          <NavLink
            to="/"
            end
            onClick={closeMobileMenu}
            className="mobile-nav-item"
          >
            <span className="mobile-nav-icon">
              <Home size={19} />
            </span>

            <span>Home</span>

            <span className="mobile-nav-arrow">
              →
            </span>
          </NavLink>

          {/* SHOP */}

          <NavLink
            to="/shop"
            onClick={closeMobileMenu}
            className="mobile-nav-item"
          >
            <span className="mobile-nav-icon">
              <Store size={19} />
            </span>

            <span>Shop</span>

            <span className="mobile-nav-arrow">
              →
            </span>
          </NavLink>

          {/* CATEGORIES */}

          <div className="mobile-category">
            <div className="mobile-section-title">
              CATEGORIES
            </div>

            {categories.length > 0 ? (
              categories.map((category) => (
                <Link
                  key={
                    category._id ||
                    category.slug ||
                    category.name
                  }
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

          {/* ABOUT */}

          <NavLink
            to="/about"
            onClick={closeMobileMenu}
            className="mobile-nav-item"
          >
            <span className="mobile-nav-icon">
              <Info size={19} />
            </span>

            <span>About</span>

            <span className="mobile-nav-arrow">
              →
            </span>
          </NavLink>

          {/* CONTACT */}

          <NavLink
            to="/contact"
            onClick={closeMobileMenu}
            className="mobile-nav-item"
          >
            <span className="mobile-nav-icon">
              <Phone size={19} />
            </span>

            <span>Contact</span>

            <span className="mobile-nav-arrow">
              →
            </span>
          </NavLink>

          {/* WISHLIST */}

          <NavLink
            to="/wishlist"
            onClick={closeMobileMenu}
            className="mobile-nav-item"
          >
            <span className="mobile-nav-icon">
              <Heart size={19} />
            </span>

            <span>Wishlist</span>

            {wishlistCount > 0 && (
              <span className="mobile-count">
                {wishlistCount}
              </span>
            )}

            <span className="mobile-nav-arrow">
              →
            </span>
          </NavLink>

          {/* CART */}

          <NavLink
            to="/cart"
            onClick={closeMobileMenu}
            className="mobile-nav-item"
            data-cart-target="true"
          >
            <span className="mobile-nav-icon">
              <ShoppingBag size={19} />
            </span>

            <span>Cart</span>

            {cartCount > 0 && (
              <span className="mobile-count">
                {cartCount}
              </span>
            )}

            <span className="mobile-nav-arrow">
              →
            </span>
          </NavLink>

          {/* ACCOUNT */}

          <div className="mobile-account-title">
            ACCOUNT
          </div>

          {!user ? (
            <>
              {/* LOGIN */}

              <NavLink
                to="/login"
                onClick={closeMobileMenu}
                className="mobile-nav-item"
              >
                <span className="mobile-nav-icon">
                  <LogIn size={19} />
                </span>

                <span>Login</span>

                <span className="mobile-nav-arrow">
                  →
                </span>
              </NavLink>

              {/* REGISTER */}

              <NavLink
                to="/register"
                onClick={closeMobileMenu}
                className="mobile-nav-item"
              >
                <span className="mobile-nav-icon">
                  <UserPlus size={19} />
                </span>

                <span>Register</span>

                <span className="mobile-nav-arrow">
                  →
                </span>
              </NavLink>
            </>
          ) : (
            <>
              {/* PROFILE */}

              <NavLink
                to="/profile"
                onClick={closeMobileMenu}
                className="mobile-nav-item"
              >
                <span className="mobile-nav-icon">
                  <UserRound size={19} />
                </span>

                <span>Profile</span>

                <span className="mobile-nav-arrow">
                  →
                </span>
              </NavLink>

              {/* ORDERS */}

              <NavLink
                to="/my-orders"
                onClick={closeMobileMenu}
                className="mobile-nav-item"
              >
                <span className="mobile-nav-icon">
                  <Package size={19} />
                </span>

                <span>Orders</span>

                <span className="mobile-nav-arrow">
                  →
                </span>
              </NavLink>

              {/* ADMIN */}

              {user.role === "admin" && (
                <NavLink
                  to="/admin"
                  onClick={closeMobileMenu}
                  className="mobile-nav-item"
                >
                  <span className="mobile-nav-icon">
                    <LayoutDashboard size={19} />
                  </span>

                  <span>Dashboard</span>

                  <span className="mobile-nav-arrow">
                    →
                  </span>
                </NavLink>
              )}
            </>
          )}
        </div>

        {/* MOBILE FOOTER */}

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

            <small>
              Timeless fashion, thoughtfully crafted.
            </small>
          </div>
        </div>
      </aside>
    </>
  );
}
