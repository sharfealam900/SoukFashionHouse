
import React from "react";

import "./Home.css";

import SEO from "../Components/SEO";
import Navbar from "../Components/Navbar";
import Story from "../Components/Story";
import Instagram from "../Components/Instagrams/Instagram";
import Testimonial from "../Components/Testimonial";
import Newsletter from "../Components/Newsletter";
import Footer from "../Components/Footer";

import WhatsappButton from "../Components/Buttons/WhatsappButton";
import BackToTop from "../Components/Buttons/BackToTop";

import Category from "../Components/Category";
import TopTicker from "../Components/TopTicker";

import BestSeller from "../Components/Product/BestSeller";
import NewArrival from "../Components/Product/NewArrival";

import BannerSlider from "../admin/components/BannerSlider";

import OrganizationSchema from "../Components/SEO/OrganizationSchema";
import WebsiteSchema from "../Components/SEO/WebsiteSchema";

import {
  Truck,
  ShieldCheck,
  Heart,
  MessageCircle,
} from "lucide-react";

function HomeAssurance() {
  const items = [
    {
      icon: Truck,
      title: "Delivery Across India",
      description: "Your favourite pieces, delivered to you",
    },
    {
      icon: Heart,
      title: "Thoughtfully Curated",
      description: "Collections selected with care",
    },
    {
      icon: ShieldCheck,
      title: "Secure Shopping",
      description: "A protected checkout experience",
    },
    {
      icon: MessageCircle,
      title: "Personal Assistance",
      description: "We're here to help on WhatsApp",
    },
  ];

  return (
    <section
      className="souk-home-assurance"
      aria-label="Shopping benefits"
    >
      <div className="souk-home-assurance__inner">
        {items.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              className="souk-home-assurance__item"
              key={item.title}
            >
              <span className="souk-home-assurance__icon">
                <Icon size={19} strokeWidth={1.5} />
              </span>

              <div>
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="souk-home-redesign">

      <SEO
        title="Souk Fashion House | Elegant Fashion & Modern Modesty"
        description="Discover elegant women's fashion, modern modest wear, premium fabrics, handcrafted embroidery and timeless collections at Souk Fashion House."
        keywords="Souk Fashion House, women's fashion, modest fashion, ethnic wear, kurtis, shawls, dupattas, Kashmiri fashion, embroidered clothing, Indian fashion"
        url="/"
      />

      <OrganizationSchema />
      <WebsiteSchema />

      <Navbar />

      <main className="souk-home-main">

        {/* 01 - Main editorial hero */}
        <BannerSlider />

        {/* 02 - Brand ticker */}
        <TopTicker />

        {/* 03 - Shopping benefits */}
        <HomeAssurance />

        {/* 04 - Shop categories */}
        <Category />

        {/* 05 - Best sellers */}
        <BestSeller />

        {/* 06 - Our brand story */}
        <Story />

        {/* 07 - Latest collections */}
        <NewArrival />

        {/* 08 - Instagram gallery */}
        <Instagram />

        {/* 09 - Customer experiences */}
        <Testimonial />

        {/* 10 - Newsletter */}
        <Newsletter />

      </main>

      <Footer />

      <WhatsappButton />
      <BackToTop />

    </div>
  );
}
