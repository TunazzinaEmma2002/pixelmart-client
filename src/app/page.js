
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  ShoppingBag,
  Sparkles,
  ArrowUpRight,
  Code2,
  Palette,
  Layers,
  WandSparkles,
  Menu,
  Heart,
  Zap,
  Star,
  Download,
  Monitor,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import styles from "./anime.module.css";

const products = [
  {
    id: 1,
    name: "Nexus UI Kit",
    category: "UI Kits",
    description: "A complete futuristic interface collection.",
    price: 24,
    oldPrice: 39,
    rating: "4.9",
    icon: Layers,
    color: "violet",
    tag: "BEST SELLER",
  },
  {
    id: 2,
    name: "DevFlow Dashboard",
    category: "Templates",
    description: "A powerful dashboard for modern creators.",
    price: 32,
    oldPrice: 49,
    rating: "4.8",
    icon: Monitor,
    color: "blue",
    tag: "POPULAR",
  },
  {
    id: 3,
    name: "Pixel Illustration Pack",
    category: "Graphics",
    description: "Creative assets to make your ideas shine.",
    price: 18,
    oldPrice: 29,
    rating: "5.0",
    icon: Palette,
    color: "pink",
    tag: "NEW DROP",
  },
];

const categories = [
  { name: "Source Code", count: "120+", icon: Code2 },
  { name: "UI Kits", count: "85+", icon: Layers },
  { name: "Graphics", count: "240+", icon: Palette },
  { name: "Templates", count: "95+", icon: Monitor },
];

function LoadingScreen() {
  return (
    <motion.div
      className={styles.loadingScreen}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.8 }}
    >
      <div className={styles.loaderGrid} />
      <div className={styles.loaderOrb}>
        <div className={styles.loaderOrbInner}>
          <ShoppingBag size={38} />
        </div>
      </div>

      <motion.div
        className={styles.loaderTitle}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        PIXEL<span>MART</span>
      </motion.div>

      <p className={styles.loaderSubtitle}>
        INITIALIZING DIGITAL UNIVERSE
      </p>

      <div className={styles.loaderTrack}>
        <motion.div
          className={styles.loaderProgress}
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
        />
      </div>

      <motion.span
        className={styles.loaderStatus}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      >
        LOADING EXPERIENCE...
      </motion.span>
    </motion.div>
  );
}

function ElectricButton({ children, primary = false, onClick }) {
  const [pulse, setPulse] = useState(false);

  function handleClick() {
    setPulse(true);
    window.setTimeout(() => setPulse(false), 650);
    onClick?.();
  }

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      className={`${styles.electricButton} ${
        primary ? styles.primaryButton : styles.secondaryButton
      } ${pulse ? styles.electricPulse : ""}`}
      whileHover={{ scale: 1.045, y: -3 }}
      whileTap={{ scale: 0.96 }}
    >
      <span className={styles.buttonContent}>{children}</span>
      <span className={styles.buttonFlash} />
    </motion.button>
  );
}

function FloatingProduct({ className, icon: Icon, label, detail }) {
  return (
    <motion.div
      className={`${styles.floatingProduct} ${className}`}
      animate={{ y: [0, -13, 0], rotate: [0, 1.5, 0] }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <div className={styles.floatIcon}>
        <Icon size={21} />
      </div>
      <div>
        <strong>{label}</strong>
        <span>{detail}</span>
      </div>
      <Sparkles size={15} className={styles.floatSpark} />
    </motion.div>
  );
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 2800);
    return () => window.clearTimeout(timer);
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  function toggleFavorite(id) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  return (
    <>
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>

      <main className={styles.page}>
        <div className={styles.ambientGlow} />

        <header className={styles.navbar}>
          <a href="#" className={styles.logo}>
            <span className={styles.logoMark}>
              <ShoppingBag size={21} />
            </span>
            PIXEL<span>MART</span>
          </a>

          <nav className={styles.navLinks}>
            <a href="#home">Home</a>
            <a href="#explore">Explore</a>
            <a href="#categories">Categories</a>
            <a href="#about">About</a>
          </nav>

          <div className={styles.navActions}>
            <button className={styles.iconButton} aria-label="Search">
              <Search size={19} />
            </button>
            <button className={styles.iconButton} aria-label="Shopping bag">
              <ShoppingBag size={19} />
            </button>
            <ElectricButton primary>Sign In <ArrowUpRight size={16} /></ElectricButton>
          </div>

          <button className={styles.mobileMenu} aria-label="Menu">
            <Menu />
          </button>
        </header>

        <section className={styles.hero} id="home">
          <div className={styles.heroGrid} />
          <div className={styles.heroGlowOne} />
          <div className={styles.heroGlowTwo} />

          <div className={styles.heroContent}>
            <motion.div
              className={styles.eyebrow}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.9 }}
            >
              <span className={styles.liveDot} />
              THE NEXT-GEN DIGITAL MARKETPLACE
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.05, duration: 0.8 }}
            >
              Your Ideas.
              <br />
              Your Digital
              <br />
              <span className={styles.gradientText}>Universe.</span>
            </motion.h1>

            <motion.p
              className={styles.heroDescription}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.25 }}
            >
              Discover premium digital products, creative assets, templates
              and tools. Everything you need to build something extraordinary.
            </motion.p>

            <motion.div
              className={styles.heroButtons}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.4 }}
            >
              <ElectricButton primary onClick={() => document.getElementById("explore")?.scrollIntoView({ behavior: "smooth" })}>
                Explore Marketplace <ArrowUpRight size={18} />
              </ElectricButton>
              <ElectricButton onClick={() => document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" })}>
                Discover Categories <Sparkles size={17} />
              </ElectricButton>
            </motion.div>

            <motion.div
              className={styles.heroStats}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3.65 }}
            >
              <div><strong>2.5K+</strong><span>Digital Products</span></div>
              <i />
              <div><strong>850+</strong><span>Creative Sellers</span></div>
              <i />
              <div><strong>4.9/5</strong><span>Customer Rating</span></div>
            </motion.div>
          </div>

          <div className={styles.digitalWorld}>
            <div className={styles.worldOrbit} />
            <div className={styles.worldOrbitTwo} />
            <div className={styles.worldCore}>
              <div className={styles.coreRing}>
                <div className={styles.coreLogo}>
                  <ShoppingBag size={47} />
                  <span>PIXELMART</span>
                </div>
              </div>
              <div className={styles.coreBeam} />
            </div>

            <FloatingProduct
              className={styles.floatOne}
              icon={Code2}
              label="Source Code"
              detail="Clean & powerful"
            />
            <FloatingProduct
              className={styles.floatTwo}
              icon={Palette}
              label="Creative Assets"
              detail="Made for creators"
            />
            <FloatingProduct
              className={styles.floatThree}
              icon={Layers}
              label="UI Components"
              detail="Design without limits"
            />

            <motion.div
              className={styles.miniPanel}
              animate={{ y: [0, 9, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className={styles.panelTop}>
                <span /><span /><span />
                <small>digital_world.jsx</small>
              </div>
              <div className={styles.codeLines}>
                <span><b>01</b> <em>const</em> universe = {"{"}</span>
                <span><b>02</b> &nbsp; creativity: <i>"∞"</i>,</span>
                <span><b>03</b> &nbsp; ideas: <i>"unlimited"</i>,</span>
                <span><b>04</b> &nbsp; future: <i>"yours"</i></span>
                <span><b>05</b> {"}"}</span>
              </div>
            </motion.div>

            <div className={styles.worldCaption}>
              <span className={styles.captionLine} />
              <span>EXPLORE THE DIGITAL DIMENSION</span>
            </div>
          </div>

          <div className={styles.heroBottomLine}>
            <span>SCROLL TO EXPLORE</span>
            <motion.div
              animate={{ scaleY: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span>01 / 04</span>
          </div>
        </section>

        <section className={styles.trustStrip}>
          <div><Zap size={19} /><span>Instant Digital Delivery</span></div>
          <div><ShieldCheck size={19} /><span>Secure Marketplace</span></div>
          <div><Download size={19} /><span>Easy Downloads</span></div>
          <div><Star size={19} /><span>Quality Products</span></div>
        </section>

        <section className={styles.section} id="categories">
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.sectionEyebrow}>EXPLORE THE UNIVERSE</span>
              <h2>Find your <span className={styles.gradientText}>creative zone.</span></h2>
            </div>
            <p>Everything creators need, collected in one digital space.</p>
          </div>

          <div className={styles.categoryGrid}>
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.a
                  href="#explore"
                  key={category.name}
                  className={styles.categoryCard}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 250 }}
                >
                  <div className={styles.categoryIcon}><Icon size={25} /></div>
                  <div>
                    <h3>{category.name}</h3>
                    <span>{category.count} products</span>
                  </div>
                  <ArrowUpRight className={styles.categoryArrow} size={19} />
                </motion.a>
              );
            })}
          </div>
        </section>

        <section className={styles.section} id="explore">
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.sectionEyebrow}>CURATED FOR YOU</span>
              <h2>Explore <span className={styles.gradientText}>digital drops.</span></h2>
            </div>
            <div className={styles.productSearch}>
              <Search size={17} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products..."
              />
            </div>
          </div>

          <div className={styles.filterRow}>
            {["All", "UI Kits", "Templates", "Graphics"].map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`${styles.filterButton} ${
                  activeCategory === category ? styles.activeFilter : ""
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className={styles.productGrid}>
            {filteredProducts.map((product) => {
              const Icon = product.icon;
              return (
                <motion.article
                  key={product.id}
                  className={styles.productCard}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -7 }}
                >
                  <div className={`${styles.productVisual} ${styles[product.color]}`}>
                    <span className={styles.productTag}>{product.tag}</span>
                    <button
                      className={styles.favoriteButton}
                      onClick={() => toggleFavorite(product.id)}
                      aria-label="Add to favorites"
                    >
                      <Heart
                        size={18}
                        fill={favorites.includes(product.id) ? "currentColor" : "none"}
                      />
                    </button>
                    <div className={styles.productArtwork}>
                      <Icon size={65} strokeWidth={1.2} />
                      <span>{product.category.toUpperCase()}</span>
                    </div>
                    <div className={styles.artworkGlow} />
                  </div>

                  <div className={styles.productInfo}>
                    <div className={styles.productMeta}>
                      <span>{product.category}</span>
                      <span><Star size={13} fill="currentColor" /> {product.rating}</span>
                    </div>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <div className={styles.productBottom}>
                      <div>
                        <strong>${product.price}</strong>
                        <del>${product.oldPrice}</del>
                      </div>
                      <button className={styles.addButton}>
                        <ShoppingBag size={16} /> Add to cart
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {filteredProducts.length === 0 && (
            <p className={styles.emptyMessage}>No products found. Try another search.</p>
          )}
        </section>

        <section className={styles.sellerSection} id="about">
          <div className={styles.sellerGlow} />
          <div className={styles.sellerContent}>
            <span className={styles.sectionEyebrow}>BUILT FOR CREATORS</span>
            <h2>Turn your creativity into <span className={styles.gradientText}>opportunity.</span></h2>
            <p>Share your digital creations with the world. Build your storefront and grow your creative business with PixelMart.</p>
            <ElectricButton primary>Become a Seller <ArrowUpRight size={18} /></ElectricButton>
          </div>
          <div className={styles.sellerVisual}>
            <div className={styles.sellerCircle}><Rocket size={65} /></div>
            <div className={styles.sellerOrbit} />
            <Sparkles className={styles.sellerSparkOne} />
            <Sparkles className={styles.sellerSparkTwo} />
          </div>
        </section>

        <footer className={styles.footer}>
          <a href="#" className={styles.logo}>
            <span className={styles.logoMark}><ShoppingBag size={20} /></span>
            PIXEL<span>MART</span>
          </a>
          <p>Discover. Create. Sell. Repeat.</p>
          <span>© 2026 PixelMart. All rights reserved.</span>
        </footer>
      </main>
    </>
  );
}
