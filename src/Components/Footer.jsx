
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
    FaInstagram,
    FaWhatsapp,
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
} from "react-icons/fa";

import {
    ArrowUpRight,
    Heart,
    ShieldCheck,
    Truck,
} from "lucide-react";

import { getCategories } from "../admin/services/adminApi";

const INSTAGRAM_URL =
    "https://www.instagram.com/soukfashionhouse?gwpx=ZXg5ZjhjNXdzM2U0";

const WHATSAPP_URL =
    "https://wa.me/919355737759";

const PHONE_NUMBER =
    "+91 9355737759";

const EMAIL_ADDRESS =
    "support@soukfashion.com";

const SHOP_LINKS = [
    {
        label: "Shawls",
        keywords: ["shawl"],
        fallback: "/shop?search=shawl",
    },
    {
        label: "kurti",
        keywords: ["kurti", "kurti"],
        fallback: "/shop?search=kurti",
    },
    {
        label: "Suits",
        keywords: ["suit"],
        fallback: "/shop?search=suit",
    },
];

export default function Footer() {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        let active = true;

        const loadCategories = async () => {
            try {
                const { data } = await getCategories();

                if (active) {
                    setCategories(
                        Array.isArray(data?.categories)
                            ? data.categories
                            : []
                    );
                }
            } catch (error) {
                console.error(
                    "Footer category loading error:",
                    error
                );
            }
        };

        loadCategories();

        return () => {
            active = false;
        };
    }, []);

    const shopLinks = useMemo(() => {
        return SHOP_LINKS.map((link) => {
            const matchedCategory = categories.find(
                (category) => {
                    const searchableText = [
                        category?.name,
                        category?.slug,
                    ]
                        .filter(Boolean)
                        .join(" ")
                        .toLowerCase();

                    return link.keywords.some((keyword) =>
                        searchableText.includes(keyword)
                    );
                }
            );

            return {
                ...link,
                url: matchedCategory?.slug
                    ? `/category/${matchedCategory.slug}`
                    : link.fallback,
            };
        });
    }, [categories]);

    return (
        <footer className="souk-site-footer">

            <div className="souk-site-footer__container">

                {/* Main footer */}
                <div className="souk-site-footer__grid">

                    {/* Brand */}
                    <div className="souk-site-footer__brand">

                        <Link
                            to="/"
                            className="souk-site-footer__logo"
                            aria-label="Souk Fashion House home"
                        >
                            Souk<span>.</span>
                        </Link>

                        <span className="souk-site-footer__brand-caption">
                            THE HOUSE OF FASHION
                        </span>

                        <p className="souk-site-footer__description">
                            Trendy, elegant and timeless pieces,
                            thoughtfully selected for your personal style.
                            Discover fashion that feels like you,
                            delivered across India.
                        </p>

                        <div className="souk-site-footer__socials">

                            <a
                                href={INSTAGRAM_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Follow Souk Fashion House on Instagram"
                                title="Instagram"
                            >
                                <FaInstagram />
                            </a>

                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Chat with Souk Fashion House on WhatsApp"
                                title="WhatsApp"
                            >
                                <FaWhatsapp />
                            </a>

                        </div>

                        <span className="souk-site-footer__handle">
                            @soukfashionhouse
                        </span>

                    </div>


                    {/* Shop */}
                    <div className="souk-site-footer__column">

                        <h3>Shop</h3>

                        <ul>
                            {shopLinks.map((item) => (
                                <li key={item.label}>
                                    <Link to={item.url}>
                                        {item.label}
                                        <ArrowUpRight size={12} />
                                    </Link>
                                </li>
                            ))}

                            <li>
                                <Link to="/shop?sort=newest">
                                    New Arrivals
                                    <ArrowUpRight size={12} />
                                </Link>
                            </li>

                            <li>
                                <Link to="/shop">
                                    Shop All
                                    <ArrowUpRight size={12} />
                                </Link>
                            </li>
                        </ul>

                    </div>


                    {/* Company */}
                    <div className="souk-site-footer__column">

                        <h3>Discover</h3>

                        <ul>
                            <li>
                                <Link to="/story">
                                    Our Story
                                    <ArrowUpRight size={12} />
                                </Link>
                            </li>

                            <li>
                                <Link to="/about">
                                    About Us
                                    <ArrowUpRight size={12} />
                                </Link>
                            </li>

                            <li>
                                <Link to="/contact">
                                    Contact
                                    <ArrowUpRight size={12} />
                                </Link>
                            </li>

                            <li>
                                <Link to="/blog">
                                    Blog
                                    <ArrowUpRight size={12} />
                                </Link>
                            </li>

                            <li>
                                <Link to="/privacy-policy">
                                    Privacy Policy
                                    <ArrowUpRight size={12} />
                                </Link>
                            </li>
                        </ul>

                    </div>


                    {/* Contact */}
                    <div className="souk-site-footer__column souk-site-footer__contact">

                        <h3>Get in Touch</h3>

                        <p className="souk-site-footer__contact-intro">
                            We're always happy to help you find
                            your next favourite piece.
                        </p>

                        <a
                            className="souk-site-footer__contact-item"
                            href="https://www.google.com/maps/search/?api=1&query=New+Delhi+India"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <FaMapMarkerAlt />
                            <span>New Delhi, India</span>
                        </a>

                        <a
                            className="souk-site-footer__contact-item"
                            href="tel:+919355737759"
                        >
                            <FaPhoneAlt />
                            <span>{PHONE_NUMBER}</span>
                        </a>

                        <a
                            className="souk-site-footer__contact-item"
                            href={`mailto:${EMAIL_ADDRESS}`}
                        >
                            <FaEnvelope />
                            <span>{EMAIL_ADDRESS}</span>
                        </a>

                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="souk-site-footer__whatsapp-link"
                        >
                            <FaWhatsapp />
                            Message us on WhatsApp
                            <ArrowUpRight size={14} />
                        </a>

                    </div>

                </div>


                {/* Shopping assurance */}
                <div className="souk-site-footer__assurance">

                    <div>
                        <Truck size={17} />
                        <span>Delivery Across India</span>
                    </div>

                    <div>
                        <Heart size={17} />
                        <span>Thoughtfully Curated</span>
                    </div>

                    <div>
                        <ShieldCheck size={17} />
                        <span>Secure Shopping</span>
                    </div>

                </div>


                {/* Bottom footer */}
                <div className="souk-site-footer__bottom">

                    <span>
                        © {new Date().getFullYear()} Souk Fashion House.
                        All Rights Reserved.
                    </span>

                    <Link to="/privacy-policy">
                        Your Privacy Matters
                        <ArrowUpRight size={12} />
                    </Link>

                </div>

            </div>

        </footer>
    );
}
