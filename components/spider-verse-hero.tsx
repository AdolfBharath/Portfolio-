"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const CHARACTERS = [
  { id: "miles", label: "MILES MORALES" },
  { id: "peter", label: "PETER PARK" },
  { id: "gwen",  label: "GWEN STACY" },
  { id: "ham",   label: "SPIDER-HAM" },
  { id: "noir",  label: "SPIDER-NOIR" },
  { id: "peni",  label: "PENI PARKER" },
];

const NAV_LINKS = ["HOME", "MEET THE SPIDERS", "GALLERY", "COMICS", "OTHER WORLDS"];

function NavBar({ activeNav = "MEET THE SPIDERS" }: { activeNav?: string }) {
  return (
    <div className="sv-nav">
      <div className="sv-nav-brand">
        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="sv-nav-spider">
          <path d="M10 1a1 1 0 00-1 1v1.6A5.5 5.5 0 005.3 6L3.7 5a1 1 0 00-1 1.7L4 7.8A5.4 5.4 0 003.5 10H2a1 1 0 000 2h1.5c.1.8.3 1.5.6 2.2L2.7 15.3a1 1 0 001 1.7l1.6-1A5.5 5.5 0 009 17.9V19a1 1 0 002 0v-1.1a5.5 5.5 0 003.7-1.9l1.6 1a1 1 0 001-1.7l-1.4-1.1c.3-.7.5-1.4.6-2.2H18a1 1 0 000-2h-1.5A5.4 5.4 0 0016 8l1.3-1.3a1 1 0 00-1-1.7L14.7 6A5.5 5.5 0 0011 3.6V2a1 1 0 00-1-1zm0 6a3 3 0 110 6 3 3 0 010-6z"/>
        </svg>
      </div>
      <nav className="sv-nav-links" aria-label="Section navigation">
        {NAV_LINKS.map((link) => {
          const isActive = link === activeNav;
          const hasArrow = link !== "HOME";
          return (
            <span key={link} className={`sv-nav-link${isActive ? " active" : ""}`}>
              {link}
              {hasArrow && <ChevronDown size={11} />}
            </span>
          );
        })}
      </nav>
    </div>
  );
}

function BottomDock({
  active,
  exclude,
  onSelect,
  thumbOverride,
}: {
  active: string;
  exclude?: string;
  onSelect: (id: string) => void;
  thumbOverride?: Record<string, string>;
}) {
  const visible = exclude
    ? CHARACTERS.filter((c) => c.id !== exclude)
    : CHARACTERS;

  return (
    <div className="sv-dock" role="tablist">
      {visible.map((ch) => {
        const isActive = ch.id === active;
        const thumb = thumbOverride?.[ch.id] ?? `${base}/images/thumb_${ch.id}.png`;
        return (
          <button
            key={ch.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(ch.id)}
            className={`sv-dock-btn${isActive ? " active" : ""}`}
          >
            {isActive && (
              <span className="sv-dock-avatar">
                <img src={thumb} alt={ch.label} className="sv-dock-avatar-img" />
              </span>
            )}
            <span className="sv-dock-label">{ch.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ── Individual card data ───────────────────────────────────────────────── */
interface CardData {
  id: string;
  stickerColor: string;
  stickerName: string;
  heroTitle: string;
  titleBg: string;
  titleShadow: string;
  bio: string;
  ctaColor: string;
  charImg: string;
  charSide: "right" | "left";
  dockExclude?: string;
  thumbOverride?: Record<string, string>;
}

const CARDS: CardData[] = [
  {
    id: "miles",
    stickerColor: "#df2533",
    stickerName: "Miles Morales",
    heroTitle: "SPIDER-MAN",
    titleBg: "#0a1a3a",
    titleShadow: "#0a1a3a",
    bio: "Curabitur in fringilla mi. Aenean ac libero vel felis hendrerit auctor. Donec mattis, quam in feugiat posuere, felis dui imperdiet neque, non sodales erat turpis vitae sapien. Pellentesque imperdiet. Cras congue sem erat, id tempus enim luctus quis.",
    ctaColor: "#df2533",
    charImg: `${base}/images/miles-mart.png`,
    charSide: "right",
    dockExclude: "miles",
    thumbOverride: {
      peter: `${base}/images/thumb_peter.png`,
      gwen: `${base}/images/thumb_gwen.png`,
      ham: `${base}/images/thumb_ham.png`,
      noir: `${base}/images/thumb_noir.png`,
      peni: `${base}/images/thumb_peni.png`,
    },
  },
  {
    id: "peter",
    stickerColor: "#df2533",
    stickerName: "Peter Parker",
    heroTitle: "SPIDER-MAN",
    titleBg: "#0a2050",
    titleShadow: "#0a2050",
    bio: "Phasellus laoreet sed a lectus posuere, eu faucibus risus viverra. Etiam at leo nec arcu mattis porta condimentum eu elit. Donec et commodo dolor. Proin adipiscing, justo non semper lobortis, tellus risus imperdiet ante, auctor dapibus tellus enim eget mi.",
    ctaColor: "#df2533",
    charImg: `${base}/images/spiderman_22.png`,
    charSide: "left",
    dockExclude: "peter",
    thumbOverride: {
      miles: `${base}/images/thumb_miles.png`,
      gwen: `${base}/images/thumb_gwen.png`,
      ham: `${base}/images/thumb_ham.png`,
      noir: `${base}/images/thumb_noir.png`,
      peni: `${base}/images/thumb_peni.png`,
    },
  },
  {
    id: "gwen",
    stickerColor: "#00b4d8",
    stickerName: "Gwen Stacy",
    heroTitle: "SPIDER-GWEN",
    titleBg: "#6a0080",
    titleShadow: "#6a0080",
    bio: "Donec pharetra finibus mauris, sit amet molestie massa posuere nec. Donec luctus orci dapibus eget condimentum ut, egestas in lorem. Etiam ut fermentum velit. Praesent fringilla eu ligula sed maximus. Morbi vitae velit rhoncus, faucibus risus quis.",
    ctaColor: "#a200c8",
    charImg: `${base}/images/gwen_render.png`,
    charSide: "right",
    dockExclude: "gwen",
    thumbOverride: {
      miles: `${base}/images/thumb_miles.png`,
      peter: `${base}/images/thumb_peter.png`,
      ham: `${base}/images/thumb_ham.png`,
      noir: `${base}/images/thumb_noir.png`,
      peni: `${base}/images/thumb_peni.png`,
    },
  },
];

/* ── Main Component ─────────────────────────────────────────────────────── */
export default function SpiderVerseHero() {
  const [activeCard, setActiveCard] = useState(0);
  const card = CARDS[activeCard];

  const goTo = (id: string) => {
    const idx = CARDS.findIndex((c) => c.id === id);
    if (idx !== -1) setActiveCard(idx);
  };

  return (
    <section className="sv-root" aria-label="Spider-Verse Character Showcase">

      {/* ── Ceiling web + hanging spider ── */}
      <div className="sv-ceiling">
        <div className="sv-thread" aria-hidden="true" />
        <div className="sv-hanging-wrap" aria-hidden="true">
          <img
            src={`${base}/images/spider_hanging.png`}
            alt=""
            className="sv-hanging-img"
          />
        </div>

        {/* MEET THE SPIDER badge */}
        <div className="sv-badge-row">
          <div className="sv-badge" aria-hidden="true">
            <span>MEET THE SPIDER</span>
          </div>
        </div>
      </div>

      {/* ── 3 Stacked cards connected by thread ── */}
      <div className="sv-cards-wrap">
        {/* Vertical thread running through all cards */}
        <div className="sv-cards-thread" aria-hidden="true" />

        {CARDS.map((c, i) => (
          <article
            key={c.id}
            className={`sv-card${activeCard === i ? " sv-card--active" : ""}`}
            onClick={() => setActiveCard(i)}
            role="region"
            aria-label={c.stickerName}
            style={{ cursor: activeCard === i ? "default" : "pointer" }}
          >
            <NavBar activeNav="MEET THE SPIDERS" />

            <div className={`sv-card-body sv-card-body--${c.charSide}`}>

              {/* ── LEFT content ── */}
              {c.charSide === "right" && (
                <div className="sv-content">
                  <Sticker color={c.stickerColor} name={c.stickerName} />
                  <TitlePlate title={c.heroTitle} bg={c.titleBg} />
                  <p className="sv-bio">{c.bio}</p>
                  <CtaBtn color={c.ctaColor} href="#about">READ MORE</CtaBtn>
                </div>
              )}

              {/* ── Character art ── */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={c.id + "art"}
                  className={`sv-art sv-art--${c.charSide}`}
                  initial={{ opacity: 0, x: c.charSide === "right" ? 40 : -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <img
                    src={c.charImg}
                    alt={c.stickerName}
                    className="sv-art-img"
                    loading={i === 0 ? "eager" : "lazy"}
                  />
                </motion.div>
              </AnimatePresence>

              {/* ── RIGHT content (for Peter / left-side-art cards) ── */}
              {c.charSide === "left" && (
                <div className="sv-content sv-content--right">
                  <Sticker color={c.stickerColor} name={c.stickerName} align="right" />
                  <TitlePlate title={c.heroTitle} bg={c.titleBg} />
                  <p className="sv-bio">{c.bio}</p>
                  <CtaBtn color={c.ctaColor} href="#about">READ MORE</CtaBtn>
                </div>
              )}
            </div>

            {/* Bottom dock */}
            <BottomDock
              active={c.id}
              exclude={c.dockExclude}
              onSelect={goTo}
              thumbOverride={c.thumbOverride}
            />
          </article>
        ))}
      </div>
    </section>
  );
}

/* ── Sub-components ──────────────────────────────────────────────────────── */

function Sticker({
  color,
  name,
  align = "left",
}: {
  color: string;
  name: string;
  align?: "left" | "right";
}) {
  return (
    <div className={`sv-sticker${align === "right" ? " sv-sticker--right" : ""}`}>
      <div className="sv-sticker-top" style={{ background: color }}>
        <span className="sv-sticker-hello">Hello</span>
        <span className="sv-sticker-sub">my name is</span>
      </div>
      <div className="sv-sticker-body">
        <span className="sv-sticker-name">{name}</span>
      </div>
    </div>
  );
}

function TitlePlate({ title, bg }: { title: string; bg: string }) {
  return (
    <div className="sv-title-wrap">
      <div className="sv-title-box" style={{ background: bg }}>
        <h2 className="sv-title">{title}</h2>
      </div>
    </div>
  );
}

function CtaBtn({
  color,
  href,
  children,
}: {
  color: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="sv-cta"
      style={{ background: color }}
    >
      {children}
    </a>
  );
}
