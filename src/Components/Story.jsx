
import React from "react";
import { Link } from "react-router-dom";

import { ArrowUpRight, Sparkles } from "lucide-react";

import storyImage from "../assets/insta5.jpg";
import detailImage from "../assets/Stole.jpg";

export default function Story() {
  return (
    <section className="souk-home-story">

      <div className="souk-home-story__container">

        {/* Image composition */}
        <div className="souk-home-story__visual">

          <div className="souk-home-story__main-image">
            <img
              src={storyImage}
              alt="Souk Fashion House contemporary ethnic fashion"
              loading="lazy"
            />
          </div>

          <div className="souk-home-story__detail-image">
            <img
              src={detailImage}
              alt="Traditional embroidered fabric detail"
              loading="lazy"
            />
          </div>

          <div className="souk-home-story__seal">
            <Sparkles size={18} strokeWidth={1.3} />
            <span>THE SOUK</span>
            <strong>EDIT</strong>
          </div>

        </div>

        {/* Editorial copy */}
        <div className="souk-home-story__content">

          <span className="souk-home-story__eyebrow">
            OUR PHILOSOPHY
          </span>

          <h2>
            Tradition,
            <br />
            reimagined for
            <br />
            <em>you.</em>
          </h2>

          <div className="souk-home-story__rule" />

          <p>
            At Souk Fashion House, we celebrate the beauty
            of distinctive style. Our collections bring
            together expressive embroidery, considered
            fabrics and timeless silhouettes.
          </p>

          <p>
            From everyday favourites to pieces for
            special occasions, discover fashion selected
            to make your personal style feel effortless.
          </p>

          <blockquote>
            “Wear what feels like you.”
          </blockquote>

          <div className="souk-home-story__actions">

            <Link
              to="/story"
              className="souk-home-story__button"
            >
              Discover Our Story
              <ArrowUpRight size={18} />
            </Link>

            <Link
              to="/shop"
              className="souk-home-story__text-link"
            >
              Explore the shop
            </Link>

          </div>

          <span className="souk-home-story__signature">
            SOUK FASHION HOUSE
          </span>

        </div>

      </div>

    </section>
  );
}
