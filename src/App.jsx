import StitchDivider from "./StitchDivider";
import Carousel from "./Carousel";
import "./App.css";
import Pic1 from './assets/Pic1.jpeg'
import Pic2 from './assets/Pic2.jpeg'
import Pic3 from './assets/Pic3.jpeg'
import Pic4 from './assets/Pic4.jpeg'
import Pic5 from './assets/Pic5.jpeg'
import Pic6 from './assets/Pic6.jpeg'
import Pic7 from './assets/Pic7.jpeg'
import Pic8 from './assets/Pic8.jpeg'
import Pic9 from './assets/Pic9.jpeg'
import ProfileImage from './assets/ProfileImage.jpeg'
// ---- Your portrait for the hero section ----
// 1. Put your photo at src/assets/anitha.jpg (or .png)
// 2. Uncomment the import below and set HERO_PHOTO to it.
// import anithaPhoto from "./assets/anitha.jpg";
const HERO_PHOTO = ProfileImage; // e.g. anithaPhoto

// ---- Customer work carousel (up to 20 photos) ----
// 1. Put your photos in src/assets/gallery/ (e.g. blouse-01.jpg ... blouse-20.jpg)
// 2. Import each one and replace the matching "src" below (keep src: null
//    for any slot without a photo yet — it will show a placeholder frame).
// import blouse01 from "./assets/gallery/blouse-01.jpg";
const GALLERY = [
  { src: Pic1, caption: "Bridal blouse — zari & bead work" },
  { src: Pic2, caption: "Designer blouse — mirror work" },
  { src: Pic3, caption: "Full bridal set — stone & sequin work" },
  { src: Pic4, caption: "Lehenga border — thread work" },
  { src: Pic5, caption: "Saree pallu — zari work" },
  { src: Pic6, caption: "Neckline design — bead work" },
  { src: Pic7, caption: "Sleeve pattern — sequin work" },
  { src: Pic8, caption: "Bridal blouse — stone work" },
  { src: Pic9, caption: "Customized outfit — mixed embroidery" },
];

const CRAFT = [
  "Bead Work",
  "Stone Work",
  "Zari Work",
  "Sequin Work",
  "Thread Work",
  "Mirror Work",
];

const SPECIALIZATIONS = [
  {
    title: "Bridal Blouses",
    text: "Full bridal design work with neat, durable finishing for the big day.",
  },
  {
    title: "Designer Blouses",
    text: "Custom embroidery patterns tailored to each customer's blouse design.",
  },
  {
    title: "Lehengas",
    text: "Hand embroidery across lehenga panels, borders, and dupattas.",
  },
  {
    title: "Sarees",
    text: "Aari work on saree borders, pallus, and blouse pieces.",
  },
  {
    title: "Neckline & Sleeve Design",
    text: "Detailed neckline patterns and sleeve work suited to each outfit.",
  },
  {
    title: "Customized Outfits",
    text: "Designs built around what the customer asks for, start to finish.",
  },
];

const STATS = [
  { value: "200 +", label: "Orders Completed" },
  { value: "40", label: "Bridal Orders" },
  { value: "4", label: "Years in Aari Work" },
  { value: "4 days", label: "Minimum Delivery" },
];

// ---- Contact details for orders ----
// Replace these with your real email and Instagram username.
const CONTACT = {
  email: "anusri0117@gmail.com",
  instagramHandle: "https://www.instagram.com/aniba_by157?igsh=MXY2aWN6NmcxdngzZw==",
};

const EXTRA_SKILLS = [
  {
    title: "Photography & Video Editing",
    text: "Extra skills that support full-service documentation of a client's outfit and day.",
  },
  {
    title: "Wedding Albums",
    text: "Basic working experience preparing wedding albums.",
  },
  {
    title: "Jewelry Making",
    text: "Government-certified course covering earrings, bangles, necklaces, and other accessories.",
  },
  {
    title: "AI Photo Editing & Print",
    text: "AI-generated photos, edited and delivered as printed outputs. 1 year of experience.",
  },
  {
    title: "Catalog Editing & Print Work",
    text: "4 years of experience in catalog photo editing and print work.",
  },
  {
    title: "Beautician Work",
    text: "Trained in beautician work alongside her design and embroidery skills.",
  },
];

function SectionLabel({ children }) {
  return <p className="section-label">{children}</p>;
}

function App() {
  return (
    <main className="page">
      {/* HERO */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-portrait">
            <div className="hero-portrait-ring">
              <div className="hero-portrait-inner">
                {HERO_PHOTO ? (
                  <img src={HERO_PHOTO} alt="A. Anitha" />
                ) : (
                  <svg
                    viewBox="0 0 64 64"
                    className="hero-portrait-placeholder"
                    aria-hidden="true"
                  >
                    <circle cx="32" cy="24" r="11" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    <path
                      d="M12 54c2-11 10-17 20-17s18 6 20 17"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </div>
            </div>
          </div>
          <p className="hero-eyebrow">Aari Embroidery &amp; Bridal Fashion Design</p>
          <h1 className="hero-name">
            <span className="hero-name-italic">Anitha</span>
          </h1>
          <p className="hero-place">Rajapalayam Taluk, Chokkanathanputhur</p>
          <p className="hero-line">
            200 + orders stitched with care, 40 of them worn down the aisle.
          </p>
          <div className="hero-stats">
            {STATS.map((s) => (
              <div className="hero-stat" key={s.label}>
                <span className="hero-stat-value">{s.value}</span>
                <span className="hero-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <StitchDivider id="stitch-hero" color="var(--gold-soft)" />
      </section>

      {/* ABOUT */}
      <section className="section about">
        <div className="section-inner">
          <SectionLabel>About</SectionLabel>
          <h2 className="section-title">A little about my journey</h2>
          <div className="about-grid">
            <p className="about-text">
              Hi, I'm Anitha, a skilled Aari artisan with a passion for fashion designing. Alongside my expertise in Aari work, I have training in beautician services and photography, and I'm continuously enhancing my fashion designing skills through online learning.
            </p>
            <p className="about-text">
              Since starting my Aari work journey in 2022, I've successfully completed 200 + orders, including 40 bridal projects. I specialize in delivering high-quality craftsmanship with excellent finishing and reliable on-time delivery, with a minimum turnaround time of 4 days.
            </p>
          </div>
          <p className="about-quote">
            Turning every outfit into a masterpiece with elegant and handcrafted Aari embroidery.
          </p>
          <div className="about-quote2">
            <p>
              💎 Specialized in:
              👰 Bridal Blouse Aari Work
              🌸 Designer Blouse Embroidery
              ✨ Custom Aari Designs
              🎨 Neat Finishing & Premium Quality
              ⏰ On-Time Delivery
            </p>
          </div>
          <p>
            With experience in creating beautifully handcrafted designs, I focus on precision, creativity, and customer satisfaction. Every stitch is crafted with care to make your special outfit truly unique
          </p>
        </div>
      </section>

      <StitchDivider id="stitch-1" color="var(--maroon-soft)" />

      {/* CRAFT / EMBROIDERY TYPES */}
      <section className="section craft">
        <div className="section-inner">
          <SectionLabel>The Craft</SectionLabel>
          <h2 className="section-title">Embroidery techniques</h2>
          <p className="section-subtitle">
            Every order is worked by hand, stitch by stitch, in one or more of
            these techniques.
          </p>
          <div className="craft-tags">
            {CRAFT.map((c) => (
              <span className="craft-tag" key={c}>
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIALIZATIONS */}
      <section className="section specializations">
        <div className="section-inner">
          <SectionLabel>What I Make</SectionLabel>
          <h2 className="section-title">Specializations</h2>
          <div className="spec-grid">
            {SPECIALIZATIONS.map((s) => (
              <div className="spec-card" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER WORK GALLERY */}
      <section className="section gallery">
        <div className="section-inner">
          <SectionLabel>Customer Work</SectionLabel>
          <h2 className="section-title">From the workbench</h2>
          <p className="section-subtitle">
            A few finished pieces made for customers — real orders, real
            finishing.
          </p>
          <div className="gallery-carousel-wrap">
            <Carousel
              items={GALLERY}
              renderItem={(item) => (
                <figure className="gallery-card">
                  <div className="gallery-frame">
                    {item.src ? (
                      <img src={item.src} alt={item.caption} loading="lazy" />
                    ) : (
                      <div className="gallery-placeholder" aria-hidden="true">
                        <svg viewBox="0 0 48 48" className="gallery-placeholder-icon">
                          <path
                            d="M24 6c-8 0-14 6.5-14 14 0 10 14 22 14 22s14-12 14-22c0-7.5-6-14-14-14z"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.4"
                          />
                          <circle cx="24" cy="20" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                        </svg>
                        <span>Photo coming soon</span>
                      </div>
                    )}
                  </div>
                  <figcaption>{item.caption}</figcaption>
                </figure>
              )}
            />
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <section className="stats-band">
        <StitchDivider id="stitch-2" color="var(--gold-soft)" />
        <div className="stats-band-inner">
          {STATS.map((s) => (
            <div className="stat-block" key={s.label}>
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
        <StitchDivider id="stitch-3" color="var(--gold-soft)" />
      </section>

      {/* EXTRA SKILLS */}
      <section className="section extra">
        <div className="section-inner">
          <SectionLabel>Beyond Embroidery</SectionLabel>
          <h2 className="section-title">Additional skills</h2>
          <div className="extra-grid">
            {EXTRA_SKILLS.map((s) => (
              <div className="extra-card" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact">
        <div className="section-inner">
          <SectionLabel>For Orders</SectionLabel>
          <h2 className="section-title">Get in touch</h2>
          <p className="section-subtitle">
            Reach out by email or Instagram to discuss your order — please
            share your requirements and preferred delivery date.
          </p>
          <div className="contact-grid">
            <a className="contact-card" href={`mailto:${CONTACT.email}`}>
              <span className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32">
                  <rect x="3" y="7" width="26" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M4 8.5 16 18 28 8.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="contact-text">
                <span className="contact-label">Email</span>
                <span className="contact-value">Send Mail</span>
              </span>
            </a>

            <a
              className="contact-card"
              href={`https://instagram.com/${CONTACT.instagramHandle}`}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32">
                  <rect x="4" y="4" width="24" height="24" rx="7" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="16" cy="16" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="23" cy="9" r="1.4" fill="currentColor" />
                </svg>
              </span>
              <span className="contact-text">
                <span className="contact-label">Instagram</span>
                <span className="contact-value">Visit Page</span>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="closing">
        <div className="closing-inner">
          <p className="closing-eyebrow">Creative &amp; hardworking</p>
          <p className="closing-text">
            Turning ideas into exceptional digital experiences with creativity, quality, and commitment. Feel free to contact us for orders or project inquiries—we're here to bring your vision to life.
          </p>
          <h2 className="closing-thanks">Thank You</h2>
          <p className="closing-signature">Anitha</p>
        </div>
      </section>
    </main>
  );
}

export default App;
