(function () {
  "use strict";

  const SEO_SITE_ORIGIN_PLACEHOLDER = "https://YOUR_CUSTOM_DOMAIN";
  function getSiteOrigin() {
    const configured = window.SRS_SEO_CONFIG && window.SRS_SEO_CONFIG.siteOrigin;
    const candidate = configured || SEO_SITE_ORIGIN_PLACEHOLDER;
    if (candidate && !candidate.includes("YOUR_CUSTOM_DOMAIN")) {
      try { return new URL(candidate).origin; } catch (_) { /* use the current hosting origin */ }
    }
    return window.location.origin;
  }

  const apps = [
    "Pharmaceuticals",
    "Biotechnology",
    "Medical devices",
    "Food & beverages",
    "Healthcare, pathology & microbiology",
    "Aerospace",
    "Microelectronics",
    "Nanotechnology"
  ];
  const products = [
    ["Modular cleanrooms & HVAC", "Prefabricated cleanroom systems with air handling units, ducting, insulation, filtration, lighting, wall partitions, ceilings and doors."],
    ["Airflow & dispensing", "Unidirectional airflow systems, vertical downflow and horizontal laminar flow, plus sampling and dispensing booths."],
    ["Sterilizing & biosafety", "Sterilizing and depyrogenating tunnels, biological safety cabinets, air showers and garment storage cubicles."],
    ["Pass boxes & filtration", "Static and dynamic pass boxes, pre-filters and HEPA filters for controlled environments."],
    ["Room fittings & finishes", "Cleanroom and general doors, PVC and epoxy flooring with coving, wall partitions, ceilings and light fixtures."],
    ["Ducting & stainless steel accessories", "G.I., stainless steel and aluminium ducting, duct insulation, ladders, crossover benches, cage trolleys, lockers and pallets."]
  ];

  const logo = '<a class="srs-logo" href="#top" aria-label="SRS Engineering home"><img src="/srs-engineering-nav-logo.png" alt="SRS Engineering" width="1170" height="195"></a>';
  const navLinks = [
    ["Home", "#top"],
    ["About", "#about"],
    ["Our clients", "#clients"],
    ["Solutions", "#solutions"],
    ["Products", "#product-range"],
    ["Application areas", "#industries"],
    ["Contact", "#contact"]
  ];

  function list(items) {
    return items.map((item) => `<li>${item}</li>`).join("");
  }

  function cards(items) {
    return items.map(([title, body]) => `<article class="srs-card"><h3>${title}</h3><p>${body}</p></article>`).join("");
  }

  function installStyles() {
    if (document.getElementById("srs-site-styles")) return;
    const style = document.createElement("style");
    style.id = "srs-site-styles";
    style.textContent = `
      .srs-logo{display:block;width:168px;flex:none;padding:0;background:transparent;box-shadow:none}.srs-logo img{display:block;width:100%;height:auto;object-fit:contain;border-radius:0}.glass-capsule{background:rgba(12,27,40,.96)!important;border-color:rgba(255,255,255,.16)!important;backdrop-filter:blur(14px);box-shadow:0 14px 34px rgba(0,0,0,.22)}
      .srs-header-row{display:flex;align-items:center;justify-content:space-between;gap:1rem;min-height:64px;padding:8px 16px}
      .srs-nav{display:none;align-items:center;gap:clamp(12px,2vw,28px)}.srs-nav a,.srs-mobile-nav a{color:#f6f8fa;text-decoration:none;font-size:14px;font-weight:600}
      .srs-nav a:hover,.srs-mobile-nav a:hover{color:#33a1e0}.srs-mobile{position:relative}.srs-mobile summary{list-style:none;cursor:pointer;border:1px solid rgba(255,255,255,.22);border-radius:10px;padding:9px 12px;font-size:14px;color:#f6f8fa}.srs-mobile summary::-webkit-details-marker{display:none}
      .srs-mobile-nav{position:absolute;right:0;top:calc(100% + 10px);z-index:60;display:grid;gap:14px;min-width:220px;padding:18px;border:1px solid rgba(255,255,255,.16);border-radius:16px;background:#111b24;box-shadow:0 18px 48px rgba(0,0,0,.32)}
      .srs-quote{display:inline-flex;align-items:center;justify-content:center;gap:10px;border-radius:10px;background:#087dbc;padding:12px 17px;color:#fff;text-decoration:none;font-size:15px;font-weight:700;white-space:nowrap}
      @media(min-width:1280px){.srs-nav{display:flex}.srs-mobile{display:none}}
      .srs-page{background:#f5f7f8;color:#18232b}.srs-hero-copy{max-width:720px}.srs-hero-copy h1{font-size:clamp(2.4rem,5.4vw,3.8rem);line-height:1.02}.srs-hero-copy>p:not(.srs-kicker):not(.font-mono){font-size:clamp(1.08rem,2vw,1.25rem);line-height:1.5}.srs-kicker{font:600 12px/1.5 ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;color:#9ad8f6}
      body,.srs-page,.srs-header-row,.srs-site-footer{font-family:var(--font-sans,var(--font-geist-sans,ui-sans-serif,system-ui,sans-serif))}body :is(h1,h2,h3,h4,h5,h6,.font-display){font-family:var(--font-grotesk,var(--font-geist-sans,ui-sans-serif,system-ui,sans-serif))}body :is(button,input,select,textarea){font-family:var(--font-sans,var(--font-geist-sans,ui-sans-serif,system-ui,sans-serif))}.srs-kicker,.font-mono{font-family:var(--font-mono,var(--font-geist-mono,ui-monospace,monospace))}
      .srs-section{padding:76px max(24px,calc((100vw - 1180px)/2));scroll-margin-top:0}html{scroll-behavior:smooth;scroll-padding-top:96px}.srs-section-dark{background:#0e1720;color:#f6f8fa}.srs-section h2{font-size:clamp(1.8rem,3vw,2.6rem);line-height:1.1;letter-spacing:-.03em;margin:10px 0 14px}.srs-section p{line-height:1.7;color:inherit;opacity:.82;max-width:760px}
      .srs-card-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:16px;margin-top:28px}.srs-card{border:1px solid rgba(22,44,58,.12);border-radius:18px;background:#fff;padding:22px;box-shadow:0 12px 30px rgba(24,35,43,.045)}.srs-card h3{font-size:1.05rem;font-weight:700;margin:0 0 9px}.srs-card p{font-size:.92rem;margin:0;color:#40515d}
      .srs-products-showcase,.srs-product-catalog{background:#f5f8fa}.srs-products-showcase h2,.srs-product-catalog h2{font-size:clamp(2rem,3.4vw,2.8rem);margin:10px 0 28px}.srs-solution-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}.srs-solution-card{overflow:hidden;border-radius:18px;background:#fff;border:1px solid #e2e9ed;box-shadow:0 12px 32px rgba(24,35,43,.07)}.srs-solution-card>img{display:block;width:100%;height:clamp(230px,29vw,360px);object-fit:cover}.srs-solution-card>div{padding:20px 22px 22px}.srs-solution-card h3{margin:0 0 8px;font-size:1.25rem;color:#102238}.srs-solution-card p{margin:0;max-width:none;color:#526575;line-height:1.65;opacity:1}.srs-product-catalog{background:#fff}.srs-product-intro{margin:0 0 26px;color:#526575;opacity:1}.srs-catalog-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}.srs-catalog-card{overflow:hidden;border-radius:15px;background:#fff;border:1px solid #e2e9ed;box-shadow:0 8px 22px rgba(24,35,43,.045)}.srs-catalog-card img{display:block;width:100%;height:185px;object-fit:contain;padding:5px 8px;background:#fff}.srs-catalog-card h3{font-size:.98rem;line-height:1.35;color:#172b3b;padding:13px 15px 16px;margin:0}
      .srs-client-grid{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:12px;margin-top:30px}.srs-client-slot{min-height:92px;border:1px solid #e1e7eb;border-radius:16px;background:#fff;box-shadow:0 8px 22px rgba(24,35,43,.035)}
      .srs-about-section{background:#fff;color:#102238;padding-top:64px;padding-bottom:64px}.srs-about-feature{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(40px,7vw,86px);align-items:center;max-width:1180px;margin:0 auto}.srs-about-copy .srs-kicker{color:#087dbc}.srs-about-copy h2{font-size:clamp(2.3rem,4.3vw,3.4rem);line-height:1.08;letter-spacing:-.03em;margin:30px 0}.srs-about-copy h2 span{color:#087dbc}.srs-about-copy p{font-size:1rem;line-height:1.85;color:#526575;max-width:560px;margin:20px 0;opacity:1}.srs-about-copy .srs-about-lead{font-size:1.15rem;line-height:1.55;color:#102238;font-weight:600}.srs-about-visual{position:relative;min-height:430px;margin:0 25px 30px 0}.srs-about-visual>img{width:100%;height:430px;object-fit:cover;display:block;border-right:5px solid #16a8e0;box-shadow:0 24px 54px rgba(16,36,55,.18)}.srs-est-badge{position:absolute;left:-42px;top:55px;width:146px;height:146px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#06233d;border:2px solid #10b5ea;color:#fff;box-shadow:0 0 0 7px rgba(6,35,61,.15);text-align:center}.srs-est-badge strong{font-size:2.3rem;color:#06b7ed;line-height:1.1}.srs-est-badge small{font-size:.6rem;font-weight:700;letter-spacing:.14em}.srs-quality-card{position:absolute;right:-25px;bottom:-30px;background:#f7fbfd;padding:24px 28px;box-shadow:0 16px 38px rgba(16,36,55,.16);display:grid;gap:10px;min-width:240px;color:#102238}.srs-quality-card small,.srs-quality-card span{font-size:.62rem;font-weight:700;letter-spacing:.14em;color:#31516a}.srs-quality-card strong{font-size:1.15rem}.srs-quality-card span{font-size:.56rem}
      .srs-approach-section{background:#f1f7fa;color:#102238}.srs-approach-inner{max-width:1180px;margin:0 auto}.srs-approach-section .srs-kicker{color:#087dbc}.srs-approach-section h2{margin:12px 0 0}.srs-approach-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin:30px 0 0;padding:0;list-style:none}.srs-approach-step{min-height:188px;padding:22px 20px;background:#fff;border:1px solid #dce7ed;border-radius:12px}.srs-approach-number{color:#00a9dc;font-size:.78rem;font-variant-numeric:tabular-nums;letter-spacing:.08em}.srs-approach-step h3{margin:22px 0 8px;color:#10263d;font-size:1.08rem}.srs-approach-step p{margin:0;color:#526575;font-size:.9rem;line-height:1.65;opacity:1}
      .srs-apps{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}.srs-apps span{border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:9px 13px;font-size:.88rem}
      .srs-contact-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;margin-top:26px}.srs-contact-card{border-radius:16px;background:#fff;padding:22px;border:1px solid rgba(22,44,58,.12)}.srs-contact-card h3{margin:0 0 8px;font-size:1rem}.srs-contact-card a{color:#006da5;text-decoration:none;overflow-wrap:anywhere}
      .srs-contact-page{background:#304b62;color:#f1f6fa}.srs-contact-layout{width:100%;max-width:1540px;margin:0 auto;display:grid;grid-template-columns:minmax(0,42fr) minmax(0,58fr)}.srs-contact-info{padding:38px 42px 40px 0;background:#304b62}.srs-contact-kicker{display:flex;align-items:center;gap:12px;color:#67d2ef;font-size:.78rem;font-weight:700;letter-spacing:.15em;text-transform:uppercase}.srs-contact-kicker:before{content:"";width:9px;height:9px;border-radius:50%;background:#09b9ea}.srs-contact-info h2{font-size:clamp(2.55rem,3.8vw,3.5rem);line-height:1.08;letter-spacing:-.04em;margin:24px 0 18px}.srs-contact-info h2 span{color:#04b9ed}.srs-contact-lead{font-size:1.02rem;line-height:1.75;color:#c6d3dd;max-width:430px;margin:0 0 28px}.srs-contact-person{display:flex;align-items:center;gap:16px;padding:0 0 28px;border-bottom:1px solid rgba(225,239,248,.2);margin-bottom:2px}.srs-contact-initials{width:54px;height:54px;border:1px solid #48c6e8;border-radius:50%;display:grid;place-items:center;color:#67d2ef;font-weight:700}.srs-contact-person small,.srs-contact-row small{display:block;color:#c1d0dc;font-size:.64rem;letter-spacing:.13em;font-weight:700;margin-bottom:7px}.srs-contact-person strong{font-size:1rem}.srs-contact-row{display:grid;grid-template-columns:42px minmax(0,1fr) 20px;align-items:center;gap:16px;padding:17px 0;border-bottom:1px solid rgba(225,239,248,.2);color:#f1f6fa;text-decoration:none}.srs-contact-row>span:first-child{width:42px;height:42px;border:1px solid rgba(225,239,248,.34);display:grid;place-items:center;color:#48c6e8}.srs-contact-row svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.srs-contact-row strong{font-size:.87rem;font-weight:600}.srs-contact-row .srs-contact-arrow{font-size:1.2rem;color:#c1d0dc}.srs-contact-form-side{align-self:stretch;padding:26px 32px 30px;background:#3b5871;border:1px solid rgba(225,239,248,.18)}.srs-contact-form-head{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:0 0 22px;border-bottom:1px solid rgba(225,239,248,.2);margin-bottom:24px}.srs-contact-form-head h2{font-size:1.03rem;font-weight:800;margin:0;color:#f1f6fa}.srs-contact-form-head a{display:flex;align-items:center;gap:8px;color:#b9dfc6;font-size:.62rem;letter-spacing:.1em;font-weight:700;text-decoration:none;text-transform:uppercase;white-space:nowrap}.srs-contact-form-head svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8}.srs-inquiry-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 18px}.srs-field{display:grid;gap:9px;min-width:0}.srs-field-full{grid-column:1/-1}.srs-field label{font-size:.75rem;font-weight:600;color:#e0eaf0}.srs-required{color:#00bce9}.srs-field input,.srs-field select,.srs-field textarea{width:100%;min-height:52px;border:1px solid #60788c;border-radius:0;background:#253c50;color:#f1f6fa;padding:0 15px;font:inherit;font-size:.82rem;outline:none}.srs-field textarea{min-height:116px;resize:vertical;padding:14px 15px}.srs-field input::placeholder,.srs-field textarea::placeholder{color:#b4c3cf}.srs-field input:focus,.srs-field select:focus,.srs-field textarea:focus{border-color:#05b9e9;box-shadow:0 0 0 2px rgba(5,185,233,.13)}.srs-field select{appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2300b9e8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 14px center;padding-right:40px}.srs-inquiry-footer{display:flex;align-items:center;justify-content:space-between;gap:20px;margin-top:22px;padding-top:20px;border-top:1px solid rgba(201,220,237,.18)}.srs-inquiry-required-note{font-size:.62rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#c1d0dc}.srs-inquiry-required-note span{color:#00bce9}.srs-inquiry-submit{width:min(372px,55%);min-height:54px;margin-top:0;border:0;border-radius:4px;background:#04b7e8;color:#062036;font-weight:800;font-size:.85rem;cursor:pointer}.srs-inquiry-submit:hover{background:#35c9ee}.srs-inquiry-status{min-height:20px;margin:10px 0 0;color:#67d2ef;font-size:.8rem}.srs-inquiry-note{margin:8px 0 0;color:#c1d0dc;font-size:.68rem;line-height:1.5}
      @media(max-width:900px){.srs-contact-layout{grid-template-columns:minmax(0,42fr) minmax(0,58fr)}.srs-contact-info{padding-left:24px;padding-right:24px}.srs-contact-info h2{font-size:clamp(2.5rem,5vw,3.2rem)}}
      @media(max-width:820px){.srs-contact-layout{grid-template-columns:1fr}.srs-contact-info{padding:38px 22px 30px}.srs-contact-form-side{padding:24px 20px 28px}.srs-inquiry-grid{grid-template-columns:1fr;gap:16px}.srs-field-full{grid-column:auto}.srs-contact-form-head{align-items:flex-start}.srs-contact-form-head a{font-size:.56rem}.srs-contact-info h2{font-size:clamp(2.25rem,10vw,3rem)}.srs-inquiry-footer{align-items:stretch;flex-direction:column;gap:12px}.srs-inquiry-submit{width:100%;min-width:0}}
      .srs-site-footer{display:block!important;background:#101820;color:#f1f6fa;border-top:1px solid #26b8df}.srs-footer-main{max-width:1560px;margin:0 auto;padding:64px 24px 48px;display:grid;grid-template-columns:minmax(240px,1.45fr) minmax(125px,.7fr) minmax(205px,1.05fr) minmax(240px,1.15fr);gap:clamp(28px,4.5vw,76px)}.srs-footer-brand{display:flex;align-items:center;justify-content:center;width:210px;height:92px;max-width:100%;padding:10px 14px;background:#fff}.srs-footer-brand img{display:block;max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain}.srs-footer-branding>p{max-width:340px;margin:18px 0 16px;color:#d0dce5;font-size:.82rem;line-height:1.8}.srs-footer-motto{font-size:.66rem;color:#67d2ef;text-transform:uppercase;letter-spacing:.15em;font-weight:800}.srs-footer-col{display:flex;flex-direction:column;align-items:flex-start;gap:15px}.srs-footer-col h2{margin:2px 0 4px;color:#67d2ef;font-size:.66rem;letter-spacing:.15em;text-transform:uppercase}.srs-footer-col a,.srs-footer-col address{color:#e0eaf0;text-decoration:none;font-size:.79rem;line-height:1.55;font-style:normal}.srs-footer-col a:hover{color:#8ce3f7}.srs-footer-contact-link{display:flex;align-items:center;gap:12px}.srs-footer-contact-link svg{width:18px;height:18px;flex:none;fill:none;stroke:#bfd3e1;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.srs-footer-bottom{max-width:1560px;margin:0 auto;padding:24px;color:#c1d0dc;border-top:1px solid rgba(225,239,248,.2);display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap}.srs-footer-bottom span{font-size:.61rem;letter-spacing:.11em;text-transform:uppercase}
      .srs-floating-contact{position:fixed;right:20px;bottom:20px;z-index:90;display:flex;flex-direction:column;gap:10px}.srs-floating-contact a{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 17px;border-radius:999px;color:#fff;text-decoration:none;font-size:.84rem;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,.24);transition:transform .18s ease,box-shadow .18s ease}.srs-floating-contact a:hover{transform:translateY(-2px);box-shadow:0 12px 28px rgba(0,0,0,.28)}.srs-floating-whatsapp{background:#168a53}.srs-floating-call{background:#087dbc}.srs-floating-contact svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}@media(max-width:560px){.srs-floating-contact{right:12px;bottom:calc(14px + env(safe-area-inset-bottom));gap:8px}.srs-floating-contact a{min-width:52px;min-height:52px;padding:0 14px;font-size:.8rem}}
      @media(max-width:900px){.srs-footer-main{grid-template-columns:repeat(2,minmax(0,1fr));gap:36px}}
      @media(max-width:560px){.srs-footer-main{grid-template-columns:1fr;padding:44px 22px 34px;gap:30px}.srs-footer-bottom{padding:20px 22px}.srs-footer-bottom span:last-child{font-size:.56rem}}
      .srs-industries-section{background:#f8fbfd;color:#0d2238;min-height:calc(100vh - 80px);padding-top:64px;padding-bottom:64px}.srs-industries-layout{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:minmax(0,.86fr) minmax(0,1fr);gap:clamp(52px,8vw,110px);align-items:start}.srs-industries-copy{position:sticky;top:40px;padding-top:42px}.srs-industries-copy .srs-kicker{color:#145da8}.srs-industries-copy h2{font-size:clamp(3rem,5vw,4.15rem);line-height:1.08;letter-spacing:-.035em;margin:28px 0}.srs-industries-copy h2 span{color:#185ba4}.srs-industries-copy>p:not(.srs-kicker){font-size:1.08rem;line-height:1.7;color:#586b7e;max-width:430px;margin:26px 0 34px;opacity:1}.srs-industry-cta{display:inline-flex;align-items:center;gap:12px;color:#145da8;text-decoration:none;text-transform:uppercase;letter-spacing:.1em;font-size:.78rem;font-weight:700;border-bottom:1px solid #11a7dc;padding:8px 0 12px}.srs-industry-cta span{font-size:1.2rem}.srs-industry-list{margin:0;padding:0;list-style:none}.srs-industry-row{position:relative;min-height:90px;display:grid;grid-template-columns:40px 42px minmax(0,1fr);align-items:center;gap:18px;padding-right:38px;border-bottom:1px solid #d8e4ed;transition:background-color .28s ease,padding-left .28s ease}.srs-industry-row>*{transition:transform .28s ease}.srs-industry-row:hover{background:#eef7fc;padding-left:10px}.srs-industry-row:hover>*{transform:translateX(5px)}.srs-industry-row:after{content:"";position:absolute;right:18px;width:8px;height:8px;border-top:2px solid #526b80;border-right:2px solid #526b80;opacity:0;pointer-events:none;transform:translateX(-7px) rotate(45deg);transition:opacity .28s ease,transform .28s ease}.srs-industry-row:hover:after{opacity:1;transform:translateX(0) rotate(45deg)}.srs-industry-row:first-child{border-top:1px solid #d8e4ed}.srs-industry-number{font-size:.85rem;color:#00a9dc;font-variant-numeric:tabular-nums}.srs-industry-icon{width:24px;height:24px;color:#145da8}.srs-industry-icon svg{display:block;width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.srs-industry-name{font-size:1.05rem;font-weight:600;color:#10263d}
      .hj-el{opacity:var(--o,0)}.hj-track{height:800vh}.hj-pin{height:100vh;height:100lvh}.hj-content,.hj-stage,.hj-ascent{height:100vh;height:100svh}.hj-ascent{z-index:2}.hj-ascent-line{transition:opacity .15s linear}.hj-h1{z-index:3}.hj-beats{z-index:3}.hj-beats .hj-el h2{font-size:clamp(1.5rem,3vw,2rem);line-height:1.15}.hj-beats .hj-el p{font-size:clamp(1.05rem,2vw,1.15rem);line-height:1.5}.hj-dots{z-index:4}
      @media(max-width:900px){.srs-approach-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
      @media(max-width:767px){.srs-approach-grid{grid-template-columns:1fr;gap:10px}.srs-approach-step{min-height:0;padding:18px}.srs-approach-step h3{margin-top:14px}.hj-track{height:720vh}.hj-beats{bottom:3vh!important}.hj-beats>div{height:9rem}.hj-beats .hj-el h2{font-size:1.25rem;line-height:1.15}.hj-beats .hj-el p{font-size:.88rem;line-height:1.4}.srs-hero-copy .srs-kicker{font-size:10px;letter-spacing:.12em}.srs-hero-copy h1{font-size:clamp(2.1rem,8vw,2.75rem);line-height:1.02}.srs-hero-copy>p:not(.srs-kicker):not(.font-mono){font-size:1rem;line-height:1.4;margin-top:14px}.srs-hero-copy>.srs-quote{margin-top:16px;padding:10px 14px;font-size:14px}.srs-hero-copy .font-mono{margin-top:14px;font-size:9px;line-height:1.45}.srs-logo{width:132px}.srs-section{padding-top:58px;padding-bottom:58px}.srs-client-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.srs-client-slot{min-height:72px}.srs-about-feature{grid-template-columns:1fr;gap:28px}.srs-about-copy h2{font-size:clamp(2.15rem,10vw,3rem);margin:22px 0}.srs-about-visual{min-height:320px;margin:0 10px 22px 0}.srs-about-visual>img{height:320px}.srs-est-badge{left:-8px;top:20px;width:120px;height:120px}.srs-quality-card{right:-10px;bottom:-22px;min-width:210px;padding:18px 20px}.srs-solution-grid{grid-template-columns:1fr}.srs-solution-card>img{height:250px}.srs-catalog-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:11px}.srs-catalog-card img{height:135px}.srs-catalog-card h3{font-size:.85rem;padding:11px}.srs-industries-section{min-height:0;padding-top:42px;padding-bottom:48px}.srs-industries-layout{grid-template-columns:1fr;gap:40px}.srs-industries-copy{position:static;padding-top:0}.srs-industries-copy h2{font-size:clamp(2.8rem,12vw,3.6rem);margin:22px 0}.srs-industries-copy>p:not(.srs-kicker){font-size:1rem}.srs-industry-row{min-height:76px;grid-template-columns:34px 32px minmax(0,1fr);gap:12px}.srs-industry-name{font-size:.98rem}}
      @media(min-width:768px) and (max-width:1023px){.srs-client-grid{grid-template-columns:repeat(6,minmax(0,1fr))}.srs-catalog-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
      @media(max-width:640px){.srs-header-quote{flex:0 0 auto;gap:6px;padding:9px 11px;min-height:38px;font-size:.78rem}.srs-header-quote span:last-child{font-size:.85rem}}
      @media(max-width:480px){.srs-header-row{gap:8px;padding-left:10px;padding-right:10px}.srs-logo{width:112px}.srs-header-quote{width:40px;height:40px;padding:0;gap:0;font-size:0}.srs-header-quote-label{display:none}.srs-header-quote span:last-child{font-size:1rem}.srs-mobile summary{padding:8px 10px}.srs-section{padding-left:18px;padding-right:18px}.srs-product-catalog .srs-catalog-grid{gap:10px}.srs-catalog-card h3{font-size:.82rem;line-height:1.3}.srs-client-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}}
      /* Shared typography scale and stronger text hierarchy */
      .srs-kicker{font-size:.75rem;font-weight:700;letter-spacing:.14em}
      .srs-section h2,.srs-contact-info h2,.srs-industries-copy h2{font-weight:700}
      .srs-section>p:not(.srs-kicker){font-size:1rem;line-height:1.7;opacity:.92}
      .srs-card p,.srs-solution-card p,.srs-approach-step p{font-size:.96rem;line-height:1.65}
      .srs-contact-lead{font-size:1.08rem;line-height:1.65;font-weight:500}
      .srs-contact-person small,.srs-contact-row small{font-size:.7rem}
      .srs-contact-row strong{font-size:.92rem;font-weight:650}
      .srs-field label{font-size:.82rem;font-weight:700}
      .srs-field input,.srs-field select,.srs-field textarea{font-size:.9rem}
      .srs-contact-form-head a{font-size:.68rem}
      .srs-inquiry-note{font-size:.74rem;line-height:1.6}
      .srs-footer-branding>p{font-size:.88rem;line-height:1.75}
      .srs-footer-motto{font-size:.7rem}
      .srs-footer-col h2{font-size:.72rem;font-weight:700}
      .srs-footer-col a,.srs-footer-col address{font-size:.86rem;line-height:1.6;font-weight:500}
      .srs-footer-bottom span{font-size:.68rem;letter-spacing:.08em}
      header[data-nav-tone="dark"] .glass-capsule{background:rgba(12,27,40,.97)!important;border-color:rgba(255,255,255,.2)!important}
      header[data-nav-tone="dark"] .srs-mobile summary{color:#f6f8fa!important;background:#0c1b28;border-color:rgba(255,255,255,.28)}
      #top .hj-scrim{background:linear-gradient(to bottom,rgba(8,10,12,.66),rgba(8,10,12,.38) 48%,rgba(8,10,12,.84) 100%)!important}
      #top .srs-hero-copy h1,#top .srs-hero-copy>p:not(.srs-kicker):not(.font-mono){color:#fff!important;text-shadow:0 2px 16px rgba(0,0,0,.36)}
      @media(max-width:640px){.srs-header-row{gap:10px;padding-left:10px;padding-right:10px}.srs-logo{width:112px}.srs-header-quote{width:40px;min-width:40px;height:40px;padding:0;justify-content:center;gap:0}.srs-header-quote-label{display:none!important}.srs-header-quote span:last-child{font-size:1rem}.srs-mobile summary{color:#f6f8fa!important;background:#0c1b28}.srs-section{padding-left:18px;padding-right:18px}#top .hj-h1{left:0;right:0;width:100%}#top .srs-hero-copy{padding-left:18px;padding-right:18px}}
      .srs-page{--srs-ink:#0c1b28;--srs-blue:#087dbc;--srs-cyan:#16a8e0;--srs-muted:#526575;--srs-line:#dce7ed}
      .srs-card,.srs-solution-card,.srs-catalog-card,.srs-approach-step,.srs-quote,.srs-contact-row{transition:transform .22s ease,box-shadow .22s ease,border-color .22s ease,background-color .22s ease}
      .srs-card:hover,.srs-solution-card:hover,.srs-catalog-card:hover{transform:translateY(-4px);box-shadow:0 18px 38px rgba(16,36,55,.12);border-color:#b8d5e5}
      .srs-quote:hover,.srs-inquiry-submit:hover{background:#06699f;box-shadow:0 8px 20px rgba(8,125,188,.22);transform:translateY(-2px)}
      .srs-contact-row:hover{background:rgba(255,255,255,.06);padding-left:8px}
      .srs-contact-map{width:100%;height:clamp(240px,32vw,390px);border:0;display:block;filter:saturate(.78)}
      .srs-contact-map-wrap{overflow:hidden;border-top:1px solid rgba(225,239,248,.18);background:#e8eef1}
      .srs-client-marquee{overflow:hidden;margin-top:30px;padding:5px 0 12px;mask-image:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent);outline:none}
      .srs-client-marquee:focus-visible{outline:2px solid #9ad8f6;outline-offset:5px}
      .srs-client-track{display:flex;width:max-content;animation:srs-client-scroll 42s linear infinite}
      .srs-client-marquee:hover .srs-client-track,.srs-client-marquee:focus .srs-client-track{animation-play-state:paused}
      .srs-client-logo-group{display:flex;align-items:center;gap:18px;padding-right:18px}
      .srs-client-logo-card{display:grid;place-items:center;flex:0 0 clamp(190px,22vw,260px);height:116px;padding:15px 20px;overflow:hidden;border:1px solid #e1e7eb;border-radius:15px;background:#fff}
      .srs-client-logo-card img{display:block;max-width:100%;max-height:82px;width:auto;height:auto;object-fit:contain}
      @keyframes srs-client-scroll{to{transform:translateX(-50%)}}
      @media(max-width:767px){.srs-client-logo-group{gap:12px;padding-right:12px}.srs-client-logo-card{flex-basis:174px;height:96px;padding:12px 15px}.srs-client-logo-card img{max-height:68px}}
      .srs-client-marquee{position:relative;mask-image:none}
      .srs-client-track{animation:none;will-change:transform}
      .srs-back-to-top{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;border:1px solid rgba(255,255,255,.32);border-radius:999px;background:#172b3b;color:#fff;font-size:1rem;font-weight:700;cursor:pointer}
      .srs-nav a,.srs-mobile-nav a{min-height:40px;display:inline-flex;align-items:center;padding:0 10px;border-radius:8px;transition:background-color .18s ease,color .18s ease}
      .srs-nav a[aria-current="location"],.srs-mobile-nav a[aria-current="location"]{background:rgba(22,168,224,.18);color:#83ddf6;box-shadow:inset 0 -2px #38c8ed}
      header.is-scrolled .glass-capsule{background:rgba(7,23,36,.99)!important;box-shadow:0 12px 34px rgba(0,0,0,.32)}
      .srs-inquiry-form [aria-invalid="true"]{border-color:#ff8b8b!important;box-shadow:0 0 0 2px rgba(255,139,139,.24)!important}
      .srs-field-error{min-height:1.25em;margin:0;color:#ffe0e0;font-size:.82rem;font-weight:600;line-height:1.45}
      .srs-field input:focus-visible,.srs-field select:focus-visible,.srs-field textarea:focus-visible,.srs-inquiry-submit:focus-visible,.srs-quote:focus-visible,.srs-mobile summary:focus-visible,.srs-nav a:focus-visible,.srs-mobile-nav a:focus-visible,.srs-back-to-top:focus-visible{outline:3px solid #78e2ff;outline-offset:3px}
      .srs-back-to-top{position:fixed;left:20px;bottom:20px;z-index:80;display:none;width:50px;height:50px;padding:0;border:0;background:#087dbc;box-shadow:0 8px 24px rgba(0,0,0,.25);font-size:1.35rem}
      .srs-back-to-top.is-visible{display:inline-flex}
      .srs-section:not(.srs-section-dark):not(.srs-about-section):not(.srs-industries-section):not(.srs-products-showcase):not(.srs-product-catalog):not(.srs-approach-section){border-top:1px solid #dce7ed}
      .srs-product-catalog,.srs-products-showcase{border-top:1px solid #e1e9ee}
      @media(max-width:767px){.srs-back-to-top{left:12px;bottom:calc(14px + env(safe-area-inset-bottom))}}
      @media(max-width:640px){.srs-mobile summary,.srs-header-quote{min-height:44px}.srs-header-quote{width:44px;height:44px}.srs-catalog-card img{height:clamp(128px,38vw,170px)}.srs-catalog-card h3{min-height:3.6em}.srs-contact-form-side{padding:22px 18px 26px}.srs-field label{font-size:.9rem}.srs-field input,.srs-field select{min-height:54px}.srs-field textarea{min-height:126px}.srs-inquiry-submit{min-height:56px;font-size:.94rem}}
      @media(prefers-reduced-motion:reduce){.srs-nav a,.srs-mobile-nav a{transition:none}}
      @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
      @media(prefers-reduced-motion:reduce){.srs-client-track{animation:none!important}.hj-track{height:800vh!important}.hj-pin{position:sticky!important;height:100lvh!important;overflow:hidden!important}.hj-stage{position:absolute!important;height:100svh!important;max-height:none!important}.hj-content{position:absolute!important;height:100svh!important;padding:0!important;background:transparent!important}.hj-copy{position:absolute!important}.hj-el{opacity:var(--o,0)!important;transform:var(--srs-transform,none)!important;position:absolute!important;translate:none!important}.hj-beats{position:absolute!important;height:auto!important;display:block!important;padding:0!important}.hj-beats>div{display:block!important;height:17rem!important}.hj-beats .hj-el{max-width:44rem!important;text-align:left!important}.hj-ascent-line{position:absolute!important;margin:0 auto!important}.hj-ascent{position:absolute!important;height:100svh!important;bottom:auto!important;padding-top:0!important}.hj-scrim{height:100svh!important;bottom:auto!important}.hj-scrim-ext{display:block!important}.srs-industry-row,.srs-industry-row>*,.srs-industry-row:after,.srs-card,.srs-solution-card,.srs-catalog-card,.srs-approach-step,.srs-quote,.srs-contact-row{transition:none!important}.srs-card:hover,.srs-solution-card:hover,.srs-catalog-card:hover,.srs-quote:hover{transform:none!important}}
    `;
    document.head.appendChild(style);
  }

  function ensureMeta(selector, attribute, key, value) {
    let element = document.querySelector(selector);
    if (!element) {
      element = document.createElement("meta");
      element.setAttribute(attribute, key);
      document.head.appendChild(element);
    }
    element.setAttribute("content", value);
    return element;
  }

  function setStructuredData() {
    const origin = getSiteOrigin();
    const organizationId = `${origin}/#organization`;
    const organization = {
      "@type": "Organization",
      "@id": organizationId,
      name: "SRS Engineering",
      description: "Design, construction and start-up of clean rooms and associated controlled environments.",
      url: `${origin}/`,
      logo: `${origin}/srs-engineering-logo.webp`,
      email: "srsengineerings17@gmail.com",
      telephone: "+91 80977 08787",
      foundingDate: "2017-07",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Bhawani Chowk, B Cabin Road",
        addressLocality: "Ambernath East",
        postalCode: "421501",
        addressCountry: "IN"
      }
    };
    const data = {
      "@context": "https://schema.org",
      "@graph": [
        organization,
        { "@type": "WebSite", "@id": `${origin}/#website`, name: "SRS Engineering", url: `${origin}/`, publisher: { "@id": organizationId } },
        { "@type": "Service", name: "Modular cleanroom design and construction", serviceType: "Modular cleanroom design and construction", provider: { "@id": organizationId } },
        { "@type": "Service", name: "Cleanroom HVAC systems", serviceType: "Cleanroom HVAC design and systems", provider: { "@id": organizationId } },
        { "@type": "Service", name: "Cleanroom equipment and accessories", serviceType: "Cleanroom equipment and controlled-environment accessories", provider: { "@id": organizationId } }
      ]
    };
    let script = document.querySelector('script[type="application/ld+json"]');
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }

  function setMetadata(title, description) {
    document.title = title;
    const origin = getSiteOrigin();
    const isRootPage = location.pathname === "/" || location.pathname === "/index.html";
    const canonicalUrl = `${origin}/`;
    ensureMeta('meta[name="description"]', "name", "description", description);
    ensureMeta('meta[name="robots"]', "name", "robots", isRootPage ? "index,follow" : "noindex,follow");
    ensureMeta('meta[property="og:type"]', "property", "og:type", "website");
    ensureMeta('meta[property="og:title"]', "property", "og:title", title);
    ensureMeta('meta[property="og:description"]', "property", "og:description", description);
    ensureMeta('meta[property="og:site_name"]', "property", "og:site_name", "SRS Engineering");
    ensureMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    ensureMeta('meta[property="og:image"]', "property", "og:image", `${origin}/srs-engineering-logo.webp`);
    ensureMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    ensureMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    ensureMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    ensureMeta('meta[name="twitter:image"]', "name", "twitter:image", `${origin}/srs-engineering-logo.webp`);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
    document.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"]').forEach((link) => { link.href = `${origin}/srs-engineering-mark.png`; });
    setStructuredData();
  }

  function setOrganizationData() {
    setStructuredData();
  }

  function updateHeader() {
    const header = document.querySelector("header");
    const row = header && header.querySelector(".nav-shell > div.relative > div.flex");
    if (!row || row.dataset.srsHeader === "true") return;
    row.dataset.srsHeader = "true";
    row.classList.add("srs-header-row");
    header.setAttribute("aria-label", "Site header");
    row.innerHTML = `${logo}
      <nav class="srs-nav" aria-label="Primary">${navLinks.map(([label, href]) => `<a href="${href}" data-section-link="${href.slice(1)}">${label}</a>`).join("")}</nav>
      <details class="srs-mobile"><summary aria-label="Open menu">Menu</summary><nav class="srs-mobile-nav" aria-label="Mobile">${navLinks.map(([label, href]) => `<a href="${href}" data-section-link="${href.slice(1)}">${label}</a>`).join("")}</nav></details>
      <a class="srs-quote srs-header-quote" href="#contact" aria-label="Request an enquiry"><span class="srs-header-quote-label">Request an enquiry</span><span aria-hidden="true">→</span></a>`;
    const menu = row.querySelector(".srs-mobile");
    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) menu.open = false;
    });
  }

  function updateFooter() {
    const footer = document.querySelector("footer");
    if (!footer) return;
    if (footer.dataset.srsFooter === "true") return;
    footer.dataset.srsFooter = "true";
    footer.removeAttribute("style");
    footer.className = "srs-site-footer";
    footer.innerHTML = `<div class="srs-footer-main"><div class="srs-footer-branding"><a class="srs-footer-brand" href="#top" aria-label="SRS Engineering home"><img src="/srs-engineering-logo.webp" alt="SRS Engineering, delivering quality and building trust" width="1154" height="207"></a><p>Design, construction and start-up of cleanrooms and associated controlled environments.</p><strong class="srs-footer-motto">Delivering quality, building trust.</strong></div><nav class="srs-footer-col" aria-label="Explore"><h2>Explore</h2><a href="#about">About</a><a href="#solutions">Solutions</a><a href="#product-range">Products</a><a href="#industries">Application areas</a><a href="#clients">Our clients</a><a href="#contact">Contact</a></nav><nav class="srs-footer-col" aria-label="Our solutions"><h2>Our solutions</h2><a href="#solutions">Modular cleanrooms</a><a href="#solutions">HVAC systems</a><a href="#product-range">Cleanroom equipment</a><a href="#product-range">Sampling & dispensing</a><a href="#product-range">Sterilizing tunnels</a></nav><div class="srs-footer-col srs-footer-connect"><h2>Connect with SRS</h2><a class="srs-footer-contact-link" href="tel:+918097708787"><svg viewBox="0 0 24 24"><path d="M21 16.5v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 10.2 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.8 3.2 2 2 0 0 1 3.8 1h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8L7 9.2a16 16 0 0 0 6 6l1.7-1.7a2 2 0 0 1 1.8-.6l3 .5a2 2 0 0 1 1.5 3.1Z"/></svg>+91 80977 08787</a><a class="srs-footer-contact-link" href="mailto:srsengineerings17@gmail.com"><svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>srsengineerings17@gmail.com</a><a class="srs-footer-contact-link" href="https://wa.me/918097708787" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7a8.5 8.5 0 1 1 16.3-3.8Z"/><path d="M8.5 8.5c.5 3 2 4.5 5 6l1.2-1.2 2 .8-.2 1.8c-4.8.8-9.7-4.2-9-8.8l1.8-.3.8 2Z"/></svg>WhatsApp SRS Engineering <span aria-hidden="true">&#8599;</span></a><address>Bhawani Chowk, B Cabin Road<br>Ambernath (East), Mumbai 421501</address></div></div><div class="srs-footer-bottom"><span>&copy; ${new Date().getFullYear()} SRS Engineering. All rights reserved.</span><span>Built on precision &middot; Delivering quality, building trust.</span></div>`;
  }

  function heroBeat(number, title, text) {
    return `<div class="hj-el absolute bottom-0 left-0 right-0 md:right-auto md:max-w-xl" style="--o:0"><div class="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9ad8f6]">${number}</div><h2 class="mt-2.5 text-balance font-display text-[1.35rem] font-semibold tracking-tight md:text-[1.9rem]">${title}</h2><p class="mt-3 text-[.95rem] leading-relaxed text-paper/85">${text}</p></div>`;
  }

  function aboutFeature() {
    return `<section id="about" class="srs-section srs-about-section"><div class="srs-about-feature"><div class="srs-about-copy"><p class="srs-kicker">Who we are</p><h2>Engineering<br>excellence.<br><span>Quality without<br>compromise.</span></h2><p class="srs-about-lead">We engineer the conditions where critical work can happen with confidence.</p><p>SRS Engineering began operations in July 2017, delivering equipment and services to a wide spectrum of industries and institutions. Our solutions are designed with a focus on saving customers time and money.</p><p>From modular cleanrooms and HVAC systems to specialized equipment and supporting infrastructure, we bring design, construction and start-up together.</p></div><div class="srs-about-visual"><img src="/hero/v3-2k/poster-d.webp" alt="Interior of a cleanroom with controlled-environment equipment" width="1248" height="832" loading="lazy" decoding="async"><div class="srs-est-badge"><small>EST.</small><strong>2017</strong><small>SRS ENGINEERING</small></div><div class="srs-quality-card"><small>OUR STANDARD</small><strong>Delivering quality, building trust.</strong><span>✓ &nbsp; OUR FOUNDING PROMISE</span></div></div></div></section>`;
  }

  function workingApproachFeature() {
    const steps = [
      ["01", "Understand", "We learn about your process, product, people and site requirements."],
      ["02", "Engineer", "We coordinate room layouts, HVAC, airflow and equipment as one system."],
      ["03", "Build", "We bring components, construction and installation together on site."],
      ["04", "Start up", "We check system operation and support a clear project handover."]
    ];
    return `<section class="srs-section srs-approach-section" aria-labelledby="approach-title"><div class="srs-approach-inner"><p class="srs-kicker">Our working approach</p><h2 id="approach-title">A clear path from planning to start-up</h2><ol class="srs-approach-grid">${steps.map(([number, title, text]) => `<li class="srs-approach-step"><span class="srs-approach-number">${number}</span><h3>${title}</h3><p>${text}</p></li>`).join("")}</ol></div></section>`;
  }

  function homePage() {
    const beats = [
      ["01 / Modular cleanrooms & HVAC", "Prefabricated cleanroom systems", "AHUs, ducting and insulation, filtration systems, lighting, wall partitions, ceilings and doors come together as a controlled environment."],
      ["02 / Airflow & dispensing", "Airflow built around the process", "Unidirectional airflow systems, vertical downflow and horizontal laminar flow, with sampling and dispensing booths."],
      ["03 / Sterilizing & biosafety", "Equipment for critical operations", "Sterilizing and depyrogenating tunnels, biological safety cabinets, air showers and garment storage cubicles."],
      ["04 / Pass boxes & filtration", "Controlled transfer and clean air", "Static and dynamic pass boxes, pre-filters and HEPA filters for cleanroom applications."],
      ["05 / Room fittings & accessories", "The details that complete the room", "Doors, ducting, flooring, light fixtures and stainless steel ladders, crossover benches, cage trolleys, lockers and pallets."]
    ];
    return `<main class="flex-1 srs-page">
      <section id="top" class="hj-track relative bg-ink text-paper" aria-label="SRS Engineering cleanroom systems" style="height:800vh">
        <div class="hj-pin sticky top-0 overflow-hidden" style="height:100svh">
          <div class="hj-stage absolute inset-0 overflow-hidden">
            <picture aria-hidden="true"><img src="/hero/v3-2k/poster-d.webp" alt="" width="1920" height="1080" fetchpriority="high" decoding="async" class="absolute inset-0 block h-full w-full object-cover"></picture>
            <canvas aria-hidden="true" class="absolute inset-0 block h-full w-full"></canvas>
            <div class="hj-scrim pointer-events-none absolute inset-0" style="background:linear-gradient(to bottom,rgba(8,10,12,.55),rgba(8,10,12,.12) 38%,rgba(8,10,12,.84) 100%)"></div>
            <div class="hj-ascent pointer-events-none absolute inset-x-0 top-0 flex items-center justify-center"><div class="container-x relative w-full text-center"><p class="hj-el hj-ascent-line absolute inset-x-0 mx-auto max-w-[26ch] text-balance font-display text-2xl font-semibold text-white md:text-5xl">Clean rooms for critical work.</p><p class="hj-el hj-ascent-line absolute inset-x-0 mx-auto max-w-[26ch] text-balance font-display text-2xl font-semibold text-white md:text-5xl">Designed, built and started up by SRS Engineering.</p></div></div>
          </div>
          <div class="hj-content absolute inset-x-0 top-0" style="height:100svh"><div class="hj-copy absolute inset-0" style="position:absolute;inset:0">
            <div class="hj-h1 hj-el container-x absolute inset-x-0 top-[17vh]" style="--o:1;position:absolute;left:0;right:0;top:17vh;z-index:3"><div class="srs-hero-copy"><p class="srs-kicker">Cleanroom & controlled-environment engineering</p><h1 class="mt-4 text-balance font-display text-4xl font-semibold leading-[1.04] tracking-tight md:text-6xl">Cleanroom systems, engineered for critical work</h1><p class="mt-5 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">SRS Engineering designs, builds and starts up modular cleanrooms, HVAC systems and controlled environments.</p><a class="srs-quote mt-7" href="#contact">Request a quote <span aria-hidden="true">→</span></a><p class="mt-5 font-mono text-[11px] uppercase tracking-[.16em] text-white/65">Operations began July 2017 · Delivering quality, building trust</p></div></div>
          </div></div>
          <div class="hj-beats container-x absolute inset-x-0 bottom-[7vh] md:bottom-[8vh]" style="position:absolute;left:0;right:0;bottom:8vh;z-index:4"><div class="relative h-[14rem] md:h-[17rem]">${beats.map((beat) => heroBeat(...beat)).join("")}</div></div>
          <div class="hj-dots absolute right-5 top-1/2 hidden -translate-y-1/2 flex-col gap-3.5 md:flex">${beats.map(() => '<span data-on="false" class="size-2 rounded-full bg-white/30 transition-all duration-300 data-[on=true]:scale-150 data-[on=true]:bg-[#33a1e0]"></span>').join("")}</div>
        </div>
      </section>
      ${aboutFeature()}
      ${trustFeature()}
      ${solutionsFeature()}
      ${productsFeature()}
      ${industryFeature()}
      ${contactFeature()}
    </main>`;
  }

  function trustFeature() {
    const clients = [
      ["indo-amines.png", "Indo Amines Limited"],
      ["manbro-pharma.png", "Manbro Pharma Pvt. Ltd."],
      ["ayushree-pharmaceuticals.png", "Ayushree Pharmaceuticals Pvt. Ltd."],
      ["grindwell-norton.png", "Grindwell Norton Ltd."],
      ["aqua-pools-indore.png", "Aqua Pools Indore"],
      ["arca.png", "ARCA"],
      ["cureworth-drugs.png", "Cureworth Drugs & Intermediates Pvt. Ltd."],
      ["saint-gobain.png", "Saint-Gobain"]
    ];
    const logoCards = (duplicate = false) => clients.map(([image, name]) => `<div class="srs-client-logo-card"><img src="/img/client-logos/${image}" alt="${duplicate ? "" : name}"${duplicate ? ' aria-hidden="true"' : ' loading="lazy"'}></div>`).join("");
    return `<section id="clients" class="srs-section srs-section-dark"><p class="srs-kicker">Our clients</p><h2>Built on experience and accountable delivery</h2><div class="grid grid-cols-1 gap-4 md:grid-cols-3"><article class="rounded-xl border border-white/15 bg-white/5 p-6"><p class="font-mono text-sm uppercase tracking-widest text-[#9ad8f6]">Since 2017</p><h3 class="mt-3 text-xl font-semibold">Focused experience</h3><p class="mt-2 text-sm leading-relaxed text-white/75">Serving industries and institutions with cleanroom and controlled-environment solutions.</p></article><article class="rounded-xl border border-white/15 bg-white/5 p-6"><p class="font-mono text-sm uppercase tracking-widest text-[#9ad8f6]">One coordinated team</p><h3 class="mt-3 text-xl font-semibold">Design through start-up</h3><p class="mt-2 text-sm leading-relaxed text-white/75">Design, construction and system start-up coordinated around your project requirements.</p></article><article class="rounded-xl border border-white/15 bg-white/5 p-6"><p class="font-mono text-sm uppercase tracking-widest text-[#9ad8f6]">Our commitment</p><h3 class="mt-3 text-xl font-semibold">Delivering quality, building trust</h3><p class="mt-2 text-sm leading-relaxed text-white/75">Clear communication and careful delivery for critical environments.</p></article></div><div class="srs-client-marquee" role="region" aria-label="Client logos" tabindex="0"><div class="srs-client-track"><div class="srs-client-logo-group">${logoCards()}</div><div class="srs-client-logo-group" aria-hidden="true">${logoCards(true)}</div></div></div></section>`;
  }

  function aboutPage() {
    return `<main class="flex-1 srs-page">${aboutFeature()}<section class="srs-section srs-section-dark"><p class="srs-kicker">Products & services</p><h2>Systems, equipment and accessories</h2><div class="srs-card-grid">${cards(products)}</div></section><section class="srs-section"><p class="srs-kicker">Application areas</p><h2>Industries and institutions served</h2><div class="srs-apps">${apps.map((item) => `<span>${item}</span>`).join("")}</div></section><section class="srs-section srs-section-dark"><p class="srs-kicker">Contact</p><h2>Reach SRS Engineering</h2><p>Contact: Ravindra Borade</p><div class="srs-contact-grid"><div class="srs-contact-card"><h3>Phone</h3><a href="tel:+918097708787">+91 80977 08787</a></div><div class="srs-contact-card"><h3>Email</h3><a href="mailto:srsengineerings17@gmail.com">srsengineerings17@gmail.com</a></div><div class="srs-contact-card"><h3>Address</h3><p>Bhawani Chowk, B Cabin Road, Ambernath (East), 421501, Mumbai, India</p></div></div></section></main>`;
  }

  function contactFeature() {
    const industries = ["Pharmaceuticals", "Healthcare, pathology & microbiology", "Biotechnology", "Aerospace", "Medical devices", "Microelectronics", "Food & beverages", "Nanotechnology"];
    return `<section id="contact" class="srs-contact-page"><div class="srs-contact-layout"><section class="srs-contact-info"><div class="srs-contact-kicker">Let's talk about your project</div><h2>Let's build your<br><span>controlled<br>environment.</span></h2><p class="srs-contact-lead">Tell us about your project. Our team is ready to help.</p><div class="srs-contact-person"><div class="srs-contact-initials" aria-hidden="true">RB</div><div><small>Your contact</small><strong>Ravindra Borade</strong></div></div><a class="srs-contact-row" href="tel:+918097708787"><span><svg viewBox="0 0 24 24"><path d="M21 16.5v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 10.2 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.8 3.2 2 2 0 0 1 3.8 1h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8L7 9.2a16 16 0 0 0 6 6l1.7-1.7a2 2 0 0 1 1.8-.6l3 .5a2 2 0 0 1 1.5 3.1Z"/></svg></span><span><small>Call us</small><strong>+91 80977 08787</strong></span><span class="srs-contact-arrow" aria-hidden="true">&#8599;</span></a><a class="srs-contact-row" href="mailto:srsengineerings17@gmail.com"><span><svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg></span><span><small>Email</small><strong>srsengineerings17@gmail.com</strong></span><span class="srs-contact-arrow" aria-hidden="true">&#8599;</span></a><a class="srs-contact-row" href="https://maps.google.com/?q=Bhawani%20Chowk%2C%20B%20Cabin%20Road%2C%20Ambernath%20East%2C%20Maharashtra%20421501%2C%20India" target="_blank" rel="noopener noreferrer"><span><svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg></span><span><small>Visit us</small><strong>Bhawani Chowk, B Cabin Road, Ambernath (East), Mumbai 421501</strong></span><span class="srs-contact-arrow" aria-hidden="true">&#8599;</span></a></section><section class="srs-contact-form-side"><div class="srs-contact-form-head"><h2>Project inquiry</h2><a href="https://wa.me/918097708787?text=Hello%20SRS%20Engineering%2C%20I%20have%20a%20project%20inquiry." target="_blank" rel="noopener noreferrer">Reply via WhatsApp <svg viewBox="0 0 24 24"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7a8.5 8.5 0 1 1 16.3-3.8Z"/><path d="M8.5 8.5c.5 3 2 4.5 5 6l1.2-1.2 2 .8-.2 1.8c-4.8.8-9.7-4.2-9-8.8l1.8-.3.8 2Z"/></svg></a></div><form id="srs-inquiry-form" class="srs-inquiry-form" novalidate><div class="srs-inquiry-grid"><div class="srs-field"><label for="srs-full-name">Full name <span class="srs-required">*</span></label><input id="srs-full-name" name="fullName" autocomplete="name" placeholder="Your full name" required aria-describedby="srs-full-name-error"><p class="srs-field-error" id="srs-full-name-error"></p></div><div class="srs-field"><label for="srs-company">Company name</label><input id="srs-company" name="company" autocomplete="organization" placeholder="Your organization"></div><div class="srs-field"><label for="srs-mobile">Mobile number <span class="srs-required">*</span></label><input id="srs-mobile" name="mobile" type="tel" autocomplete="tel" pattern="[0-9+(). -]{7,20}" placeholder="Your contact number" required aria-describedby="srs-mobile-error"><p class="srs-field-error" id="srs-mobile-error"></p></div><div class="srs-field"><label for="srs-email">Email address</label><input id="srs-email" name="email" type="email" autocomplete="email" placeholder="name@company.com" aria-describedby="srs-email-error"><p class="srs-field-error" id="srs-email-error"></p></div><div class="srs-field"><label for="srs-service">Service required</label><select id="srs-service" name="service"><option value="">Select a solution</option><option>Modular cleanroom</option><option>HVAC system</option><option>Cleanroom equipment</option><option>Airflow and dispensing</option><option>Filtration and pass boxes</option><option>Other requirement</option></select></div><div class="srs-field"><label for="srs-industry">Industry</label><select id="srs-industry" name="industry"><option value="">Select your industry</option>${industries.map((item) => `<option>${item}</option>`).join("")}</select></div><div class="srs-field srs-field-full"><label for="srs-location">Project location</label><input id="srs-location" name="location" autocomplete="address-level2" placeholder="City, state or site location"></div><div class="srs-field srs-field-full"><label for="srs-requirements">Project requirements</label><textarea id="srs-requirements" name="requirements" placeholder="Tell us about your project or environment"></textarea></div></div><div class="srs-inquiry-footer"><span class="srs-inquiry-required-note"><span>*</span> Required fields</span><button class="srs-inquiry-submit" type="submit">Send inquiry via WhatsApp <span aria-hidden="true">&#8599;</span></button></div><p class="srs-inquiry-note">Your message opens in WhatsApp so you can review and send it directly to SRS Engineering.</p><p id="srs-inquiry-status" class="srs-inquiry-status" role="status" aria-live="polite"></p></form></section></div><div class="srs-contact-map-wrap"><iframe class="srs-contact-map" title="Map to SRS Engineering in Ambernath" src="https://maps.google.com/maps?q=Bhawani%20Chowk%2C%20B%20Cabin%20Road%2C%20Ambernath%20East%2C%20Maharashtra%20421501%2C%20India&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div></section>`;
  }

  function contactPage() {
    return `<main class="flex-1 srs-page">${contactFeature()}</main>`;
  }

  function updateFloatingContact() {
    if (document.getElementById("srs-floating-contact")) return;
    const controls = document.createElement("div");
    controls.id = "srs-floating-contact";
    controls.className = "srs-floating-contact";
    controls.setAttribute("aria-label", "Contact SRS Engineering");
    controls.innerHTML = `<a class="srs-floating-whatsapp" href="https://wa.me/918097708787?text=Hello%20SRS%20Engineering%2C%20I%20am%20interested%20in%20your%20cleanroom%20and%20HVAC%20services.%20Please%20contact%20me%20to%20discuss%20a%20quote." target="_blank" rel="noopener noreferrer" aria-label="Send SRS Engineering a WhatsApp enquiry"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7a8.5 8.5 0 1 1 16.3-3.8Z"/><path d="M8.5 8.5c.5 3 2 4.5 5 6l1.2-1.2 2 .8-.2 1.8c-4.8.8-9.7-4.2-9-8.8l1.8-.3.8 2Z"/></svg><span>WhatsApp</span></a><a class="srs-floating-call" href="tel:+918097708787" aria-label="Call SRS Engineering at +91 80977 08787"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 16.5v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 10.2 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.8 3.2 2 2 0 0 1 3.8 1h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8L7 9.2a16 16 0 0 0 6 6l1.7-1.7a2 2 0 0 1 1.8-.6l3 .5a2 2 0 0 1 1.5 3.1Z"/></svg><span>Call</span></a>`;
    document.body.appendChild(controls);
  }

  function updateBackToTop() {
    if (document.getElementById("srs-back-to-top")) return;
    const button = document.createElement("button");
    button.id = "srs-back-to-top";
    button.className = "srs-back-to-top";
    button.type = "button";
    button.setAttribute("aria-label", "Back to top");
    button.innerHTML = '<span aria-hidden="true">↑</span>';
    button.addEventListener("click", () => window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
    }));
    document.body.appendChild(button);
    const updateVisibility = () => button.classList.toggle("is-visible", window.scrollY > 600);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    updateVisibility();
  }

  function setupNavigation() {
    const header = document.querySelector("header");
    const links = Array.from(document.querySelectorAll("[data-section-link]"));
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if (!header || !links.length || !sections.length) return;
    let ticking = false;
    const update = () => {
      const marker = window.scrollY + header.getBoundingClientRect().height + 100;
      let activeId = sections[0].id;
      for (const section of sections) {
        if (section.getBoundingClientRect().top + window.scrollY <= marker) activeId = section.id;
      }
      links.forEach((link) => {
        if (link.dataset.sectionLink === activeId) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
      header.classList.toggle("is-scrolled", window.scrollY > 24);
      ticking = false;
    };
    const requestUpdate = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("hashchange", requestUpdate);
    requestUpdate();
  }

  function setupClientCarousel() {
    const carousel = document.querySelector(".srs-client-marquee");
    const track = carousel && carousel.querySelector(".srs-client-track");
    const group = track && track.querySelector(".srs-client-logo-group");
    if (!carousel || !track || !group) return;
    let offset = 0;
    let frame = 0;
    let lastTime = 0;
    let paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderOffset = () => {
      const loopWidth = group.getBoundingClientRect().width;
      if (loopWidth > 0) offset = ((offset % loopWidth) + loopWidth) % loopWidth;
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    };
    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    };
    const animate = (time) => {
      if (paused) return;
      if (lastTime) offset += (time - lastTime) * 0.05;
      lastTime = time;
      renderOffset();
      frame = window.requestAnimationFrame(animate);
    };
    const setPaused = (shouldPause) => {
      paused = shouldPause;
      if (paused) stop();
      else if (!frame) frame = window.requestAnimationFrame(animate);
    };
    carousel.addEventListener("mouseenter", () => setPaused(true));
    carousel.addEventListener("mouseleave", () => setPaused(false));
    carousel.addEventListener("focusin", () => setPaused(true));
    carousel.addEventListener("focusout", (event) => {
      if (!carousel.contains(event.relatedTarget)) setPaused(false);
    });
    window.addEventListener("resize", renderOffset);
    renderOffset();
    if (!paused) frame = window.requestAnimationFrame(animate);
  }

  function setupContactForm() {
    const form = document.getElementById("srs-inquiry-form");
    if (!form || form.dataset.bound === "true") return;
    form.dataset.bound = "true";
    const status = document.getElementById("srs-inquiry-status");
    const validateField = (field) => {
      const message = field.validity.valueMissing
        ? "Please complete this required field."
        : field.validity.typeMismatch
          ? "Enter a valid email address."
          : field.validity.patternMismatch
            ? "Enter a valid phone number using digits and common phone symbols."
            : "";
      field.setAttribute("aria-invalid", String(Boolean(message)));
      const error = field.id && document.getElementById(`${field.id}-error`);
      if (error) error.textContent = message;
      return !message;
    };
    form.querySelectorAll("input,select,textarea").forEach((field) => {
      field.addEventListener("blur", () => {
        if (field.value || field.required || field.getAttribute("aria-invalid") === "true") validateField(field);
      });
      field.addEventListener("input", () => {
        if (field.getAttribute("aria-invalid") === "true") validateField(field);
      });
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const fieldsToValidate = Array.from(form.querySelectorAll("input,select,textarea"));
      const invalid = fieldsToValidate.filter((field) => !validateField(field));
      if (invalid.length) {
        status.textContent = "Please correct the highlighted fields before continuing.";
        invalid[0].focus();
        return;
      }
      const data = new FormData(form);
      const fields = [["Name", "fullName"], ["Company", "company"], ["Mobile", "mobile"], ["Email", "email"], ["Service required", "service"], ["Industry", "industry"], ["Project location", "location"], ["Project requirements", "requirements"]];
      const message = ["Hello SRS Engineering, I have a project inquiry.", ...fields.filter(([, key]) => String(data.get(key) || "").trim()).map(([label, key]) => `${label}: ${String(data.get(key)).trim()}`)].join("\n");
      const url = `https://wa.me/918097708787?text=${encodeURIComponent(message)}`;
      const opened = window.open(url, "_blank");
      if (opened) { opened.opener = null; status.textContent = "Your inquiry is ready in WhatsApp. Review it there and tap Send."; }
      else window.location.href = url;
    });
  }

  function solutionsFeature() {
    const showcase = [
      ["modular-cleanroom", "Modular cleanroom interiors", "Prefabricated cleanroom spaces with coordinated walls, ceilings, doors and controlled airflow.", 1248, 832],
      ["hvac-air-handling", "HVAC engineering", "Air handling units and ducting designed to support controlled environments.", 1344, 756],
      ["pharma-equipment", "Pharmaceutical equipment", "Cleanroom equipment for controlled production and handling environments.", 1152, 864],
      ["operating-theatre", "Operating theatre solutions", "Controlled-environment systems and airflow solutions for theatre applications.", 1152, 864]
    ];
    return `<section id="solutions" class="srs-section srs-products-showcase"><p class="srs-kicker">Services overview</p><h2>Cleanroom and controlled-environment services</h2><div class="srs-solution-grid">${showcase.map(([image, title, text, width, height]) => `<article class="srs-solution-card"><img src="/img/srs-products/${image}.webp" alt="${title}" width="${width}" height="${height}" sizes="(max-width: 767px) 100vw, 50vw" loading="lazy" decoding="async"><div><h3>${title}</h3><p>${text}</p></div></article>`).join("")}</div></section>`;
  }

  function productsFeature() {
    const catalog = [
      ["sterilizing-tunnel.webp", "Sterilizing & depyrogenating tunnels"],
      ["horizontal-laminar-flow.webp", "Horizontal laminar flow workstations"],
      ["sampling-dispensing-booth.webp", "Sampling & dispensing booths"],
      ["unidirectional-airflow.webp", "Unidirectional airflow systems"],
      ["dynamic-pass-box.webp", "Dynamic pass boxes"],
      ["static-pass-box.webp", "Static pass boxes"],
      ["hepa-ulpa-filters.webp", "HEPA / ULPA filters"],
      ["prefilters.webp", "Pre-filters"],
      ["crossover-bench.webp", "Stainless steel crossover benches"],
      ["sliding-window.webp", "Cleanroom windows"],
      ["stainless-steel-locker.webp", "Stainless steel lockers"],
      ["stainless-steel-pallet.webp", "Stainless steel pallets"]
    ];
    return `<section class="srs-section srs-product-catalog" id="product-range"><p class="srs-kicker">Products & equipment</p><h2>Equipment for every part of the cleanroom</h2><p class="srs-product-intro">Explore cleanroom equipment, airflow systems, filtration and stainless steel accessories.</p><div class="srs-catalog-grid">${catalog.map(([image, title]) => `<article class="srs-catalog-card"><img src="/img/srs-products/${image}?v=2" alt="${title}" width="600" height="420" sizes="(max-width: 560px) 50vw, 25vw" loading="lazy" decoding="async"><h3>${title}</h3></article>`).join("")}</div></section>`;
  }

  function productsPage() {
    return `<main class="flex-1 srs-page">${solutionsFeature()}${productsFeature()}</main>`;
  }

  function industryFeature() {
    const industryList = ["Pharmaceuticals", "Healthcare, pathology & microbiology", "Biotechnology", "Aerospace", "Medical devices", "Microelectronics", "Food & beverages", "Nanotechnology"];
    const icons = [
      '<svg viewBox="0 0 24 24"><path d="M4 20V7l8-4 8 4v13"/><path d="M9 20v-5h6v5M8 9h2m4 0h2m-8 3h2m4 0h2"/></svg>',
      '<svg viewBox="0 0 24 24"><path d="M20.8 8.6c0 5.1-8.8 11.1-8.8 11.1S3.2 13.7 3.2 8.6A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8.8 2.2Z"/><path d="M4.5 12h4l1.5-3 2.2 6 1.5-3h5.8"/></svg>',
      '<svg viewBox="0 0 24 24"><path d="M9 3h6m-5 0v6l-3.5 9A2 2 0 0 0 8.4 21h7.2a2 2 0 0 0 1.9-3l-3.5-9V3"/><path d="M8 15h8"/></svg>',
      '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.5"/><path d="M12 2.5c3.7 0 5 2.2 3.5 4.6M21 12c0 3.7-2.2 5-4.6 3.5M12 21c-3.7 0-5-2.2-3.5-4.6M3 12c0-3.7 2.2-5 4.6-3.5"/><circle cx="12" cy="12" r="9.5" stroke-dasharray="2 3"/></svg>',
      '<svg viewBox="0 0 24 24"><path d="M2.5 12h5l2.5-7 4 14 2.5-7h5"/></svg>',
      '<svg viewBox="0 0 24 24"><path d="M4 19V5h16v14H4Z"/><path d="M8 9h8m-8 6h8M9 5V3m6 2V3m-6 18v-2m6 2v-2M4 9H2m2 6H2m20-6h-2m2 6h-2"/></svg>',
      '<svg viewBox="0 0 24 24"><path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4m0-12.8L17 7M7 17l-1.4 1.4"/><circle cx="12" cy="12" r="5"/><path d="M10 12h4"/></svg>',
      '<svg viewBox="0 0 24 24"><path d="M3 7h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 17h8a3 3 0 1 1-3 3"/></svg>'
    ];
    return `<section id="industries" class="srs-section srs-industries-section"><div class="srs-industries-layout"><div class="srs-industries-copy"><p class="srs-kicker">Application areas</p><h2>Environments<br>for<br><span>critical<br>industries.</span></h2><p>SRS Engineering supports the specialized needs of user industries and institutions.</p><a class="srs-industry-cta" href="#contact">Tell us about your sector <span aria-hidden="true">&#8599;</span></a></div><ol class="srs-industry-list">${industryList.map((item, index) => `<li class="srs-industry-row"><span class="srs-industry-number">${String(index + 1).padStart(2, "0")}</span><span class="srs-industry-icon" aria-hidden="true">${icons[index]}</span><span class="srs-industry-name">${item}</span></li>`).join("")}</ol></div></section>`;
  }

  function applicationsPage() {
    return `<main class="flex-1 srs-page">${industryFeature()}</main>`;
  }

  function noticePage(title, text) {
    return `<main class="flex-1 srs-page"><section class="srs-section srs-section-dark"><p class="srs-kicker">SRS Engineering</p><h1 class="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">${title}</h1><p class="mt-5 text-lg">${text}</p><a class="srs-quote mt-7" href="/about/index.html">Company profile <span aria-hidden="true">→</span></a><a class="srs-quote ml-3 mt-7" href="#contact">Contact SRS Engineering <span aria-hidden="true">→</span></a></section><section class="srs-section"><h2>Design, construction and start-up</h2><p>SRS Engineering began operations in July 2017 and provides clean rooms and associated controlled environments, modular cleanroom systems, HVAC, equipment and accessories.</p><div class="srs-apps">${apps.map((item) => `<span>${item}</span>`).join("")}</div></section></main>`;
  }

  function render() {
    // A plain homepage link should always begin at frame zero of the scroll-driven hero.
    // Disable browser scroll restoration so a prior visit cannot reopen halfway through it.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    installStyles();
    updateHeader();
    updateFooter();
    updateFloatingContact();
    setOrganizationData();
    const main = document.querySelector("main");
    if (!main) return;
    const path = location.pathname.toLowerCase();
    const isHome = path === "/" || path.endsWith("/index.html") && path.split("/").filter(Boolean).length === 1;
    const hasHomeAnchor = isHome && Boolean(location.hash);
    if (isHome && !hasHomeAnchor) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const productPaths = ["/cleanroom-equipment", "/modular-cleanroom", "/modular-cleanrooms", "/air-shower", "/biosafety-cabinet", "/cleanroom-doors", "/epoxy-flooring", "/fume-cabinet", "/fume-hood", "/hepa-filtration", "/laminar-airflow", "/pass-box", "/turnkey-services"];
    const sectionForPath = path.startsWith("/contact") ? "contact" : path.startsWith("/about") ? "about" : path.startsWith("/sectors") ? "industries" : productPaths.some((prefix) => path.startsWith(prefix)) ? "product-range" : "top";
    main.outerHTML = homePage();
    setMetadata("SRS Engineering | Modular Cleanrooms, Cleanroom Design & HVAC", "SRS Engineering designs, constructs and starts up modular cleanrooms, cleanroom HVAC systems and associated controlled environments.");
    setupContactForm();
    setupNavigation();
    setupClientCarousel();
    updateBackToTop();
    if (!isHome) history.replaceState(null, "", `/#${sectionForPath}`);
    const target = isHome ? location.hash.slice(1) : sectionForPath;
    if (target) window.setTimeout(() => document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    else if (isHome) window.setTimeout(() => window.scrollTo({ top: 0, left: 0, behavior: "instant" }), 80);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render, { once: true });
  } else {
    render();
  }
})();
