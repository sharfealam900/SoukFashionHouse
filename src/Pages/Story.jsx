
import React from "react";
import { Link } from "react-router-dom";

import {
    ArrowRight,
    ArrowUpRight,
    Heart,
    Sparkles,
    ShieldCheck,
    Truck,
    MessageCircle,
    ShoppingBag,
    CheckCircle2,
} from "lucide-react";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import SEO from "../Components/SEO";

import heroImage from "../assets/about/hero.jpg";
import storyImage from "../assets/about/story.jpg";
import kurtiImage from "../assets/about/kurti.jpg";
import shawlImage from "../assets/about/shawl.jpg";
import hijabImage from "../assets/about/hijab.jpg";
import coordImage from "../assets/about/coordset.jpg";


const collections = [
    {
        number: "01",
        title: "Embroidered Kurtis",
        subtitle: "Details that make a statement",
        description:
            "Explore expressive embroidery, graceful silhouettes and thoughtfully selected styles.",
        image: kurtiImage,
    },
    {
        number: "02",
        title: "Shawls & Stoles",
        subtitle: "An elegant finishing touch",
        description:
            "Discover beautiful shawls and stoles that bring colour and personality to your wardrobe.",
        image: shawlImage,
    },
    {
        number: "03",
        title: "Modest Fashion",
        subtitle: "Grace in every detail",
        description:
            "Explore hijabs and modest fashion pieces that bring together comfort and versatility.",
        image: hijabImage,
    },
    {
        number: "04",
        title: "Co-ord Sets",
        subtitle: "Effortless coordinated style",
        description:
            "Find coordinated pieces with expressive colours and contemporary styling.",
        image: coordImage,
    },
];

const values = [
    {
        number: "01",
        icon: Sparkles,
        title: "A Considered Collection",
        description:
            "Ethnic and contemporary fashion brought together in one destination.",
    },
    {
        number: "02",
        icon: Heart,
        title: "Details Worth Noticing",
        description:
            "Explore embroidery, patterns, colours and silhouettes that give every piece character.",
    },
    {
        number: "03",
        icon: ShieldCheck,
        title: "A Thoughtful Experience",
        description:
            "Browse product details, choose available options and shop online.",
    },
];

const shoppingSteps = [
    {
        icon: ShoppingBag,
        title: "Discover",
        description:
            "Browse the latest collections and find pieces that match your personal style.",
    },
    {
        icon: CheckCircle2,
        title: "Choose Your Style",
        description:
            "Explore product images, available colours and sizes before adding items to your bag.",
    },
    {
        icon: Truck,
        title: "Shop With Souk",
        description:
            "Place your order online and enjoy delivery across India.",
    },
];


const storyCSS = String.raw`

/* =====================================================
   SOUK FASHION HOUSE - STORY PAGE
   Complete styling inside Story.jsx
===================================================== */

.souk-story-page,
.souk-story-page * {
  box-sizing: border-box;
}

.souk-story-page {
  --ink: #29382e;
  --forest: #26382e;
  --gold: #ad8b58;
  --ivory: #faf9f5;
  --paper: #f0ede5;
  --muted: #807e74;
  --line: #e5dfd4;

  width: 100%;
  overflow: hidden;
  background: var(--ivory);
  color: var(--ink);
  font-family: "Jost", sans-serif;
}

.souk-story-page img {
  display: block;
  max-width: 100%;
  width: 100%;
}

.souk-story-page a {
  text-decoration: none;
}

.souk-story-container {
  width: min(1260px, calc(100% - 64px));
  margin: 0 auto;
}

.souk-story-eyebrow {
  display: inline-block;
  color: var(--gold);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: .23em;
}


/* ================= HERO ================= */

.souk-story-hero {
  padding: 42px 30px 75px;
  background: var(--paper);
}

.souk-story-hero__inner {
  display: grid;
  grid-template-columns: .95fr 1.05fr;
  align-items: center;
  gap: clamp(45px, 7vw, 100px);
  width: min(1320px, 100%);
  margin: auto;
}

.souk-story-hero__content {
  position: relative;
  z-index: 2;
}

.souk-story-breadcrumb {
  display: flex;
  gap: 10px;
  margin-bottom: 50px;
  color: #8c897f;
  font-size: 10px;
}

.souk-story-breadcrumb a {
  color: var(--ink);
}

.souk-story-hero h1 {
  margin: 18px 0 0;
  color: var(--ink);
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: clamp(57px, 6.3vw, 87px);
  font-weight: 500;
  line-height: .92;
  letter-spacing: -.055em;
}

.souk-story-hero h1 em {
  color: var(--gold);
  font-weight: 400;
}

.souk-story-hero__line {
  width: 48px;
  height: 1px;
  margin: 25px 0;
  background: var(--gold);
}

.souk-story-hero__content > p {
  max-width: 420px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.9;
}

.souk-story-hero__actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 22px;
  margin-top: 27px;
}

.souk-story-button {
  display: inline-flex;
  align-items: center;
  gap: 13px;
  min-height: 49px;
  padding: 0 17px;
  background: var(--forest);
  color: white;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .08em;
  transition: .25s;
}

.souk-story-button:hover {
  background: #405849;
  color: white;
  transform: translateY(-2px);
}

.souk-story-text-link {
  color: var(--ink);
  font-size: 10px;
  font-weight: 700;
}

.souk-story-text-link:hover {
  color: var(--gold);
}

.souk-story-hero__index {
  display: block;
  margin-top: 55px;
  color: #99948a;
  font-size: 8px;
  letter-spacing: .18em;
}

.souk-story-hero__visual {
  position: relative;
  height: 570px;
  min-width: 0;
}

.souk-story-hero__main-image {
  position: absolute;
  inset: 0 11% 0 3%;
  overflow: hidden;
  background: #dfd9cd;
}

.souk-story-hero__main-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 30%;
  transition: transform 1s ease;
}

.souk-story-hero__visual:hover .souk-story-hero__main-image img {
  transform: scale(1.035);
}

.souk-story-hero__small-image {
  position: absolute;
  right: 0;
  bottom: 34px;
  width: 40%;
  height: 42%;
  padding: 8px;
  background: var(--paper);
}

.souk-story-hero__small-image img {
  height: 100%;
  object-fit: cover;
}

.souk-story-hero__image-label {
  position: absolute;
  left: 0;
  bottom: 42px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 16px 19px;
  background: #fffdf7;
  box-shadow: 0 8px 25px rgba(0,0,0,.07);
}

.souk-story-hero__image-label span {
  color: var(--gold);
  font-size: 8px;
  font-weight: 800;
  letter-spacing: .16em;
}

.souk-story-hero__image-label strong {
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 19px;
  font-weight: 600;
  line-height: 1.05;
}

.souk-story-hero__vertical {
  position: absolute;
  top: 15px;
  right: -17px;
  color: #8d897f;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: .18em;
  writing-mode: vertical-rl;
}


/* ================= INTRODUCTION ================= */

.souk-story-introduction {
  padding: 100px 0 110px;
  background: #fbfaf7;
}

.souk-story-introduction__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 17px;
  border-bottom: 1px solid var(--line);
}

.souk-story-introduction__number {
  color: #999185;
  font-size: 8px;
  letter-spacing: .16em;
}

.souk-story-introduction__grid {
  display: grid;
  grid-template-columns: 1fr .83fr;
  gap: 90px;
  padding-top: 42px;
}

.souk-story-introduction__grid h2 {
  margin: 0;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: clamp(52px, 5.5vw, 73px);
  font-weight: 500;
  line-height: .98;
  letter-spacing: -.045em;
}

.souk-story-introduction__grid h2 em {
  color: var(--gold);
  font-weight: 400;
}

.souk-story-introduction__text p {
  margin: 0 0 16px;
  color: #74766d;
  font-size: 12px;
  line-height: 1.95;
}

.souk-story-inline-link {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin-top: 10px;
  color: var(--ink);
  font-size: 10px;
  font-weight: 800;
}

.souk-story-inline-link:hover {
  color: var(--gold);
}


/* ================= COLLECTIONS ================= */

.souk-story-collections {
  padding: 95px 0 105px;
  background: var(--paper);
}

.souk-story-section-heading {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 35px;
  margin-bottom: 36px;
}

.souk-story-section-heading h2 {
  margin: 10px 0 0;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: clamp(43px, 5vw, 63px);
  font-weight: 500;
  line-height: 1;
}

.souk-story-section-heading h2 em {
  color: var(--gold);
  font-weight: 400;
}

.souk-story-section-heading > p {
  max-width: 360px;
  margin: 0 0 5px;
  color: #858177;
  font-size: 12px;
  line-height: 1.8;
}

.souk-story-collection-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 17px;
}

.souk-story-collection-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  border: 1px solid #e7e0d5;
  background: #fffdf9;
  color: var(--ink);
  transition: .3s;
}

.souk-story-collection-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 13px 30px rgba(34,48,37,.08);
  color: var(--ink);
}

.souk-story-collection-image {
  position: relative;
  aspect-ratio: .79;
  overflow: hidden;
  background: #e7e1d7;
}

.souk-story-collection-image img {
  height: 100%;
  object-fit: cover;
  transition: transform .8s ease;
}

.souk-story-collection-card:hover .souk-story-collection-image img {
  transform: scale(1.06);
}

.souk-story-collection-number {
  position: absolute;
  top: 13px;
  left: 13px;
  color: white;
  font-size: 9px;
}

.souk-story-collection-arrow {
  position: absolute;
  right: 13px;
  bottom: 13px;
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  border-radius: 50%;
  background: white;
  color: var(--ink);
}

.souk-story-collection-card:hover .souk-story-collection-arrow {
  background: var(--forest);
  color: white;
}

.souk-story-collection-content {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 18px 15px;
}

.souk-story-collection-content > span:first-child {
  color: var(--gold);
  font-size: 8px;
  font-weight: 800;
  letter-spacing: .12em;
  text-transform: uppercase;
}

.souk-story-collection-content h3 {
  margin: 8px 0;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 23px;
  font-weight: 600;
  line-height: 1.1;
}

.souk-story-collection-content p {
  margin: 0 0 15px;
  color: #878278;
  font-size: 10px;
  line-height: 1.7;
}

.souk-story-collection-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid #eee9df;
  font-size: 9px;
  font-weight: 800;
}


/* ================= VALUES ================= */

.souk-story-details {
  padding: 100px 24px;
  background: var(--forest);
  color: white;
}

.souk-story-details__container {
  display: grid;
  grid-template-columns: .9fr 1fr;
  align-items: center;
  gap: clamp(50px, 8vw, 105px);
  width: min(1190px, 100%);
  margin: auto;
}

.souk-story-details__visual {
  position: relative;
  height: 550px;
  min-width: 0;
}

.souk-story-details__visual > img {
  height: 100%;
  object-fit: cover;
  object-position: center 28%;
}

.souk-story-details__stamp {
  position: absolute;
  right: -23px;
  bottom: 30px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  width: 102px;
  height: 102px;
  border: 1px solid #d6bd91;
  border-radius: 50%;
  background: var(--forest);
  color: #e0c69b;
}

.souk-story-details__stamp span {
  font-size: 7px;
  letter-spacing: .15em;
}

.souk-story-details__stamp strong {
  color: white;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 17px;
}

.souk-story-details__content > .souk-story-eyebrow {
  color: #d5b98b;
}

.souk-story-details__content h2 {
  margin: 17px 0 0;
  color: #fbf8ef;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: clamp(47px, 5vw, 66px);
  font-weight: 400;
  line-height: .98;
}

.souk-story-details__content h2 em {
  color: #d5b98b;
}

.souk-story-details__divider {
  width: 46px;
  height: 1px;
  margin: 25px 0;
  background: #d5b98b;
}

.souk-story-details__content > p {
  margin: 0 0 14px;
  color: rgba(247,244,234,.72);
  font-size: 11px;
  line-height: 1.9;
}

.souk-story-value-list {
  margin-top: 27px;
}

.souk-story-value {
  display: grid;
  grid-template-columns: 25px 34px minmax(0, 1fr);
  align-items: start;
  gap: 12px;
  padding: 15px 0;
  border-top: 1px solid rgba(255,255,255,.15);
}

.souk-story-value:last-child {
  border-bottom: 1px solid rgba(255,255,255,.15);
}

.souk-story-value__number {
  padding-top: 4px;
  color: #c9a878;
  font-size: 8px;
}

.souk-story-value__icon {
  display: grid;
  width: 32px;
  height: 32px;
  place-items: center;
  border: 1px solid rgba(220,195,153,.5);
  border-radius: 50%;
  color: #d9bd8f;
}

.souk-story-value h3 {
  margin: 0 0 5px;
  color: #f7f3e9;
  font-size: 11px;
}

.souk-story-value p {
  margin: 0;
  color: rgba(247,244,234,.61);
  font-size: 9px;
  line-height: 1.6;
}


/* ================= SHOPPING STEPS ================= */

.souk-story-experience {
  padding: 95px 0 100px;
  background: #fbfaf7;
}

.souk-story-experience-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 17px;
}

.souk-story-experience-card {
  min-width: 0;
  min-height: 205px;
  padding: 25px;
  border: 1px solid var(--line);
  background: white;
  transition: .25s;
}

.souk-story-experience-card:hover {
  transform: translateY(-4px);
  border-color: #cbb897;
}

.souk-story-experience-card__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  color: var(--gold);
}

.souk-story-experience-card__top > span {
  color: #a19b8e;
  font-size: 8px;
  letter-spacing: .15em;
}

.souk-story-experience-card h3 {
  margin: 0 0 10px;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 25px;
}

.souk-story-experience-card p {
  margin: 0;
  color: #838076;
  font-size: 10px;
  line-height: 1.8;
}

.souk-story-service-note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 11px;
  margin-top: 28px;
  padding: 16px;
  border: 1px solid var(--line);
  background: #f5f2eb;
  color: var(--gold);
}

.souk-story-service-note p {
  margin: 0;
  color: #77766d;
  font-size: 10px;
  line-height: 1.6;
}


/* ================= WHATSAPP SUPPORT ================= */

.souk-story-help {
  padding: 80px 24px;
  background: var(--paper);
}

.souk-story-help__container {
  display: grid;
  grid-template-columns: 1fr .8fr;
  align-items: center;
  gap: 70px;
  width: min(1150px, 100%);
  margin: auto;
}

.souk-story-help__copy h2 {
  margin: 15px 0;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: clamp(48px, 5vw, 64px);
  font-weight: 500;
  line-height: .98;
}

.souk-story-help__copy h2 em {
  color: var(--gold);
}

.souk-story-help__copy > p {
  max-width: 420px;
  color: #7c7b72;
  font-size: 12px;
  line-height: 1.85;
}

.souk-story-help__button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 48px;
  margin-top: 15px;
  padding: 0 14px;
  background: var(--forest);
  color: white;
  font-size: 10px;
  font-weight: 700;
  transition: .2s;
}

.souk-story-help__button:hover {
  background: #405849;
  color: white;
}

.souk-story-help__visual {
  position: relative;
  height: 350px;
  overflow: hidden;
  background: #ded9ce;
}

.souk-story-help__visual > img {
  height: 100%;
  object-fit: cover;
}

.souk-story-help__visual > div {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 24px;
  background: linear-gradient(transparent, rgba(22,35,27,.78));
  color: white;
}

.souk-story-help__visual > div span {
  font-size: 8px;
  letter-spacing: .17em;
}

.souk-story-help__visual > div strong {
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 25px;
  font-weight: 500;
}


/* ================= FINAL CTA ================= */

.souk-story-final {
  padding: 85px 24px;
  background: #fbfaf7;
}

.souk-story-final__inner {
  position: relative;
  width: min(1250px, 100%);
  margin: auto;
  padding: 75px 25px;
  overflow: hidden;
  background: var(--forest);
  text-align: center;
}

.souk-story-final__inner::before,
.souk-story-final__inner::after {
  content: "";
  position: absolute;
  width: 310px;
  height: 310px;
  border: 1px solid rgba(226,204,165,.15);
  border-radius: 50%;
}

.souk-story-final__inner::before {
  top: -180px;
  left: -110px;
}

.souk-story-final__inner::after {
  right: -130px;
  bottom: -210px;
}

.souk-story-final__inner > * {
  position: relative;
  z-index: 1;
}

.souk-story-final__inner > .souk-story-eyebrow {
  color: #d8bd91;
}

.souk-story-final__inner h2 {
  margin: 17px 0 13px;
  color: #faf7ed;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: clamp(47px, 5.3vw, 70px);
  font-weight: 400;
  line-height: .97;
}

.souk-story-final__inner h2 em {
  color: #d8bd91;
}

.souk-story-final__inner > p {
  color: rgba(255,255,255,.7);
  font-size: 11px;
}

.souk-story-final__button {
  display: inline-flex;
  align-items: center;
  gap: 13px;
  min-height: 49px;
  margin-top: 23px;
  padding: 0 19px;
  background: #e6d4b5;
  color: var(--forest);
  font-size: 10px;
  font-weight: 800;
  transition: .2s;
}

.souk-story-final__button:hover {
  transform: translateY(-2px);
  background: #f4e7d2;
  color: var(--forest);
}

.souk-story-final__bottom {
  margin-top: 55px;
  color: rgba(255,255,255,.4);
  font-size: 8px;
  letter-spacing: .2em;
}


/* ================= TABLET ================= */

@media (max-width: 1024px) {
  .souk-story-hero__inner {
    gap: 40px;
  }

  .souk-story-hero__visual {
    height: 480px;
  }

  .souk-story-collection-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .souk-story-introduction__grid {
    gap: 45px;
  }

  .souk-story-details__container {
    gap: 45px;
  }
}


/* ================= MOBILE ================= */

@media (max-width: 767px) {

  .souk-story-container {
    width: calc(100% - 32px);
  }

  .souk-story-hero {
    padding: 27px 16px 45px;
  }

  .souk-story-hero__inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }

  .souk-story-breadcrumb {
    margin-bottom: 28px;
    font-size: 9px;
  }

  .souk-story-hero h1 {
    font-size: clamp(47px, 12vw, 65px);
  }

  .souk-story-hero__content > p {
    font-size: 11px;
    line-height: 1.75;
  }

  .souk-story-hero__actions {
    gap: 13px;
    margin-top: 20px;
  }

  .souk-story-button {
    min-height: 44px;
    padding: 0 12px;
    gap: 8px;
    font-size: 9px;
  }

  .souk-story-hero__index {
    margin-top: 24px;
    font-size: 7px;
  }

  .souk-story-hero__visual {
    height: 390px;
  }

  .souk-story-hero__main-image {
    inset: 0 13% 0 0;
  }

  .souk-story-hero__small-image {
    right: 0;
    bottom: 22px;
    width: 41%;
    height: 41%;
    padding: 6px;
  }

  .souk-story-hero__image-label {
    bottom: 29px;
    padding: 11px 13px;
  }

  .souk-story-hero__image-label strong {
    font-size: 16px;
  }

  .souk-story-hero__vertical {
    right: -8px;
    font-size: 6px;
  }


  .souk-story-introduction {
    padding: 61px 0 68px;
  }

  .souk-story-introduction__grid {
    grid-template-columns: 1fr;
    gap: 21px;
    padding-top: 27px;
  }

  .souk-story-introduction__grid h2 {
    font-size: 48px;
  }

  .souk-story-introduction__text p {
    font-size: 11px;
    line-height: 1.8;
  }


  .souk-story-collections {
    padding: 61px 0 68px;
  }

  .souk-story-section-heading {
    display: block;
    margin-bottom: 24px;
  }

  .souk-story-section-heading h2 {
    font-size: 42px;
  }

  .souk-story-section-heading > p {
    margin-top: 12px;
    font-size: 10px;
  }

  .souk-story-collection-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .souk-story-collection-image {
    aspect-ratio: .76;
  }

  .souk-story-collection-number {
    top: 8px;
    left: 8px;
    font-size: 8px;
  }

  .souk-story-collection-arrow {
    width: 28px;
    height: 28px;
    right: 8px;
    bottom: 8px;
  }

  .souk-story-collection-content {
    padding: 11px 9px;
  }

  .souk-story-collection-content h3 {
    font-size: 18px;
  }

  .souk-story-collection-content p {
    font-size: 9px;
    line-height: 1.6;
  }

  .souk-story-collection-link {
    font-size: 8px;
  }


  .souk-story-details {
    padding: 62px 17px;
  }

  .souk-story-details__container {
    grid-template-columns: 1fr;
    gap: 36px;
  }

  .souk-story-details__visual {
    height: 390px;
    width: calc(100% - 12px);
  }

  .souk-story-details__stamp {
    right: -13px;
    bottom: 19px;
    width: 82px;
    height: 82px;
  }

  .souk-story-details__content h2 {
    font-size: 48px;
  }

  .souk-story-details__content > p {
    font-size: 10px;
  }

  .souk-story-value {
    grid-template-columns: 19px 30px minmax(0, 1fr);
    gap: 9px;
    padding: 13px 0;
  }

  .souk-story-value__icon {
    width: 29px;
    height: 29px;
  }


  .souk-story-experience {
    padding: 63px 0 68px;
  }

  .souk-story-experience-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .souk-story-experience-card {
    min-height: 0;
    padding: 18px;
  }

  .souk-story-experience-card__top {
    margin-bottom: 15px;
  }

  .souk-story-experience-card h3 {
    font-size: 22px;
  }

  .souk-story-experience-card p {
    font-size: 9px;
  }

  .souk-story-service-note {
    justify-content: flex-start;
    align-items: flex-start;
    padding: 13px;
  }

  .souk-story-service-note p {
    font-size: 9px;
  }


  .souk-story-help {
    padding: 61px 17px;
  }

  .souk-story-help__container {
    grid-template-columns: 1fr;
    gap: 27px;
  }

  .souk-story-help__copy h2 {
    font-size: 46px;
  }

  .souk-story-help__copy > p {
    font-size: 11px;
  }

  .souk-story-help__button {
    min-height: 44px;
    padding: 0 11px;
    gap: 8px;
    font-size: 9px;
  }

  .souk-story-help__visual {
    height: 280px;
  }


  .souk-story-final {
    padding: 55px 14px;
  }

  .souk-story-final__inner {
    padding: 55px 15px;
  }

  .souk-story-final__inner h2 {
    font-size: 43px;
  }

  .souk-story-final__inner > p {
    font-size: 10px;
  }

  .souk-story-final__bottom {
    margin-top: 39px;
    font-size: 6px;
    letter-spacing: .12em;
  }

}


/* ================= SMALL PHONES ================= */

@media (max-width: 380px) {

  .souk-story-hero {
    padding-right: 13px;
    padding-left: 13px;
  }

  .souk-story-hero h1 {
    font-size: 45px;
  }

  .souk-story-hero__visual {
    height: 345px;
  }

  .souk-story-introduction__grid h2,
  .souk-story-details__content h2 {
    font-size: 42px;
  }

  .souk-story-section-heading h2 {
    font-size: 38px;
  }

  .souk-story-collection-content h3 {
    font-size: 16px;
  }

  .souk-story-help__copy h2 {
    font-size: 41px;
  }

  .souk-story-final__inner h2 {
    font-size: 39px;
  }

}


/* ================= ACCESSIBILITY ================= */

@media (prefers-reduced-motion: reduce) {
  .souk-story-page *,
  .souk-story-page *::before,
  .souk-story-page *::after {
    animation: none !important;
    transition: none !important;
  }
}
`;


export default function Story() {
    return (
        <>
            <style>{storyCSS}</style>

            <SEO
                title="Our Story | Souk Fashion House"
                description="Discover Souk Fashion House, an online destination for embroidered kurtis, Kashmiri-inspired fashion, shawls, hijabs, co-ord sets and elegant ethnic wear."
                keywords="Souk Fashion House story, Indian ethnic fashion, embroidered kurtis, shawls, modest fashion, co-ord sets"
            />

            <Navbar />

            <main className="souk-story-page">

                {/* 01 - Editorial hero */}

                <section className="souk-story-hero">

                    <div className="souk-story-hero__inner">

                        <div className="souk-story-hero__content">

                            <div className="souk-story-breadcrumb">
                                <Link to="/">Home</Link>
                                <span>/</span>
                                <span>Our Story</span>
                            </div>

                            <span className="souk-story-eyebrow">
                                THE WORLD OF SOUK
                            </span>

                            <h1>
                                Fashion with
                                <br />
                                a sense of
                                <br />
                                <em>belonging.</em>
                            </h1>

                            <div className="souk-story-hero__line" />

                            <p>
                                An expression of personal style through
                                beautiful details, graceful silhouettes
                                and a considered collection of ethnic
                                and contemporary fashion.
                            </p>

                            <div className="souk-story-hero__actions">

                                <Link
                                    to="/shop"
                                    className="souk-story-button"
                                >
                                    Explore Our Collection
                                    <ArrowUpRight size={17} />
                                </Link>

                                <Link
                                    to="/contact"
                                    className="souk-story-text-link"
                                >
                                    Get in Touch
                                </Link>

                            </div>

                            <span className="souk-story-hero__index">
                                SOUK FASHION HOUSE — OUR STORY
                            </span>

                        </div>


                        <div className="souk-story-hero__visual">

                            <div className="souk-story-hero__main-image">
                                <img
                                    src={heroImage}
                                    alt="Souk Fashion House ethnic fashion collection"
                                    fetchPriority="high"
                                />
                            </div>

                            <div className="souk-story-hero__small-image">
                                <img
                                    src={storyImage}
                                    alt="Souk fashion styling"
                                    loading="lazy"
                                />
                            </div>

                            <div className="souk-story-hero__image-label">
                                <span>THE SOUK EDIT</span>
                                <strong>Elegance,</strong>
                                <strong>your way.</strong>
                            </div>

                            <span className="souk-story-hero__vertical">
                                A COLLECTION OF CHARACTER
                            </span>

                        </div>

                    </div>

                </section>


                {/* 02 - Brand introduction */}

                <section className="souk-story-introduction">

                    <div className="souk-story-container">

                        <div className="souk-story-introduction__top">

                            <span className="souk-story-eyebrow">
                                A CLOSER LOOK AT SOUK
                            </span>

                            <span className="souk-story-introduction__number">
                                01 — THE BRAND
                            </span>

                        </div>

                        <div className="souk-story-introduction__grid">

                            <h2>
                                An edit shaped
                                <br />
                                around <em>you.</em>
                            </h2>

                            <div className="souk-story-introduction__text">

                                <p>
                                    Souk Fashion House brings together
                                    a thoughtful mix of ethnic and
                                    contemporary fashion for women who
                                    appreciate individuality, colour
                                    and expressive details.
                                </p>

                                <p>
                                    From embroidered kurtis and
                                    Kashmiri-inspired phirans to elegant
                                    shawls, hijabs and coordinated sets,
                                    our store brings different styles
                                    together in one destination.
                                </p>

                                <p>
                                    Whether you are looking for something
                                    for everyday dressing or a piece for
                                    a special occasion, discover a
                                    collection that lets your style
                                    speak for itself.
                                </p>

                                <Link
                                    to="/shop"
                                    className="souk-story-inline-link"
                                >
                                    Discover the collection
                                    <ArrowRight size={16} />
                                </Link>

                            </div>

                        </div>

                    </div>

                </section>


                {/* 03 - Featured collections */}

                <section className="souk-story-collections">

                    <div className="souk-story-container">

                        <div className="souk-story-section-heading">

                            <div>
                                <span className="souk-story-eyebrow">
                                    FIND YOUR FAVOURITE
                                </span>

                                <h2>
                                    The Souk <em>Collection</em>
                                </h2>
                            </div>

                            <p>
                                Different expressions of fashion.
                                One place to discover your style.
                            </p>

                        </div>

                        <div className="souk-story-collection-grid">

                            {collections.map((item) => (
                                <Link
                                    to="/shop"
                                    className="souk-story-collection-card"
                                    key={item.number}
                                >

                                    <div className="souk-story-collection-image">

                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            loading="lazy"
                                        />

                                        <span className="souk-story-collection-number">
                                            {item.number}
                                        </span>

                                        <span className="souk-story-collection-arrow">
                                            <ArrowUpRight size={18} />
                                        </span>

                                    </div>

                                    <div className="souk-story-collection-content">

                                        <span>{item.subtitle}</span>

                                        <h3>{item.title}</h3>

                                        <p>{item.description}</p>

                                        <span className="souk-story-collection-link">
                                            Explore Collection
                                            <ArrowRight size={14} />
                                        </span>

                                    </div>

                                </Link>
                            ))}

                        </div>

                    </div>

                </section>


                {/* 04 - Brand values */}

                <section className="souk-story-details">

                    <div className="souk-story-details__container">

                        <div className="souk-story-details__visual">

                            <img
                                src={storyImage}
                                alt="Elegant styling from the Souk collection"
                                loading="lazy"
                            />

                            <div className="souk-story-details__stamp">
                                <Sparkles size={19} />
                                <span>THE ART OF</span>
                                <strong>DRESSING</strong>
                            </div>

                        </div>


                        <div className="souk-story-details__content">

                            <span className="souk-story-eyebrow">
                                STYLE IS IN THE DETAILS
                            </span>

                            <h2>
                                Not just what
                                <br />
                                you wear.
                                <br />
                                <em>How you feel.</em>
                            </h2>

                            <div className="souk-story-details__divider" />

                            <p>
                                We believe that personal style is about
                                more than following trends. It is about
                                finding colours, patterns and pieces
                                that feel natural to you.
                            </p>

                            <p>
                                Our collection brings together expressive
                                embroidery, graceful designs, versatile
                                styling and a variety of fashion choices.
                            </p>

                            <div className="souk-story-value-list">

                                {values.map((value) => {
                                    const Icon = value.icon;

                                    return (
                                        <div
                                            className="souk-story-value"
                                            key={value.number}
                                        >

                                            <span className="souk-story-value__number">
                                                {value.number}
                                            </span>

                                            <span className="souk-story-value__icon">
                                                <Icon size={18} strokeWidth={1.5} />
                                            </span>

                                            <div>
                                                <h3>{value.title}</h3>
                                                <p>{value.description}</p>
                                            </div>

                                        </div>
                                    );
                                })}

                            </div>

                        </div>

                    </div>

                </section>


                {/* 05 - Shopping experience */}

                <section className="souk-story-experience">

                    <div className="souk-story-container">

                        <div className="souk-story-section-heading">

                            <div>
                                <span className="souk-story-eyebrow">
                                    FROM DISCOVERY TO DELIVERY
                                </span>

                                <h2>
                                    Shopping made <em>simple.</em>
                                </h2>
                            </div>

                            <p>
                                Explore, choose and shop your favourite
                                pieces with a convenient online
                                shopping experience.
                            </p>

                        </div>

                        <div className="souk-story-experience-grid">

                            {shoppingSteps.map((step, index) => {
                                const Icon = step.icon;

                                return (
                                    <article
                                        className="souk-story-experience-card"
                                        key={step.title}
                                    >

                                        <div className="souk-story-experience-card__top">

                                            <span>
                                                STEP {String(index + 1).padStart(2, "0")}
                                            </span>

                                            <Icon size={24} strokeWidth={1.4} />

                                        </div>

                                        <h3>{step.title}</h3>

                                        <p>{step.description}</p>

                                    </article>
                                );
                            })}

                        </div>

                        <div className="souk-story-service-note">
                            <Truck size={19} />

                            <p>
                                Discover your favourite styles and order
                                online with delivery available across India.
                            </p>
                        </div>

                    </div>

                </section>


                {/* 06 - WhatsApp assistance */}

                <section className="souk-story-help">

                    <div className="souk-story-help__container">

                        <div className="souk-story-help__copy">

                            <span className="souk-story-eyebrow">
                                WE ARE HERE TO HELP
                            </span>

                            <h2>
                                A little help
                                <br />
                                goes a <em>long way.</em>
                            </h2>

                            <p>
                                Need help exploring a product, choosing
                                a size or understanding your order?
                                Get in touch with Souk Fashion House.
                            </p>

                            <a
                                href="https://wa.me/919355737759"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="souk-story-help__button"
                            >
                                <MessageCircle size={17} />
                                Chat With Us on WhatsApp
                                <ArrowUpRight size={17} />
                            </a>

                        </div>

                        <div className="souk-story-help__visual">

                            <img
                                src={kurtiImage}
                                alt="Souk embroidered clothing collection"
                                loading="lazy"
                            />

                            <div>
                                <span>YOUR STYLE</span>
                                <strong>YOUR EXPRESSION.</strong>
                            </div>

                        </div>

                    </div>

                </section>


                {/* 07 - Final shopping CTA */}

                <section className="souk-story-final">

                    <div className="souk-story-final__inner">

                        <span className="souk-story-eyebrow">
                            YOUR NEXT FAVOURITE PIECE AWAITS
                        </span>

                        <h2>
                            Find something
                            <br />
                            that feels <em>like you.</em>
                        </h2>

                        <p>
                            Explore the latest collections at
                            Souk Fashion House.
                        </p>

                        <Link
                            to="/shop"
                            className="souk-story-final__button"
                        >
                            Shop the Collection
                            <ArrowUpRight size={18} />
                        </Link>

                        <div className="souk-story-final__bottom">
                            SOUK FASHION HOUSE · STYLE WITH CHARACTER
                        </div>

                    </div>

                </section>

            </main>

            <Footer />

        </>
    );
}
