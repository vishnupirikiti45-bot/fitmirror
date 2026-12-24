import { useEffect, useState } from "react";

function BrandMark() {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <path d="M18 3.5A14.5 14.5 0 1 1 4 14" />
      <path d="M11.5 7A14.5 14.5 0 0 0 4 14m14-6v10l6 3" />
      <circle cx="18" cy="18" r="1.4" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11m-4-4 4 4-4 4" />
    </svg>
  );
}

function EditorialIllustration() {
  return (
    <div className="editorial-card">
      <div className="editorial-card__top">
        <span>FITMIRROR / STUDIO</span>
        <span>001 — 009</span>
      </div>
      <div className="editorial-art">
        <div className="art-orbit art-orbit--one" />
        <div className="art-orbit art-orbit--two" />
        <svg className="fashion-figure" viewBox="0 0 420 510" role="img" aria-label="Stylized fashion illustration">
          <ellipse cx="208" cy="479" rx="122" ry="14" fill="#d6d5d0" />
          <path d="m156 325 105 2 34 142h-59l-29-94-23 94h-61l33-144Z" fill="#292a29" />
          <path d="m152 455 60 3-2 27h-82c0-14 8-24 24-30Zm76 0 44 3c17 8 24 16 24 27h-68v-30Z" fill="#171817" />
          <path d="M177 104c0-31 16-49 38-49 25 0 40 19 40 49v23c0 31-17 50-40 50-22 0-38-19-38-50v-23Z" fill="#c89172" />
          <path d="M174 111c-10-46 7-78 44-78 39 0 53 31 38 78-8-6-13-21-15-36-17 17-39 25-65 23Z" fill="#282725" />
          <path d="M189 167v44c0 16 50 16 50 0v-44h-50Z" fill="#b78163" />
          <path d="m147 200 42-21c16 17 33 18 50 0l39 21 41 87-34 19-8 66-137-1-7-67-31-17 45-87Z" fill="#f4f3ef" />
          <path d="m189 179 24 34 26-34 14 11-25 45h-29l-24-45 14-11Z" fill="#deddd7" />
          <path d="m148 203-41 80 32 17 35-67-26-30Zm130 0 42 81-33 17-34-68 25-30Z" fill="#c89172" />
          <path d="m136 287 25 11-11 17-27-13 13-15Zm160 1-24 11 11 17 27-13-14-15Z" fill="#c89172" />
          <path d="M211 240h5v7h-5zm0 18h5v7h-5zm0 18h5v7h-5z" fill="#aaa9a2" />
          <path d="M164 366h96" stroke="#dfded8" strokeWidth="3" />
        </svg>
        <div className="fabric-note">
          <span className="fabric-note__swatch" />
          <span>
            <strong>YOUR STYLE, YOUR WAY</strong>
            <small>A more thoughtful way to shop</small>
          </span>
        </div>
        <span className="art-side-note">A VIRTUAL DRESSING ROOM</span>
      </div>
      <div className="editorial-card__bottom">
        <span>Illustrative artwork</span>
        <span>Not an AI try-on result</span>
      </div>
    </div>
  );
}

function StageNotice({ onClose, onRoadmap }) {
  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  return (
    <div className="dialog-backdrop" onMouseDown={onClose}>
      <section
        aria-labelledby="stage-notice-title"
        aria-modal="true"
        className="stage-dialog"
        onMouseDown={(event) => event.stopPropagation()}
        role="dialog"
      >
        <button aria-label="Close" className="dialog-close" onClick={onClose} type="button">
          ×
        </button>
        <span className="dialog-kicker">A NOTE FROM FITMIRROR</span>
        <h2 id="stage-notice-title">The try-on flow starts in a later stage.</h2>
        <p>
          This is Stage 1: the homepage and interface plan. Photo uploads,
          garment selection, fit analysis and AI-generated views are not
          connected yet. Nothing is uploaded or generated on this page.
        </p>
        <button className="button button--dark dialog-action" onClick={onRoadmap} type="button">
          Explore the roadmap <ArrowIcon />
        </button>
      </section>
    </div>
  );
}

const roadmap = [
  {
    number: "STEP 01",
    status: "STAGE 2",
    title: "Upload your photo",
    description: "Use a clear, well-lit full-body photo. Upload, preview and replacement controls are coming next.",
    active: true,
  },
  {
    number: "STEP 02",
    status: "STAGES 2–3",
    title: "Select your product",
    description: "Choose a clothing category and add height and weight. Fit Insights need garment measurements; without them, fit will be marked insufficient.",
  },
  {
    number: "STEP 03",
    status: "STAGES 4–5",
    title: "Generate four views",
    description: "A real, validated workflow must keep the same person and garment across front, left, right and back—not rotate or flip one photo.",
  },
];

function App() {
  const [showStageNotice, setShowStageNotice] = useState(false);

  function goToRoadmap() {
    setShowStageNotice(false);
    document.querySelector("#roadmap")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <header className="site-header">
        <a aria-label="FitMirror home" className="brand" href="#top">
          <span className="brand__mark"><BrandMark /></span>
          <span className="brand__word">fitmirror<span>.</span></span>
        </a>
        <nav aria-label="Main navigation" className="main-nav">
          <a href="#how-it-works">How it works</a>
          <a href="#privacy">Privacy first</a>
        </nav>
        <a className="header-cta" href="#roadmap">
          Explore the idea <ArrowIcon />
        </a>
      </header>

      <main id="top">
        <section aria-labelledby="hero-title" className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow__line" /> THE FUTURE OF THE FITTING ROOM</div>
            <h1 id="hero-title">Your Style. Your Fit. <span>Your Virtual Try-On.</span></h1>
            <p className="hero-lede">
              Upload your photo, select your favourite outfit and see how it
              looks on you from every angle before buying.
            </p>
            <div className="hero-actions">
              <button className="button button--dark" onClick={() => setShowStageNotice(true)} type="button">
                Start Virtual Try-On <ArrowIcon />
              </button>
              <a className="quiet-link" href="#how-it-works">See how FitMirror works <span>↓</span></a>
            </div>
            <div className="hero-reassurance">
              <span className="check-mark">✓</span>
              <span>No login, subscriptions or payment to explore</span>
            </div>
            <div className="stage-progress">
              <span className="stage-progress__number">01 <i>/ 08</i></span>
              <span className="stage-progress__rule"><span /></span>
              <span className="stage-progress__label">PROTOTYPE IN PROGRESS</span>
            </div>
          </div>

          <div className="hero-visual">
            <EditorialIllustration />
            <div className="floating-label floating-label--top">
              <span className="floating-label__icon">✳</span>
              <span><strong>Made for real people</strong><small>Your style, your choice</small></span>
            </div>
            <div className="floating-label floating-label--bottom">
              <span className="privacy-mark">⌑</span>
              <span><strong>Privacy comes first</strong><small>No photo is requested in Stage 1</small></span>
            </div>
          </div>
        </section>

        <section aria-label="FitMirror promise" className="promise-bar">
          <div><span>01</span> Personal style, not guesswork</div>
          <div><span>02</span> Your image, your control</div>
          <div><span>03</span> Honest about what AI can do</div>
        </section>

        <section aria-labelledby="how-title" className="roadmap section-wrap" id="how-it-works">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow__line" /> BUILDING FITMIRROR, STEP BY STEP</div>
              <h2 id="how-title">Your try-on, <em>built in clear steps.</em></h2>
            </div>
            <p>Each step is designed around clarity, privacy, and a more useful shopping decision.</p>
          </div>
          <div className="roadmap-grid" id="roadmap">
            {roadmap.map((stage) => (
              <article className={`roadmap-card${stage.active ? " roadmap-card--active" : ""}`} key={stage.number}>
                <div className="roadmap-card__top">
                  <span className="roadmap-card__number">{stage.number}</span>
                  <span className="roadmap-card__status">{stage.status}</span>
                </div>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
                <span className="roadmap-card__line" />
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="privacy-title" className="privacy-section" id="privacy">
          <div className="privacy-emblem" aria-hidden="true">⌑</div>
          <div>
            <div className="eyebrow">BUILT WITH CARE</div>
            <h2 id="privacy-title">Your photo is personal. <em>Your choice comes first.</em></h2>
            <p>
              This homepage does not ask for or upload photos. The planned
              backend will use temporary processing and delete uploaded images
              after the job. Customer photos will never be used for model
              training without explicit consent.
            </p>
          </div>
          <span className="privacy-section__tag">PRIVACY BY DESIGN</span>
        </section>
      </main>

      <footer className="site-footer">
        <a aria-label="FitMirror home" className="brand brand--footer" href="#top">
          <span className="brand__mark"><BrandMark /></span>
          <span className="brand__word">fitmirror<span>.</span></span>
        </a>
        <span>A more confident fit starts with a clearer view.</span>
        <span className="footer-stage">STAGE 1 · HOMEPAGE</span>
      </footer>

      {showStageNotice && (
        <StageNotice onClose={() => setShowStageNotice(false)} onRoadmap={goToRoadmap} />
      )}
    </>
  );
}

export default App;
