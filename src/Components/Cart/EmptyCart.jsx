
import React from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

export default function EmptyCart() {
  return (
    <section
      className="sf-cart-empty"
      aria-labelledby="sf-cart-empty-title"
    >
      <div className="sf-cart-empty-icon">
        <ShoppingBag
          size={34}
          strokeWidth={1.4}
        />
      </div>

      <span className="sf-cart-eyebrow">
        A LITTLE ROOM FOR SOMETHING LOVELY
      </span>

      <h2 id="sf-cart-empty-title">
        Your bag is waiting
      </h2>

      <p>
        You haven't added anything yet.
        Explore the collection and find a piece
        that feels like you.
      </p>

      <Link
        to="/shop"
        className="sf-cart-empty-button"
      >
        Explore the collection
        <ArrowRight size={17} />
      </Link>
    </section>
  );
}
