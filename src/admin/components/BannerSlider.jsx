
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { ArrowRight, ArrowUpRight } from "lucide-react";

import { getActiveBanners } from "../services/bannerApi";

import heroImage from "../../assets/insta1.jpg";
import detailImage from "../../assets/insta5.jpg";

function DefaultHero() {
  return (
    <section className="souk-home-hero souk-home-hero--fallback">

      <div className="souk-home-hero__fallback-copy">

        <span className="souk-home-hero__eyebrow">
          <span />
          SOUK FASHION HOUSE
          <span />
        </span>

        <h1>
          Elegance in
          <br />
          every <em>detail.</em>
        </h1>

        <p>
          Discover thoughtfully selected fashion,
          expressive embroidery and timeless pieces
          that make every moment feel special.
        </p>

        <div className="souk-home-hero__actions">

          <Link
            to="/shop"
            className="souk-home-hero__primary"
          >
            Explore Collection
            <ArrowUpRight size={18} />
          </Link>

          <Link
            to="/story"
            className="souk-home-hero__secondary"
          >
            Discover Souk
            <ArrowRight size={16} />
          </Link>

        </div>

        <div className="souk-home-hero__signature">
          <span>01</span>
          <span />
          <span>THE ART OF EVERYDAY ELEGANCE</span>
        </div>

      </div>

      <div className="souk-home-hero__fallback-visual">

        <div className="souk-home-hero__main-photo">
          <img
            src={heroImage}
            alt="Elegant Souk embroidered fashion collection"
            fetchPriority="high"
          />
        </div>

        <div className="souk-home-hero__detail-photo">
          <img
            src={detailImage}
            alt="Souk fashion styling detail"
            loading="lazy"
          />
        </div>

        <div className="souk-home-hero__image-badge">
          <span>THE SOUK EDIT</span>
          <strong>Timeless.</strong>
          <strong>Distinctive.</strong>
        </div>

        <div className="souk-home-hero__vertical-note">
          STYLE WITH CHARACTER
        </div>

      </div>

      <div className="souk-home-hero__fallback-number">
        SOUK / 2026
      </div>

    </section>
  );
}

export default function BannerSlider() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let mounted = true;

    const fetchBanners = async () => {
      try {
        const { data } = await getActiveBanners();

        if (!mounted) return;

        const bannerData = Array.isArray(data?.banners)
          ? data.banners.filter((banner) => banner?.image)
          : [];

        setBanners(bannerData);
        setActiveIndex(0);
      } catch (error) {
        if (mounted) {
          setBanners([]);
        }

        console.error("Banner loading error:", error);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchBanners();

    return () => {
      mounted = false;
    };
  }, []);

  // Automatic slide movement.
  useEffect(() => {
    if (banners.length <= 1) {
      return undefined;
    }

    const interval = setInterval(() => {
      setActiveIndex((previous) =>
        (previous + 1) % banners.length
      );
    }, 5500);

    return () => clearInterval(interval);
  }, [banners.length]);

  // Show a designed fallback while loading or
  // when the admin has not uploaded active banners.
  if (loading || banners.length === 0) {
    return <DefaultHero />;
  }

  return (
    <section
      className="souk-home-hero souk-home-hero--managed"
      aria-label="Featured fashion collection"
    >

      <div className="souk-home-hero__managed-slides">

        {banners.map((banner, index) => (
          <article
            key={banner._id || index}
            className={`souk-home-hero__managed-slide ${
              activeIndex === index ? "is-active" : ""
            }`}
            aria-hidden={activeIndex !== index}
          >

            <img
              src={banner.image}
              alt={
                banner.title ||
                "Souk Fashion House collection"
              }
              className="souk-home-hero__managed-image"
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "low"}
              decoding="async"
            />

            <div className="souk-home-hero__managed-overlay" />

            <div className="souk-home-hero__managed-content">

              <span className="souk-home-hero__eyebrow">
                <span />
                SOUK FASHION HOUSE
                <span />
              </span>

              <h1>
                {banner.title ||
                  "A collection of timeless elegance"}
              </h1>

              {banner.subtitle && (
                <p>{banner.subtitle}</p>
              )}

              <Link
                to={banner.buttonLink || "/shop"}
                className="souk-home-hero__primary"
              >
                {banner.buttonText || "Explore Collection"}
                <ArrowUpRight size={18} />
              </Link>

            </div>

            <div className="souk-home-hero__managed-label">
              NEW COLLECTION
            </div>

          </article>
        ))}

      </div>

      {banners.length > 1 && (
        <div className="souk-home-hero__dots">
          {banners.map((banner, index) => (
            <button
              key={banner._id || index}
              type="button"
              className={
                activeIndex === index ? "is-active" : ""
              }
              aria-label={`Show banner ${index + 1}`}
              aria-current={
                activeIndex === index ? "true" : undefined
              }
              onClick={() => setActiveIndex(index)}
            >
              <span>
                {String(index + 1).padStart(2, "0")}
              </span>
            </button>
          ))}
        </div>
      )}

    </section>
  );
}
