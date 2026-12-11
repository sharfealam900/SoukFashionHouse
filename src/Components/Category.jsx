import React from "react";
import { Link } from "react-router-dom";

import Dupatta from "../assets/Dupatta.jpg";
import Kurti from "../assets/Kurti.jpg";
import Shawl from "../assets/Shawl.jpg";
import Stole from "../assets/Stole.jpg";

export default function Category() {
    const categories = [
        {
            id: 1,
            number: "01",
            name: "Kashmiri Shawls",
            image: Shawl,
            slug: "kashmiri-shawls",
        },
        {
            id: 2,
            number: "02",
            name: "Kurti",
            image: Kurti,
            slug: "kurti",
        },
        {
            id: 3,
            number: "03",
            name: "Embroidery Dupatta",
            image: Dupatta,
            slug: "embroidery-dupatta",
        },
        {
            id: 4,
            number: "04",
            name: "Embroidery Stole",
            image: Stole,
            slug: "embroidery-stole",
        },
    ];

    return (
        <section className="luxury-categories-section">
            <div className="container">
                <div className="luxury-category-header">
                    <div className="luxury-category-heading">
                        <span>THE COLLECTION</span>

                        <h2>Shop by Category</h2>

                        <p>
                            Explore thoughtfully crafted collections
                            inspired by timeless Indian artistry,
                            refined fabrics, and contemporary elegance.
                        </p>
                    </div>

                    <div className="luxury-category-mark">
                        <span>EST.</span>
                        <strong>SFH</strong>
                        <span>COLLECTION</span>
                    </div>
                </div>

                <div className="luxury-category-grid">
                    {categories.map((item) => (
                        <Link
                            to={`/category/${item.slug}`}
                            className="luxury-category-card"
                            key={item.id}
                        >
                            <div className="luxury-category-image">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    loading="lazy"
                                />

                                <div className="luxury-category-gradient" />

                                <span className="luxury-category-number">
                                    {item.number}
                                </span>

                                <span className="luxury-category-label">
                                    COLLECTION
                                </span>

                                <div className="luxury-category-content">
                                    <span className="luxury-category-line" />

                                    <h3>{item.name}</h3>

                                    <div className="luxury-category-explore">
                                        <span>Explore</span>

                                        <span className="luxury-category-arrow">
                                            →
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}