/* ═══════════════════════════════════════════════════════════════════
   ASTRINIQUE — Luxury Edition (GSAP + Anime.js + Full Auth & Workspace)
   ═══════════════════════════════════════════════════════════════════ */

const GOOGLE_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>`;

const API_BASE = (() => {
  const host = location.hostname;
  const port = location.port;
  if (host === '127.0.0.1' && port === '5500') return 'http://127.0.0.1:3000';
  if (host === 'astrinique.com.ng' || host.endsWith('.astrinique.com.ng')) return 'https://api.astrinique.com.ng';
  return '';
})();

const page = document.body.dataset.page || 'home';

// Redirect legacy retired pages cleanly
if (['model', 'capabilities', 'docs', 'api-keys'].includes(page)) {
  window.location.replace('index.html');
}

const pageMap = {
  home: home(),
  about: about(),
  services: services(),
  pricing: pricing(),
  request: request(),
  astraz: product(
    'Astraz',
    'An intelligent assistant for the questions, projects, and ideas that move you forward.',
    'assets/astraz-logo.png',
    ['Answers and research', 'Writing and brainstorming', 'Image creation', 'Code assistance'],
    'https://astraz.online',
    'Open Astraz'
  ),
  locovend: locovendPage(),
  login: auth('Sign in', 'login'),
  signup: auth('Create your account', 'signup'),
  'forgot-password': auth('Reset your password', 'forgot-password'),
  'reset-password': auth('Set a new password', 'reset-password'),
  dashboard: dashboardView()
};

const titles = {
  home: 'Astrinique — Technology with Direction',
  about: 'About — Astrinique',
  services: 'Services — Astrinique',
  pricing: 'Pricing — Astrinique',
  request: 'Start a Project — Astrinique',
  astraz: 'Astraz — Astrinique',
  locovend: 'LocoVend — Find Near, Buy Here | Astrinique',
  login: 'Sign In — Astrinique',
  signup: 'Create Account — Astrinique',
  'forgot-password': 'Reset Password — Astrinique',
  'reset-password': 'New Password — Astrinique',
  dashboard: 'Client Workspace — Astrinique'
};

document.title = titles[page] || 'Astrinique';
document.body.insertAdjacentHTML('afterbegin', '<canvas id="luxury-canvas" aria-hidden="true"></canvas><div class="cursor-halo" aria-hidden="true"></div>');
document.querySelector('#site').innerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>
  <div id="top"></div>
  ${header(page)}
  ${pageMap[page] || pageMap.home}
  ${footer()}
  <div class="scroll-progress" aria-hidden="true"></div>
`;
document.querySelector('main')?.setAttribute('id', 'main');

/* ══════════════════════════════════════════════════
   PAGE GENERATORS
   ══════════════════════════════════════════════════ */

function home() {
  const marqueeText = `
    <div class="marquee-item">Astrinique <span>✳</span> Astraz AI <span>✳</span> LocoVend <span>✳</span> Bespoke Software <span>✳</span> Hyperlocal Commerce <span>✳</span> Katsina to the World <span>✳</span></div>
  `;
  return `<main>
    <section class="futuristic-hero">
      <div class="hero-grid-overlay" aria-hidden="true"></div>
      <div class="hero-aura" aria-hidden="true"></div>
      <div class="container hero-centered">
        <div class="hero-copy">
          <div class="hero-status-pill"><i class="pulse-dot"></i> Systems Online · Nigeria → Global</div>
          <h1 class="kinetic-title">
            <span class="word-wrap"><span class="word">Engineering</span></span>
            <span class="word-wrap"><span class="word">the</span></span>
            <span class="word-wrap"><span class="word"><em>future</em></span></span>
            <span class="word-wrap"><span class="word">of</span></span>
            <span class="word-wrap"><span class="word"><em>craft.</em></span></span>
          </h1>
          <p class="lead hero-intro">Astrinique architects flagship software, intelligent assistants, and hyperlocal commerce platforms built with uncompromising precision.</p>
          <div class="btn-row">
            <a class="btn btn-primary" href="services.html">Explore Capabilities</a>
            <a class="btn btn-outline" href="locovend.html">Discover LocoVend</a>
          </div>
          <div class="hero-pill-bar">
            <a href="astraz.html" class="hero-glass-pill"><span>01</span> Astraz AI</a>
            <a href="locovend.html" class="hero-glass-pill"><span>02</span> LocoVend</a>
            <span class="hero-glass-pill"><span>03</span> 20+ Countries</span>
          </div>
          <div class="hero-scroll-cue" aria-hidden="true">
            <span>Scroll to explore</span>
            <i></i>
          </div>
        </div>
      </div>
    </section>

    <section class="marquee-band" aria-hidden="true">
      <div class="marquee-track">${marqueeText}${marqueeText}${marqueeText}</div>
    </section>

    <section class="section section-products" id="products">
      <div class="container">
        <div class="section-heading heading-split">
          <div>
            <p class="overline">01 — Flagship Creations</p>
            <h2>Built for<br><em>what comes next.</em></h2>
          </div>
          <p class="lead">Two focused products—an intelligent personal assistant and a hyperlocal marketplace—engineered from first principles.</p>
        </div>
        <div class="bento-showcase">
          <a href="astraz.html" class="holo-card">
            <div class="panel-top"><span>01 / AI Assistant</span><b>↗</b></div>
            <div class="holo-card-visual"><img src="assets/astraz-logo.png" alt="Astraz"></div>
            <div class="panel-copy">
              <h3>Astraz</h3>
              <p>An intelligent workspace to research, write, generate imagery, and ship code faster.</p>
              <span class="panel-link">Discover Astraz →</span>
            </div>
          </a>
          <a href="locovend.html" class="holo-card">
            <div class="panel-top"><span>02 / Hyperlocal Marketplace</span><b>↗</b></div>
            <div class="holo-card-visual"><img src="assets/locovend-icon.jpg" alt="LocoVend" style="border-radius:24px;"></div>
            <div class="panel-copy">
              <h3>LocoVend</h3>
              <p>Find Near, Buy Here — connecting local vendors and nearby shoppers on Web, iOS &amp; Android.</p>
              <span class="panel-link">Explore LocoVend →</span>
            </div>
          </a>
        </div>
      </div>
    </section>

    <section class="section section-studio">
      <div class="container">
        <div class="section-heading">
          <p class="overline">02 — Architecture of Craft</p>
          <h2>Precision at<br><em>every layer.</em></h2>
        </div>
        <div class="process-future-grid">
          ${[
            ['01 / Listen', 'Human-First Discovery', 'We map real-world friction before writing a single line of code.'],
            ['02 / Architect', 'Systems & Experience', 'Design and engineering unified into a coherent, resilient blueprint.'],
            ['03 / Engineer', 'Rapid Execution', 'Clean, scalable software shipped in focused, measurable milestones.'],
            ['04 / Elevate', 'Enduring Polish', 'Micro-interactions, speed, and security refined to flagship standards.']
          ].map(([num, title, desc]) => `
            <article class="process-node">
              <span class="process-num">${num}</span>
              <h3>${title}</h3>
              <p class="text-muted" style="font-size:0.88rem;margin:0;">${desc}</p>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="section section-locovend" id="locovend">
      <div class="container locovend-card">
        <div class="loco-icon-badge" style="width:130px;height:130px;justify-self:center;"><img src="assets/locovend-icon.jpg" alt="LocoVend"></div>
        <div class="loco-copy">
          <p class="overline">Spotlight · Find Near, Buy Here</p>
          <h2>Meet us at<br><em>LocoVend.</em></h2>
          <p>Launching in Katsina, Nigeria — empowering local vendors with full storefronts across Web, iOS &amp; Android for ₦2,000, and giving shoppers 25% off in-app plus free delivery above ₦5,000.</p>
          <div class="btn-row" style="margin-top:24px;">
            <a href="locovend.html" class="btn btn-primary">Explore LocoVend</a>
            <a href="locovend.html#invest" class="btn btn-outline">Partner &amp; Invest</a>
          </div>
        </div>
        <div class="loco-side-note">Katsina → 5 States<br>By End of 2027</div>
      </div>
    </section>

    <section class="section section-numbers">
      <div class="container">
        <div class="section-heading">
          <p class="overline">03 — Telemetry &amp; Reach</p>
          <h2>Modest beginnings.<br><em>Global trajectory.</em></h2>
        </div>
        <div class="gauge-grid">
          ${[
            ['20', '+', 'Countries Reached', 72],
            ['50', 'K+', 'Active Users', 85],
            ['1000', '+', 'Students Inspired', 92]
          ].map(([count, suffix, label, pct]) => `
            <div class="gauge-card" data-pct="${pct}">
              <div class="gauge-ring">
                <svg viewBox="0 0 120 120"><circle class="gauge-bg" cx="60" cy="60" r="54"/><circle class="gauge-fg" cx="60" cy="60" r="54"/></svg>
                <span class="gauge-val" data-count="${count}" data-suffix="${suffix}">${count}${suffix}</span>
              </div>
              <span class="gauge-label">${label}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
    ${cta("Let's build something extraordinary.", "Tell us what you're imagining. We'll architect the path from concept to flagship launch.", 'Begin a Conversation', 'request.html')}
  </main>`;
}

function locovendPage() {
  return `<main>
    <section class="subhero product-subhero">
      <div class="container product-hero-layout">
        <div>
          <p class="overline">A Product by Astrinique · Hyperlocal Commerce</p>
          <h1>LocoVend.<br><em>Find Near, Buy Here.</em></h1>
          <p class="lead hero-intro">A hyperlocal digital marketplace connecting customers with nearby vendors — allowing them to discover locally available products, browse digital storefronts, and place orders through one unified platform.</p>
          <div class="btn-row">
            <a class="btn btn-primary" href="#invest">Invest or Partner</a>
            <a class="btn btn-ghost" href="#overview">Read the Vision <span class="arrow">→</span></a>
          </div>
        </div>
        <div class="loco-brand-showcase">
          <div class="loco-logo-frame"><img src="assets/locovend-logo.jpg" alt="LocoVend — Find Near, Buy Here"></div>
          <div class="loco-icon-badge"><img src="assets/locovend-icon.jpg" alt="LocoVend App Icon"></div>
        </div>
      </div>
    </section>

    <section class="section section-dark" id="overview">
      <div class="container">
        <div class="loco-section-block">
          <p class="overline">Overview &amp; Approach</p>
          <h3>Solving both sides of local commerce simultaneously.</h3>
          <p>LocoVend is a hyperlocal digital marketplace that connects customers with nearby vendors, allowing them to discover locally available products, browse digital storefronts and place orders through one platform. Vendors can showcase their products, manage listings and receive orders without relying exclusively on physical walk-in traffic or fragmented channels such as WhatsApp and social media.</p>
          <p>Our approach addresses both sides of the local commerce problem simultaneously. Rather than building another general e-commerce platform that primarily connects buyers with distant sellers, LocoVend focuses on proximity, helping customers find products that may already be available within their communities while giving local businesses greater digital visibility. This is particularly relevant in markets where independent retailers serve everyday consumer needs but often lack accessible digital infrastructure.</p>
          <p>We believe a geographically focused marketplace is the right approach because local supply and demand must be established together. Starting in Katsina, Nigeria, allows us to concentrate vendor onboarding and customer acquisition within a defined market, build sufficient product availability, validate real purchasing behaviour and improve the platform before expanding. This creates a practical path towards a scalable marketplace while addressing an existing gap in local commerce.</p>
        </div>

        <div class="loco-section-block">
          <p class="overline">01 — The Problem We Are Solving</p>
          <h3>Bringing local vendors online without the prohibitive cost.</h3>
          <p>LocoVend is being developed to address the lack of online presence and dependency on large social media platforms for local vendors. Many vendors want a webstore that would benefit their business, yet feel they don't need one because it costs too much, they don't sell enough products, or their offerings—such as Zobo and other local delicacies—don't fit traditional webstores.</p>
          <div class="loco-highlights">
            <div class="loco-stat"><strong>₦2,000</strong><span>Full vendor store across Web, iOS &amp; Android (₦1,000 for 1st month launch promo — 50% off)</span></div>
            <div class="loco-stat"><strong>25% Off</strong><span>Exclusive in-app discount on all products for customers</span></div>
            <div class="loco-stat"><strong>Free Delivery</strong><span>On every customer purchase above ₦5,000, all in one search-and-buy app</span></div>
          </div>
          <p>Many small businesses and independent vendors struggle to reach customers beyond their physical locations, while consumers often find it difficult to discover nearby vendors, identify locally available products, and arrange convenient deliveries when relying on large social media apps that show results from all around the world. This creates missed sales opportunities for vendors and unnecessary inconvenience for customers.</p>
        </div>

        <div class="loco-section-block">
          <p class="overline">02 — Target Market &amp; Geography</p>
          <h3>Starting in Katsina. Scaling to 5 states by end of 2027.</h3>
          <p>Our initial target market is Nigeria, with a longer-term ambition to expand across other African nations and globally.</p>
          <p>We intend to launch first in <strong>Katsina</strong>, given its rich variety of local products and the operational advantage of managing deliveries where Astrinique primarily operates. Within the first few months after launch and before the end of 2027, LocoVend will expand to 4 additional Nigerian states (5 states in total):</p>
          <ol>
            <li>Abuja</li>
            <li>Lagos</li>
            <li>Kaduna</li>
            <li>Kano</li>
          </ol>
        </div>

        <div class="loco-section-block">
          <p class="overline">03 — Business Model &amp; Revenue Generation</p>
          <h3>Sustainable marketplace economics.</h3>
          <p>LocoVend is designed around a marketplace business model with four core revenue streams (currently being refined and validated):</p>
          <ul>
            <li>Commissions on successfully completed transactions.</li>
            <li>Vendor store payments.</li>
            <li>Promotional and visibility opportunities for verified participating vendors.</li>
            <li>Ad revenue.</li>
          </ul>
        </div>

        <div class="loco-section-block">
          <p class="overline">04 — Funding Requirements &amp; Intended Use</p>
          <h3>Seeking US$5,000 in lean, focused early-stage support.</h3>
          <p>Astrinique is seeking <strong>US$5,000</strong> in early-stage financial support to accelerate LocoVend's development, validation, and preparation for launch. Proposed allocation:</p>
          <ul>
            <li>Development and technical implementation — <strong>$100</strong></li>
            <li>Google Play Console account for publishing on Android — <strong>$25</strong></li>
            <li>Apple Developer Account for publishing on iOS — <strong>$99/year</strong></li>
            <li>Sponsoring deliveries — <strong>$200–$500/month</strong></li>
            <li>25% vendor cut on products for platform — <strong>$2,000–$3,000/year</strong></li>
          </ul>
          <p>Our objective is to move LocoVend to a functional, market-ready product, establish an initial vendor network, and validate its commercial potential. We deliberately keep this request lean—prioritizing only what is essential to get LocoVend live and generating revenue, rather than inflating the ask to $10,000 for hardware upgrades when our current hardware can deliver the core product.</p>
        </div>
      </div>
    </section>

    <section class="section request-section" id="invest">
      <div class="container request-layout">
        <form id="request-form" class="request-form">
          <div class="form-intro">
            <span>LocoVend — Investor &amp; Partner Enquiry</span>
            <p>Messages are delivered directly to hello@astrinique.com.ng.</p>
          </div>
          <input type="hidden" name="project" value="LocoVend Investment / Partnership">
          <div class="form-grid">
            <label class="field"><span>Your Name *</span><input class="input" name="name" required autocomplete="name" placeholder="Full name"></label>
            <label class="field"><span>Email Address *</span><input class="input" name="email" type="email" required autocomplete="email" placeholder="you@example.com"></label>
            <label class="field"><span>Phone / Organization (optional)</span><input class="input" name="phone" placeholder="+234 or Firm name"></label>
            <label class="field"><span>Interest / Allocation</span><select class="input" name="budget"><option value="">Choose one</option><option>Full $5,000 Seed Support</option><option>Partial Contribution ($500 – $2,500)</option><option>Strategic Partnership</option><option>Advisory / Other</option></select></label>
            <label class="field field-wide"><span>Your Message *</span><textarea class="input" name="description" required rows="5" placeholder="Tell us about your interest in backing or partnering with LocoVend..."></textarea></label>
            <label class="form-trap" aria-hidden="true">Leave this blank<input name="website" tabindex="-1" autocomplete="off"></label>
          </div>
          <div class="form-submit">
            <button class="btn btn-primary" type="submit">Send Investment Message</button>
            <p id="form-message" aria-live="polite">Your message will be emailed to hello@astrinique.com.ng.</p>
          </div>
        </form>
        <aside class="request-aside">
          <p class="overline">Direct Desk</p>
          <h3>Back LocoVend early.</h3>
          <p>Interested in supporting Nigeria's next hyperlocal commerce infrastructure? Reach out directly and we'll respond with our deck and launch roadmap.</p>
          <div class="aside-contact"><span>Email</span><a href="mailto:hello@astrinique.com.ng?subject=LocoVend%20Investment">hello@astrinique.com.ng ↗</a></div>
          <div class="aside-contact"><span>Target Raise</span><b>US$5,000</b></div>
        </aside>
      </div>
    </section>
  </main>`;
}

function about() {
  return `<main>
    <section class="subhero">
      <div class="container">
        <p class="overline">The People Behind the Work</p>
        <h1>Built from<br><em>curiosity.</em></h1>
        <p class="lead hero-intro">Astrinique is an independent technology company building products with clarity, care, and uncompromising ambition.</p>
      </div>
    </section>

    <section class="section about-founder">
      <div class="container founder-layout">
        <div class="founder-photo-wrap">
          <img src="assets/khaleel-abdallah.jpeg" alt="Khaleel Abdallah, founder of Astrinique" class="founder-photo">
          <div class="photo-caption">
            <span>Khaleel Abdallah</span>
            <span>Founder · Astrinique</span>
          </div>
        </div>
        <div class="founder-copy">
          <p class="overline">Founder's Note</p>
          <h2>Curious by nature.<br><em>Builder by choice.</em></h2>
          <p>Khaleel Abdallah founded Astrinique to transform curiosity about technology into products of enduring value. What began as X-Tech has evolved into a company exploring AI, software, and tools that empower people to bring their ideas to life.</p>
          <p>Today, Khaleel leads the company's product direction and engineering, learning by building and guiding each idea from its first sketch toward a refined experience.</p>
          <div class="founder-signature">Khaleel <span>✳</span></div>
        </div>
      </div>
    </section>

    <section class="section section-values">
      <div class="container">
        <div class="section-heading">
          <p class="overline">What Guides Us</p>
          <h2>Our work has a<br><em>point of view.</em></h2>
        </div>
        <div class="values-grid">
          ${[
            ['Purpose', 'Create something that matters.'],
            ['Agency', 'Empower people to choose their own path.'],
            ['Responsibility', 'Be transparent and careful with data.'],
            ['Familiarity', 'Use clear, consistent patterns.'],
            ['Flexibility', 'Design for every person and device.'],
            ['Simplicity', 'Make the next step effortless to find.'],
            ['Craft', 'Take care with every last detail.'],
            ['Delight', 'Make it human, without getting in the way.']
          ].map(([h, p], i) => `
            <article class="value-card">
              <span>0${i + 1}</span>
              <h3>${h}</h3>
              <p>${p}</p>
            </article>
          `).join('')}
        </div>
      </div>
    </section>
    ${cta("Let's build something exceptional.", "Have a project, a question, or a shared ambition? We'd be honoured to hear from you.", 'Begin a Conversation', 'request.html')}
  </main>`;
}

function services() {
  const items = [
    ['01', 'Digital Experiences', 'Brand, portfolio, company, and campaign websites built around your audience and objectives.'],
    ['02', 'E-Commerce', 'Online stores with thoughtful shopping flows and practical business tools.'],
    ['03', 'Mobile Applications', 'Exceptional iOS and Android product experiences, from first prototype to launch.'],
    ['04', 'AI Products', 'Assistants, workflows, and intelligent features shaped for a clear use case.'],
    ['05', 'Product Design', 'Research, UX, visual systems, and prototypes that make complex ideas elegant.'],
    ['06', 'Custom Software', 'Purpose-built tools and dashboards for teams with exacting needs.']
  ];

  return `<main>
    <section class="subhero">
      <div class="container">
        <p class="overline">What We Do</p>
        <h1>From first thought<br>to <em>finished product.</em></h1>
        <p class="lead hero-intro">A focused team for product thinking, meticulous design, and dependable engineering.</p>
        <div class="btn-row">
          <a class="btn btn-primary" href="request.html">Discuss Your Project</a>
          <a class="btn btn-ghost" href="pricing.html">View Starting Prices <span class="arrow">→</span></a>
        </div>
      </div>
    </section>

    <section class="section section-dark">
      <div class="container">
        <div class="section-heading">
          <p class="overline">01 — Capabilities</p>
          <h2>One partner, from<br><em>idea to launch.</em></h2>
        </div>
        <div class="services-grid">
          ${items.map(([n, h, p]) => `
            <article class="service-card">
              <span>${n}</span>
              <div><h3>${h}</h3><p>${p}</p></div>
              <b>↗</b>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="section process-section">
      <div class="container">
        <div class="section-heading">
          <p class="overline">02 — Our Process</p>
          <h2>Clear steps.<br><em>Refined momentum.</em></h2>
        </div>
        <div class="process-grid">
          ${[
            ['Listen', 'Learn about the goal, the people, and what success looks like.'],
            ['Shape', 'Turn the brief into a clear direction, scope, and plan.'],
            ['Build', 'Design and engineer in focused, reviewable steps.'],
            ['Refine', 'Polish every detail and prepare for launch.']
          ].map(([h, p], i) => `
            <div><span>0${i + 1}</span><h3>${h}</h3><p>${p}</p></div>
          `).join('')}
        </div>
      </div>
    </section>
    ${cta('A worthy project begins with a conversation.', "Share the idea you have in mind. We'll return with considered next steps.", 'Tell Us About It', 'request.html')}
  </main>`;
}

function pricing() {
  const web = [
    ['Simple & Stylish', '3–4 pages', '₦45k – ₦70k', 'Portfolios, blogs, recipe books'],
    ['Beautiful & Functional', '5–8 pages', '₦75k – ₦100k+', 'Small business and service sites'],
    ['Stunning Mid-Range', '8–14 pages', '₦160k – ₦300k', 'E-commerce, dashboards, AI sites'],
    ['High-End Premium', '15–25 pages', '₦400k – ₦950k', 'Company and large-scale sites'],
    ['Ultimate Flagship', '30+ pages', '₦1m – ₦1.8m+', 'Large organisations and platforms']
  ];
  const apps = [
    ['Clean & Simple', 'Core app experience', '₦2m – ₦3.5m', 'Utility, booking, e-commerce'],
    ['Beautiful & Smooth', 'Polished product', '₦3.5m – ₦6m+', 'Business and learning apps'],
    ['Stunning Mid-Range', 'Rich functionality', '₦6.5m – ₦12m', 'AI, commerce, on-demand'],
    ['High-End Premium', 'Advanced product', '₦12m – ₦25m+', 'Marketplaces and enterprise'],
    ['Ultimate Flagship', 'Large-scale platform', '₦30m – ₦60m+', 'AI, social, major platforms']
  ];

  return `<main>
    <section class="subhero">
      <div class="container">
        <p class="overline">A Clear Place to Begin</p>
        <h1>Exceptional work.<br><em>Transparent pricing.</em></h1>
        <p class="lead hero-intro">These ranges help you plan. Final pricing reflects features, content, and bespoke work.</p>
      </div>
    </section>
    <section class="section pricing-section">
      <div class="container">
        ${priceGroup('Websites', web)}
        ${priceGroup('Mobile Applications', apps)}
        <p class="pricing-note">Starting estimates in Nigerian Naira. We confirm scope and provide a tailored quote before work begins.</p>
      </div>
    </section>
    ${cta('Need a more precise estimate?', "Let's discuss your requirements and define the right scope.", 'Request a Tailored Quote', 'request.html')}
  </main>`;
}

function priceGroup(title, items) {
  return `
    <section class="price-group">
      <div class="price-heading">
        <div>
          <p class="overline">Starting Estimates</p>
          <h2>${title}</h2>
        </div>
        <span>${items.length} tiers</span>
      </div>
      <div class="price-list">
        ${items.map(([name, scope, price, examples], i) => `
          <article class="price-row">
            <span class="price-index">0${i + 1}</span>
            <div class="price-name">
              <h3>${name}</h3>
              <p>${scope} · ${examples}</p>
            </div>
            <strong>${price}</strong>
            <a href="request.html" aria-label="Request ${name}">↗</a>
          </article>
        `).join('')}
      </div>
    </section>
  `;
}

function request() {
  return `<main>
    <section class="subhero">
      <div class="container">
        <p class="overline">Project Enquiry</p>
        <h1>Tell us what<br>you're <em>imagining.</em></h1>
        <p class="lead hero-intro">A few details will help us understand the idea and recommend a considered next step.</p>
      </div>
    </section>
    <section class="section request-section">
      <div class="container request-layout">
        <form id="request-form" class="request-form">
          <div class="form-intro">
            <span>01 — Your Project</span>
            <p>Fields marked * are required.</p>
          </div>
          <div class="form-grid">
            <label class="field"><span>Your name *</span><input class="input" name="name" required autocomplete="name" placeholder="Name"></label>
            <label class="field"><span>Email address *</span><input class="input" name="email" type="email" required autocomplete="email" placeholder="you@example.com"></label>
            <label class="field"><span>Phone (optional)</span><input class="input" name="phone" type="tel" autocomplete="tel" placeholder="+234"></label>
            <label class="field"><span>Project type *</span><select class="input" name="project" required><option value="">Choose one</option><option>Website</option><option>Mobile app</option><option>AI product</option><option>E-commerce</option><option>Dashboard</option><option>Other</option></select></label>
            <label class="field"><span>Budget range</span><select class="input" name="budget"><option value="">Choose one</option><option>Under ₦100k</option><option>₦100k – ₦500k</option><option>₦500k – ₦2m</option><option>₦2m – ₦10m</option><option>₦10m+</option><option>Still working it out</option></select></label>
            <label class="field"><span>Ideal timeline</span><select class="input" name="timeline"><option value="">Choose one</option><option>As soon as possible</option><option>Within one month</option><option>1–3 months</option><option>3+ months</option><option>Flexible</option></select></label>
            <label class="field field-wide"><span>Tell us about the idea *</span><textarea class="input" name="description" required rows="6" placeholder="What are you hoping to create? Who is it for?"></textarea></label>
            <label class="form-trap" aria-hidden="true">Leave this blank<input name="website" tabindex="-1" autocomplete="off"></label>
          </div>
          <div class="form-submit">
            <button class="btn btn-primary" type="submit">Send Enquiry</button>
            <p id="form-message" aria-live="polite">Your enquiry will be sent to hello@astrinique.com.ng.</p>
          </div>
        </form>
        <aside class="request-aside">
          <p class="overline">A Note on Your Information</p>
          <h3>Your brief stays yours.</h3>
          <p>Your details are used to respond to this enquiry and are never displayed publicly.</p>
          <div class="aside-contact"><span>Prefer email?</span><a href="mailto:hello@astrinique.com.ng">hello@astrinique.com.ng ↗</a></div>
          <div class="aside-contact"><span>Typical reply</span><b>Within 48 hours</b></div>
        </aside>
      </div>
    </section>
  </main>`;
}

function product(name, tagline, logo, features, href, action) {
  return `<main>
    <section class="subhero product-subhero">
      <div class="container product-hero-layout">
        <div>
          <p class="overline">A Product by Astrinique</p>
          <h1>${name}<br><em>for your ideas.</em></h1>
          <p class="lead hero-intro">${tagline}</p>
          <p class="lead">Astrinique is shaping products that make powerful technology feel clear, capable, and instinctive to use.</p>
          <div class="btn-row">
            <a class="btn btn-primary" href="${href}" target="_blank" rel="noopener">${action}</a>
            <a class="btn btn-ghost" href="index.html#products">All Products <span class="arrow">→</span></a>
          </div>
        </div>
        <div class="product-hero-art">
          <div class="product-art-halo"></div>
          <img src="${logo}" alt="${name} mark">
          <span>${name.toUpperCase()} / ASTRINIQUE</span>
        </div>
      </div>
    </section>
    <section class="section feature-section">
      <div class="container">
        <div class="section-heading">
          <p class="overline">Made to Be Useful</p>
          <h2>More room for<br><em>what matters.</em></h2>
        </div>
        <div class="feature-grid">
          ${features.map((x, i) => `
            <article class="feature-item">
              <span>0${i + 1}</span>
              <h3>${x}</h3>
              <p>Part of a considered experience that helps you move from thought to action.</p>
            </article>
          `).join('')}
        </div>
      </div>
    </section>
    ${cta('Part of a bigger idea.', 'Explore the products and services growing within Astrinique.', 'Explore Astrinique', 'index.html#products')}
  </main>`;
}

function auth(title, pageType) {
  const isLogin = pageType === 'login';
  const isSignup = pageType === 'signup';
  const isForgot = pageType === 'forgot-password';
  const isReset = pageType === 'reset-password';

  let formFields = '';
  let submitLabel = title;
  let extraLinks = '';

  if (isLogin) {
    formFields = `
      <label class="field"><span>Email Address</span><input class="input" type="email" name="email" autocomplete="email" required placeholder="you@example.com"></label>
      <label class="field"><span>Password</span><input class="input" type="password" name="password" autocomplete="current-password" required placeholder="Password"></label>
    `;
    extraLinks = `<div class="auth-links"><a href="forgot-password.html">Forgot password?</a><a href="signup.html">Create account</a></div>`;
  } else if (isSignup) {
    formFields = `
      <label class="field"><span>Full Name</span><input class="input" type="text" name="name" autocomplete="name" required placeholder="Your name"></label>
      <label class="field"><span>Email Address</span><input class="input" type="email" name="email" autocomplete="email" required placeholder="you@example.com"></label>
      <label class="field"><span>Password</span><input class="input" type="password" name="password" autocomplete="new-password" required placeholder="Create a password (min 8 chars)" minlength="8"></label>
      <label class="field"><span>Confirm Password</span><input class="input" type="password" name="confirmPassword" autocomplete="new-password" required placeholder="Confirm password"></label>
    `;
    submitLabel = 'Create Account';
    extraLinks = `<div class="auth-links"><span></span><a href="login.html">Already have an account?</a></div>`;
  } else if (isForgot) {
    formFields = `<label class="field"><span>Email Address</span><input class="input" type="email" name="email" autocomplete="email" required placeholder="you@example.com"></label>`;
    submitLabel = 'Send Reset Link';
    extraLinks = `<div class="auth-links"><a href="login.html">Back to sign in</a><a href="signup.html">Create account</a></div>`;
  } else if (isReset) {
    formFields = `
      <label class="field"><span>New Password</span><input class="input" type="password" name="password" autocomplete="new-password" required placeholder="New password" minlength="8"></label>
      <label class="field"><span>Confirm New Password</span><input class="input" type="password" name="confirmPassword" autocomplete="new-password" required placeholder="Confirm new password"></label>
    `;
    submitLabel = 'Set New Password';
    extraLinks = '';
  }

  const showGoogle = isLogin || isSignup;

  return `<main>
    <section class="auth-section">
      <div class="auth-card">
        ${isReset
          ? `<div class="auth-brand"><img src="assets/astrinique-logo.png" alt="Astrinique"></div>`
          : `<a class="auth-brand" href="index.html"><img src="assets/astrinique-logo.png" alt="Astrinique"></a>`
        }
        <p class="overline" style="justify-content:center">Your Astrinique Account</p>
        <h1 id="auth-heading">${title}</h1>
        <p class="auth-intro" id="auth-sub">${isForgot ? "Enter your email and we'll send you a password reset link." : isReset ? 'Choose a new password for your account.' : 'Access your Astrinique account to manage projects and services.'}</p>
        ${showGoogle ? `
          <div id="google-wrap">
            <button class="btn-google" type="button" id="google-auth-btn">${GOOGLE_SVG}<span>Continue with Google</span></button>
            <div class="auth-divider"><span>or use email</span></div>
          </div>
        ` : ''}
        <form id="auth-form" data-auth-type="${pageType}">
          ${formFields}
          <button class="btn btn-primary auth-submit" type="submit">${submitLabel}</button>
        </form>
        <form id="otp-form" hidden>
          <div class="otp-wrap">
            <p class="field"><span>Enter 6-Digit Verification Code</span></p>
            <div class="otp-grid" id="auth-otp-grid">
              ${[0,1,2,3,4,5].map(i => `<input class="otp-digit" type="text" inputmode="numeric" maxlength="1" pattern="[0-9]" data-otp-idx="${i}" aria-label="Digit ${i+1}">`).join('')}
            </div>
            <div class="otp-meta">
              <span id="otp-email-label"></span>
              <button type="button" class="link-btn" id="resend-otp-btn">Resend code</button>
            </div>
          </div>
          <button class="btn btn-primary auth-submit" type="submit">Verify &amp; Continue</button>
        </form>
        <p id="auth-message" class="auth-feedback" aria-live="polite" style="margin-top:14px;"></p>
        ${extraLinks}
        <p class="auth-footnote">By continuing, you agree to Astrinique's terms of service and privacy policy.</p>
      </div>
    </section>
  </main>`;
}

function dashboardView() {
  return `<main>
    <section class="subhero" style="padding-bottom:50px;">
      <div class="container">
        <p class="overline">Client Workspace</p>
        <h1>Your Account,<br><em id="dash-hero-name">Member.</em></h1>
        <p class="lead hero-intro">Manage your profile, security credentials, and account preferences.</p>
      </div>
    </section>

    <section class="workspace-section">
      <div class="container">
        <div class="workspace-header-card">
          <div class="workspace-avatar" id="dash-avatar">A</div>
          <div style="flex:1;min-width:220px;">
            <h2 id="dash-name" style="font-size:2rem;margin-bottom:4px;">Loading…</h2>
            <p id="dash-email" style="color:var(--silver);margin:0;font-size:0.9rem;"></p>
          </div>
          <div class="btn-row" style="margin-top:0;">
            <a class="btn btn-outline" href="request.html">New Project Brief</a>
            <button class="btn btn-primary" type="button" id="logout-btn">Logout</button>
          </div>
        </div>

        <div class="workspace-grid">
          <div>
            <div class="workspace-card">
              <p class="overline">01 — Account Information</p>
              <h3>Personal &amp; Business Details</h3>
              <p class="card-sub">Edit your non-confidential account information below. Email address cannot be changed.</p>
              <form id="profile-form" class="form-grid" style="grid-template-columns:1fr 1fr;">
                <label class="field"><span>Full Name *</span><input class="input" name="name" id="prof-name" required></label>
                <label class="field"><span>Email Address (Locked)</span><input class="input" id="prof-email" readonly disabled></label>
                <label class="field"><span>Phone Number</span><input class="input" name="phone" id="prof-phone" placeholder="+234 ..."></label>
                <label class="field"><span>Company / Organization</span><input class="input" name="company" id="prof-company" placeholder="Company name"></label>
                <label class="field field-wide"><span>Location</span><input class="input" name="location" id="prof-location" placeholder="City, Country"></label>
                <label class="field field-wide"><span>Bio / Notes</span><textarea class="input" name="bio" id="prof-bio" rows="3" style="min-height:95px;" placeholder="Tell us a bit about yourself or your team..."></textarea></label>
                <div class="field-wide" style="display:flex;align-items:center;gap:16px;margin-top:6px;">
                  <button class="btn btn-primary" type="submit">Save Changes</button>
                  <p id="profile-msg" class="auth-feedback" style="text-align:left;"></p>
                </div>
              </form>
            </div>
          </div>

          <div>
            <div class="workspace-card" id="password-card">
              <p class="overline">02 — Security</p>
              <h3>Change Password</h3>
              <p class="card-sub">Verify your current password and confirm via a 6-digit email code.</p>

              <form id="pw-step1">
                <label class="field"><span>Previous Password *</span><input class="input" type="password" id="pw-current" required placeholder="Enter current password"></label>
                <button class="btn btn-outline" type="submit" style="width:100%;margin-top:14px;">Verify &amp; Send 6-Digit Code</button>
              </form>

              <form id="pw-step2" hidden>
                <p class="field" style="margin-bottom:8px;"><span>Enter 6-Digit Code Sent to Email</span></p>
                <div class="otp-grid" id="pw-otp-grid">
                  ${[0,1,2,3,4,5].map(i => `<input class="otp-digit" type="text" inputmode="numeric" maxlength="1" data-otp-idx="${i}">`).join('')}
                </div>
                <button class="btn btn-primary" type="submit" style="width:100%;margin-top:14px;">Verify Code</button>
              </form>

              <form id="pw-step3" hidden>
                <label class="field"><span>New Password *</span><input class="input" type="password" id="pw-new" minlength="8" required placeholder="Minimum 8 characters"></label>
                <label class="field" style="margin-top:12px;"><span>Confirm New Password *</span><input class="input" type="password" id="pw-confirm" minlength="8" required placeholder="Confirm new password"></label>
                <button class="btn btn-primary" type="submit" style="width:100%;margin-top:16px;">Save New Password</button>
              </form>

              <p id="pw-msg" class="auth-feedback" style="margin-top:14px;text-align:left;"></p>
            </div>

            <div class="workspace-card danger-card">
              <p class="overline" style="color:#f87171;">03 — Danger Zone</p>
              <h3>Delete Account</h3>
              <p class="card-sub">Permanently delete your Astrinique account and erase all personal data from our database.</p>
              <button class="btn btn-danger" type="button" id="open-delete-modal">Delete Account</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Delete Account Modal -->
    <div class="modal-backdrop" id="delete-modal" hidden>
      <div class="modal-card">
        <div id="del-step1">
          <p class="overline" style="color:#f87171;">Confirm Action</p>
          <h3>Delete your account?</h3>
          <p>Are you sure you want to delete your Astrinique account? To proceed, we will send a 6-digit verification code to your email address.</p>
          <div class="btn-row" style="margin-top:24px;">
            <button class="btn btn-danger" type="button" id="del-send-code">Proceed &amp; Send Code</button>
            <button class="btn btn-outline" type="button" data-close-del>Cancel</button>
          </div>
        </div>

        <form id="del-step2" hidden>
          <p class="overline" style="color:#f87171;">Email Verification</p>
          <h3>Enter 6-digit code</h3>
          <p>Enter the verification code sent to your email address.</p>
          <div class="otp-grid" id="del-otp-grid" style="margin:18px 0;">
            ${[0,1,2,3,4,5].map(i => `<input class="otp-digit" type="text" inputmode="numeric" maxlength="1" data-otp-idx="${i}">`).join('')}
          </div>
          <div class="btn-row" style="margin-top:18px;">
            <button class="btn btn-primary" type="submit">Verify Code</button>
            <button class="btn btn-outline" type="button" data-close-del>Cancel</button>
          </div>
        </form>

        <div id="del-step3" hidden>
          <p class="overline" style="color:#f87171;">Final Warning</p>
          <h3>This cannot be undone.</h3>
          <p>Your profile, sessions, and account records will be permanently removed from our database immediately. Confirm permanent deletion?</p>
          <div class="btn-row" style="margin-top:24px;">
            <button class="btn btn-danger" type="button" id="del-confirm-final">Permanently Delete</button>
            <button class="btn btn-outline" type="button" data-close-del>Keep Account</button>
          </div>
        </div>

        <p id="del-msg" class="auth-feedback" style="margin-top:14px;text-align:left;"></p>
      </div>
    </div>
  </main>`;
}

function cta(title, copy, button, href) {
  return `
    <section class="section section-cta">
      <div class="container cta-card">
        <div><p class="overline">Next Step</p><h2>${title}</h2></div>
        <div><p>${copy}</p><a class="btn btn-primary" href="${href}">${button}</a></div>
        <span class="cta-spark">✳</span>
      </div>
    </section>
  `;
}

/* ══════════════════════════════════════════════════
   HEADER & FOOTER
   ══════════════════════════════════════════════════ */

function header(active) {
  const links = [
    ['about', 'About', 'about.html'],
    ['services', 'Services', 'services.html'],
    ['products', 'Products', 'index.html#products'],
    ['locovend', 'LocoVend', 'locovend.html'],
    ['pricing', 'Pricing', 'pricing.html']
  ];

  const isResetPage = active === 'reset-password';
  if (isResetPage) {
    return `
      <header class="site-header">
        <div class="container nav-row" style="justify-content:center;">
          <div class="brand" aria-label="Astrinique">
            <img src="assets/astrinique-logo.png" alt="Astrinique">
          </div>
        </div>
      </header>
    `;
  }

  return `
    <header class="site-header">
      <div class="container nav-row">
        <a class="brand" href="index.html" aria-label="Astrinique home">
          <img src="assets/astrinique-logo.png" alt="Astrinique">
        </a>
        <nav class="desktop-nav" aria-label="Main navigation">
          ${links.map(([id, label, url]) =>
            `<a href="${url}" ${active === id ? 'aria-current="page"' : ''}>${label}</a>`
          ).join('')}
        </nav>
        <div class="nav-actions" id="nav-actions">
          <a class="login-link" href="login.html" id="nav-signin-link">Sign In</a>
          <div class="profile-menu" id="nav-profile-menu" hidden>
            <button class="profile-trigger" type="button" id="profile-trigger" aria-expanded="false" aria-label="Account menu"></button>
            <div class="profile-dropdown" id="profile-dropdown" hidden>
              <div class="profile-dropdown-head">
                <div class="profile-dropdown-name" id="dropdown-name"></div>
                <div class="profile-dropdown-email" id="dropdown-email"></div>
              </div>
              <div class="profile-dropdown-actions">
                <a class="btn btn-primary" href="dashboard.html">View Account</a>
                <button class="btn btn-outline" type="button" id="dropdown-logout">Logout</button>
              </div>
            </div>
          </div>
          <a class="btn btn-nav" href="request.html">Let's Talk</a>
          <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false">
            <i></i><i></i>
          </button>
        </div>
      </div>
      <nav class="mobile-nav" hidden aria-label="Mobile navigation">
        ${links.map(([id, label, url]) =>
          `<a href="${url}">${label}<span class="arrow">→</span></a>`
        ).join('')}
        <a href="login.html" id="mobile-auth-link">Sign In<span class="arrow">→</span></a>
        <a href="request.html">Start a Project<span class="arrow">→</span></a>
      </nav>
    </header>
  `;
}

function footer() {
  return `
    <footer class="site-footer">
      <div class="container footer-main">
        <div class="footer-intro">
          <a href="index.html"><img src="assets/astrinique-logo.png" alt="Astrinique"></a>
          <p>Technology with direction.<br>Crafted with care in Nigeria.</p>
          <a class="footer-email" href="mailto:hello@astrinique.com.ng">hello@astrinique.com.ng ↗</a>
        </div>
        <div class="footer-column">
          <span>Explore</span>
          <a href="about.html">About</a>
          <a href="services.html">Services</a>
          <a href="pricing.html">Pricing</a>
          <a href="request.html">Start a project</a>
        </div>
        <div class="footer-column">
          <span>Products</span>
          <a href="astraz.html">Astraz</a>
          <a href="locovend.html">LocoVend</a>
        </div>
        <div class="footer-column">
          <span>Account</span>
          <a href="login.html">Sign in</a>
          <a href="signup.html">Create account</a>
          <a href="dashboard.html">Client workspace</a>
        </div>
      </div>
      <div class="container footer-bottom">
        <span>© ${new Date().getFullYear()} Astrinique · Formerly X-Tech</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  `;
}

/* ══════════════════════════════════════════════════
   HELPERS: INITIALS, OTP INPUTS, LOGOUT
   ══════════════════════════════════════════════════ */

function getInitials(name) {
  const parts = String(name || 'A').trim().split(/\s+/);
  return parts.length >= 2
    ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    : parts[0].slice(0, 2).toUpperCase();
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
}

function setupOtpGrid(gridSelector) {
  const inputs = [...document.querySelectorAll(`${gridSelector} .otp-digit`)];
  inputs.forEach((inp, idx) => {
    inp.addEventListener('input', e => {
      const val = e.target.value.replace(/\D/g, '');
      e.target.value = val.slice(-1);
      if (val && idx < inputs.length - 1) inputs[idx + 1].focus();
    });
    inp.addEventListener('keydown', e => {
      if (e.key === 'Backspace' && !inp.value && idx > 0) inputs[idx - 1].focus();
    });
    inp.addEventListener('paste', e => {
      const pasted = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '').slice(0, 6);
      if (pasted.length) {
        e.preventDefault();
        pasted.split('').forEach((ch, i) => { if (inputs[i]) inputs[i].value = ch; });
        inputs[Math.min(pasted.length, inputs.length - 1)].focus();
      }
    });
  });
  return () => inputs.map(i => i.value).join('');
}

async function performLogout() {
  const token = localStorage.getItem('astrinique_token');
  try {
    await fetch(`${API_BASE}/api/auth/logout`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    });
  } catch {}
  localStorage.removeItem('astrinique_token');
  window.location.href = 'index.html';
}

/* ══════════════════════════════════════════════════
   NAVBAR PROFILE HYDRATION & DROPDOWN
   ══════════════════════════════════════════════════ */

async function hydrateSession() {
  if (page === 'reset-password') return;

  const params = new URLSearchParams(window.location.search);
  const urlToken = params.get('token');
  if (urlToken && page === 'dashboard') {
    localStorage.setItem('astrinique_token', urlToken);
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  const token = localStorage.getItem('astrinique_token');
  if (!token) {
    if (page === 'dashboard') window.location.href = 'login.html';
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Unauthorized');
    const { user } = await res.json();
    window.__astriniqueUser = user;

    // Update top-right PFP
    const signInLink = document.querySelector('#nav-signin-link');
    const profileMenu = document.querySelector('#nav-profile-menu');
    const trigger = document.querySelector('#profile-trigger');
    const mobileAuth = document.querySelector('#mobile-auth-link');

    if (signInLink) signInLink.hidden = true;
    if (profileMenu) profileMenu.hidden = false;
    if (trigger) {
      trigger.innerHTML = user.avatar_url
        ? `<img src="${escapeHtml(user.avatar_url)}" alt="${escapeHtml(user.name)}">`
        : escapeHtml(getInitials(user.name));
    }
    document.querySelector('#dropdown-name').textContent = user.name;
    document.querySelector('#dropdown-email').textContent = user.email;
    if (mobileAuth) {
      mobileAuth.href = 'dashboard.html';
      mobileAuth.innerHTML = `Account (${escapeHtml(user.name)})<span class="arrow">→</span>`;
    }

    if (page === 'dashboard') populateDashboard(user);
  } catch {
    localStorage.removeItem('astrinique_token');
    if (page === 'dashboard') window.location.href = 'login.html';
  }
}

document.querySelector('#profile-trigger')?.addEventListener('click', e => {
  e.stopPropagation();
  const dd = document.querySelector('#profile-dropdown');
  const open = dd.hidden;
  dd.hidden = !open;
  e.currentTarget.setAttribute('aria-expanded', String(open));
});

document.addEventListener('click', e => {
  const menu = document.querySelector('#nav-profile-menu');
  const dd = document.querySelector('#profile-dropdown');
  if (dd && !dd.hidden && menu && !menu.contains(e.target)) {
    dd.hidden = true;
    document.querySelector('#profile-trigger')?.setAttribute('aria-expanded', 'false');
  }
});

document.querySelector('#dropdown-logout')?.addEventListener('click', performLogout);

/* ══════════════════════════════════════════════════
   CLIENT WORKSPACE LOGIC
   ══════════════════════════════════════════════════ */

function populateDashboard(user) {
  document.querySelector('#dash-hero-name').textContent = `${user.name}.`;
  document.querySelector('#dash-name').textContent = user.name;
  document.querySelector('#dash-email').textContent = user.email;

  const avatarEl = document.querySelector('#dash-avatar');
  avatarEl.innerHTML = user.avatar_url
    ? `<img src="${escapeHtml(user.avatar_url)}" alt="${escapeHtml(user.name)}">`
    : escapeHtml(getInitials(user.name));

  document.querySelector('#prof-name').value = user.name || '';
  document.querySelector('#prof-email').value = user.email || '';
  document.querySelector('#prof-phone').value = user.phone || '';
  document.querySelector('#prof-company').value = user.company || '';
  document.querySelector('#prof-location').value = user.location || '';
  document.querySelector('#prof-bio').value = user.bio || '';

  if (!user.has_password) {
    document.querySelector('#password-card .card-sub').textContent =
      'You signed in with Google. Use "Forgot password" on the sign-in page if you ever wish to set a manual password.';
    document.querySelector('#pw-step1').hidden = true;
  }
}

document.querySelector('#logout-btn')?.addEventListener('click', performLogout);

document.querySelector('#profile-form')?.addEventListener('submit', async e => {
  e.preventDefault();
  const msg = document.querySelector('#profile-msg');
  const btn = e.currentTarget.querySelector('[type="submit"]');
  const data = Object.fromEntries(new FormData(e.currentTarget).entries());
  msg.textContent = 'Saving…';
  msg.classList.remove('error');
  btn.disabled = true;

  try {
    const res = await fetch(`${API_BASE}/api/auth/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('astrinique_token')}`
      },
      body: JSON.stringify(data)
    });
    const out = await res.json();
    if (!res.ok) throw new Error(out.error || 'Could not update profile.');
    msg.textContent = out.message;
    populateDashboard(out.user);
    document.querySelector('#dropdown-name').textContent = out.user.name;
  } catch (err) {
    msg.textContent = err.message;
    msg.classList.add('error');
  } finally {
    btn.disabled = false;
  }
});

// Change Password 3-step verified flow
if (page === 'dashboard') {
  const getPwOtp = setupOtpGrid('#pw-otp-grid');
  const getDelOtp = setupOtpGrid('#del-otp-grid');
  let changeToken = null;
  let deleteToken = null;

  const pwMsg = document.querySelector('#pw-msg');
  document.querySelector('#pw-step1')?.addEventListener('submit', async e => {
    e.preventDefault();
    pwMsg.textContent = 'Verifying password & sending 6-digit code…';
    pwMsg.classList.remove('error');
    try {
      const res = await fetch(`${API_BASE}/api/auth/change-password/request`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('astrinique_token')}`
        },
        body: JSON.stringify({ currentPassword: document.querySelector('#pw-current').value })
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error);
      pwMsg.textContent = out.message;
      document.querySelector('#pw-step1').hidden = true;
      document.querySelector('#pw-step2').hidden = false;
    } catch (err) {
      pwMsg.textContent = err.message;
      pwMsg.classList.add('error');
    }
  });

  document.querySelector('#pw-step2')?.addEventListener('submit', async e => {
    e.preventDefault();
    pwMsg.textContent = 'Checking code…';
    pwMsg.classList.remove('error');
    try {
      const res = await fetch(`${API_BASE}/api/auth/change-password/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('astrinique_token')}`
        },
        body: JSON.stringify({ code: getPwOtp() })
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error);
      changeToken = out.changeToken;
      pwMsg.textContent = out.message;
      document.querySelector('#pw-step2').hidden = true;
      document.querySelector('#pw-step3').hidden = false;
    } catch (err) {
      pwMsg.textContent = err.message;
      pwMsg.classList.add('error');
    }
  });

  document.querySelector('#pw-step3')?.addEventListener('submit', async e => {
    e.preventDefault();
    const newPassword = document.querySelector('#pw-new').value;
    const confirmPassword = document.querySelector('#pw-confirm').value;
    if (newPassword !== confirmPassword) {
      pwMsg.textContent = 'New passwords do not match.';
      pwMsg.classList.add('error');
      return;
    }
    pwMsg.textContent = 'Updating password…';
    pwMsg.classList.remove('error');
    try {
      const res = await fetch(`${API_BASE}/api/auth/change-password/confirm`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('astrinique_token')}`
        },
        body: JSON.stringify({ changeToken, newPassword })
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error);
      pwMsg.textContent = out.message;
      document.querySelector('#pw-step3').hidden = true;
      document.querySelector('#pw-step1').hidden = false;
      document.querySelector('#pw-step1').reset();
      document.querySelector('#pw-step3').reset();
    } catch (err) {
      pwMsg.textContent = err.message;
      pwMsg.classList.add('error');
    }
  });

  // Delete Account 3-step modal flow
  const modal = document.querySelector('#delete-modal');
  const delMsg = document.querySelector('#del-msg');
  document.querySelector('#open-delete-modal')?.addEventListener('click', () => {
    delMsg.textContent = '';
    document.querySelector('#del-step1').hidden = false;
    document.querySelector('#del-step2').hidden = true;
    document.querySelector('#del-step3').hidden = true;
    modal.hidden = false;
  });
  document.querySelectorAll('[data-close-del]').forEach(btn =>
    btn.addEventListener('click', () => { modal.hidden = true; })
  );

  document.querySelector('#del-send-code')?.addEventListener('click', async () => {
    delMsg.textContent = 'Sending 6-digit verification code…';
    delMsg.classList.remove('error');
    try {
      const res = await fetch(`${API_BASE}/api/auth/delete-account/request`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${localStorage.getItem('astrinique_token')}` }
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error);
      delMsg.textContent = out.message;
      document.querySelector('#del-step1').hidden = true;
      document.querySelector('#del-step2').hidden = false;
    } catch (err) {
      delMsg.textContent = err.message;
      delMsg.classList.add('error');
    }
  });

  document.querySelector('#del-step2')?.addEventListener('submit', async e => {
    e.preventDefault();
    delMsg.textContent = 'Verifying code…';
    delMsg.classList.remove('error');
    try {
      const res = await fetch(`${API_BASE}/api/auth/delete-account/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('astrinique_token')}`
        },
        body: JSON.stringify({ code: getDelOtp() })
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error);
      deleteToken = out.deleteToken;
      delMsg.textContent = '';
      document.querySelector('#del-step2').hidden = true;
      document.querySelector('#del-step3').hidden = false;
    } catch (err) {
      delMsg.textContent = err.message;
      delMsg.classList.add('error');
    }
  });

  document.querySelector('#del-confirm-final')?.addEventListener('click', async () => {
    delMsg.textContent = 'Permanently deleting account…';
    delMsg.classList.remove('error');
    try {
      const res = await fetch(`${API_BASE}/api/auth/delete-account`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('astrinique_token')}`
        },
        body: JSON.stringify({ deleteToken })
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error);
      localStorage.removeItem('astrinique_token');
      window.location.href = 'index.html';
    } catch (err) {
      delMsg.textContent = err.message;
      delMsg.classList.add('error');
    }
  });
}

/* ══════════════════════════════════════════════════
   AUTH FORMS (6-DIGIT EMAIL VERIFICATION + GOOGLE)
   ══════════════════════════════════════════════════ */

document.querySelector('#google-auth-btn')?.addEventListener('click', () => {
  window.location.href = `${API_BASE}/api/auth/google`;
});

if (['login', 'signup', 'forgot-password', 'reset-password'].includes(page)) {
  const authForm = document.querySelector('#auth-form');
  const otpForm = document.querySelector('#otp-form');
  const msgEl = document.querySelector('#auth-message');
  const getAuthOtp = setupOtpGrid('#auth-otp-grid');
  let pendingEmail = '';
  let pendingPurpose = '';

  const urlErr = new URLSearchParams(window.location.search).get('error');
  if (urlErr === 'auth_failed' && msgEl) {
    msgEl.textContent = 'Google sign-in could not be completed. Please try again.';
    msgEl.classList.add('error');
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  authForm?.addEventListener('submit', async e => {
    e.preventDefault();
    const authType = authForm.dataset.authType;
    const data = Object.fromEntries(new FormData(authForm).entries());
    const button = authForm.querySelector('[type="submit"]');

    msgEl.textContent = '';
    msgEl.classList.remove('error');
    button.disabled = true;

    try {
      let endpoint, body;
      if (authType === 'login') {
        endpoint = '/api/auth/login';
        body = { email: data.email, password: data.password };
      } else if (authType === 'signup') {
        if (data.password !== data.confirmPassword) throw new Error('Passwords do not match.');
        endpoint = '/api/auth/signup';
        body = { name: data.name, email: data.email, password: data.password };
      } else if (authType === 'forgot-password') {
        endpoint = '/api/auth/forgot-password';
        body = { email: data.email };
      } else if (authType === 'reset-password') {
        if (data.password !== data.confirmPassword) throw new Error('Passwords do not match.');
        const token = new URLSearchParams(window.location.search).get('token');
        if (!token) throw new Error('Invalid or expired reset link.');
        endpoint = '/api/auth/reset-password';
        body = { token, password: data.password };
      }

      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Something went wrong.');

      if (result.requiresVerification) {
        pendingEmail = result.email;
        pendingPurpose = result.purpose;
        authForm.hidden = true;
        const gWrap = document.querySelector('#google-wrap');
        if (gWrap) gWrap.hidden = true;
        otpForm.hidden = false;
        document.querySelector('#auth-heading').textContent = 'Check your email';
        document.querySelector('#auth-sub').textContent = `We sent a 6-digit verification code to ${pendingEmail}.`;
        document.querySelector('#otp-email-label').textContent = pendingEmail;
        msgEl.textContent = result.message;
        if (window.anime) {
          anime({ targets: '#auth-otp-grid .otp-digit', scale: [0.85, 1], opacity: [0, 1], delay: anime.stagger(55), duration: 450, easing: 'easeOutBack' });
        }
      } else if (authType === 'forgot-password') {
        msgEl.textContent = result.message;
      } else if (authType === 'reset-password') {
        msgEl.textContent = 'Password updated. Redirecting to sign in…';
        setTimeout(() => { window.location.href = 'login.html'; }, 1800);
      }
    } catch (error) {
      msgEl.textContent = error.message;
      msgEl.classList.add('error');
    } finally {
      button.disabled = false;
    }
  });

  otpForm?.addEventListener('submit', async e => {
    e.preventDefault();
    const code = getAuthOtp();
    if (code.length !== 6) {
      msgEl.textContent = 'Please enter the full 6-digit code.';
      msgEl.classList.add('error');
      return;
    }
    const btn = otpForm.querySelector('[type="submit"]');
    btn.disabled = true;
    msgEl.textContent = 'Verifying…';
    msgEl.classList.remove('error');

    try {
      const res = await fetch(`${API_BASE}/api/auth/verify-code`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: pendingEmail, code, purpose: pendingPurpose })
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || 'Verification failed.');
      if (out.token) localStorage.setItem('astrinique_token', out.token);
      msgEl.textContent = out.message;
      setTimeout(() => { window.location.href = 'dashboard.html'; }, 700);
    } catch (err) {
      msgEl.textContent = err.message;
      msgEl.classList.add('error');
    } finally {
      btn.disabled = false;
    }
  });

  document.querySelector('#resend-otp-btn')?.addEventListener('click', async () => {
    msgEl.textContent = 'Sending a new code…';
    msgEl.classList.remove('error');
    try {
      const res = await fetch(`${API_BASE}/api/auth/resend-code`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: pendingEmail, purpose: pendingPurpose })
      });
      const out = await res.json();
      msgEl.textContent = out.message || 'New code sent.';
    } catch {
      msgEl.textContent = 'Could not resend code.';
      msgEl.classList.add('error');
    }
  });
}

/* ══════════════════════════════════════════════════
   CONTACT & INVESTOR FORM SUBMISSION (Brevo)
   ══════════════════════════════════════════════════ */

document.querySelector('#request-form')?.addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.currentTarget;
  const f = new FormData(form);
  const message = document.querySelector('#form-message');
  const button = form.querySelector('[type="submit"]');
  if (f.get('website')) return;

  message.textContent = 'Sending your message…';
  button.disabled = true;

  try {
    const response = await fetch(`${API_BASE}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(f.entries()))
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Could not send your message.');
    message.textContent = "Thank you — your message has been sent to hello@astrinique.com.ng. We'll be in touch soon.";
    form.reset();
  } catch (error) {
    message.textContent = error.message === 'Failed to fetch'
      ? 'The email service is not running yet. Please try again shortly.'
      : error.message;
  } finally {
    button.disabled = false;
  }
});

/* ══════════════════════════════════════════════════
   MOBILE MENU & SCROLL PROGRESS
   ══════════════════════════════════════════════════ */

const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mobileNav.hidden = !open;
  document.body.classList.toggle('menu-open', open);
});
mobileNav?.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    mobileNav.hidden = true;
    menuButton?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  })
);

let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const progress = document.querySelector('.scroll-progress');
    if (progress) progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    document.querySelector('.site-header')?.classList.toggle('is-scrolled', scrollY > 20);
    ticking = false;
  });
}, { passive: true });

/* ══════════════════════════════════════════════════
   JAW-DROPPING LUXURY MOTION: CANVAS, CURSOR, GSAP & ANIME.JS
   ══════════════════════════════════════════════════ */

(function initLuxuryCanvas() {
  const canvas = document.getElementById('luxury-canvas');
  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let w = (canvas.width = innerWidth);
  let h = (canvas.height = innerHeight);
  const mouse = { x: w / 2, y: h / 2 };

  const stars = Array.from({ length: 65 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.4 + 0.4,
    vx: (Math.random() - 0.5) * 0.18,
    vy: (Math.random() - 0.5) * 0.18,
    gold: Math.random() > 0.65
  }));

  window.addEventListener('resize', () => {
    w = canvas.width = innerWidth;
    h = canvas.height = innerHeight;
  });
  window.addEventListener('pointermove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.x += s.vx;
      s.y += s.vy;
      if (s.x < 0 || s.x > w) s.vx *= -1;
      if (s.y < 0 || s.y > h) s.vy *= -1;

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.gold ? 'rgba(201, 168, 76, 0.55)' : 'rgba(220, 225, 240, 0.25)';
      ctx.fill();

      const dx = s.x - mouse.x;
      const dy = s.y - mouse.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 150) {
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(201, 168, 76, ${(1 - dist / 150) * 0.18})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

(function initCursorHalo() {
  const halo = document.querySelector('.cursor-halo');
  if (!halo || !matchMedia('(pointer: fine)').matches) return;
  window.addEventListener('pointermove', e => {
    halo.style.left = `${e.clientX}px`;
    halo.style.top = `${e.clientY}px`;
  }, { passive: true });

  document.querySelectorAll('a, button, .product-panel, .service-card').forEach(el => {
    el.addEventListener('pointerenter', () => halo.classList.add('is-hover'));
    el.addEventListener('pointerleave', () => halo.classList.remove('is-hover'));
  });
})();

function initAnimations() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // 3D Interactive Holographic Core & Bento Card Spotlight/Tilt
  const holoCore = document.querySelector('#holo-core');
  if (holoCore && matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', e => {
      const rx = ((e.clientY / innerHeight) - 0.5) * -18;
      const ry = ((e.clientX / innerWidth) - 0.5) * 18;
      holoCore.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    }, { passive: true });
  }

  document.querySelectorAll('.holo-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      if (matchMedia('(pointer: fine)').matches) {
        const rx = ((r.height / 2 - y) / r.height) * 8;
        const ry = ((x - r.width / 2) / r.width) * 8;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      }
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    // 1. Kinetic word-by-word hero reveal
    if (document.querySelector('.kinetic-title')) {
      gsap.from('.kinetic-title .word', {
        yPercent: 120, opacity: 0, duration: 1.0, stagger: 0.08, ease: 'power4.out'
      });
      gsap.from('.hero-status-pill, .hero-intro, .futuristic-hero .btn-row, .hero-glass-pill, .hero-scroll-cue', {
        y: 26, opacity: 0, duration: 0.9, stagger: 0.08, delay: 0.25, ease: 'power3.out'
      });
    } else if (document.querySelector('.subhero')) {
      gsap.from('.subhero .container > *', {
        y: 28, opacity: 0, duration: 0.85, stagger: 0.1, ease: 'power3.out'
      });
    }

    // 2. 3D Flip-in for Bento Creation Cards
    gsap.utils.toArray('.holo-card').forEach((card, i) => {
      gsap.from(card, {
        rotateX: 16, y: 50, opacity: 0, duration: 0.95, delay: i * 0.14, ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 86%', once: true }
      });
    });

    // 3. Staggered horizontal slide-in for Process Nodes
    if (document.querySelector('.process-future-grid')) {
      gsap.from('.process-node', {
        x: -36, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.process-future-grid', start: 'top 84%', once: true }
      });
    }

    // 4. Clip-path wipe reveal for LocoVend Spotlight
    if (document.querySelector('.locovend-card')) {
      gsap.from('.locovend-card', {
        clipPath: 'inset(0 100% 0 0)', opacity: 0, duration: 1.1, ease: 'expo.out',
        scrollTrigger: { trigger: '.locovend-card', start: 'top 85%', once: true }
      });
    }

    // 5. Remaining inner page cards
    gsap.utils.toArray(
      '.section-heading, .service-card, .value-card, .feature-item, ' +
      '.price-row, .founder-photo-wrap, .founder-copy, .cta-card, .loco-section-block, .workspace-card'
    ).forEach((el, i) => {
      gsap.from(el, {
        y: 34, opacity: 0, duration: 0.85, delay: (i % 3) * 0.06, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });
  }

  // Anime.js ambient floating chips & spark
  if (window.anime) {
    anime({
      targets: '.holo-chip.c1',
      translateY: [-8, 8],
      direction: 'alternate', loop: true, duration: 3200, easing: 'easeInOutSine'
    });
    anime({
      targets: '.holo-chip.c2',
      translateY: [8, -8],
      direction: 'alternate', loop: true, duration: 3800, easing: 'easeInOutSine'
    });
    anime({
      targets: '.holo-chip.c3',
      translateX: [-6, 6],
      direction: 'alternate', loop: true, duration: 4200, easing: 'easeInOutSine'
    });
    anime({
      targets: '.cta-spark',
      rotate: [0, 360],
      loop: true, duration: 14000, easing: 'linear'
    });
  }

  // Radial SVG Gauge + Counter Animation
  document.querySelectorAll('.gauge-card').forEach(card => {
    const el = card.querySelector('[data-count]');
    const ring = card.querySelector('.gauge-fg');
    const pct = Number(card.dataset.pct || 80);
    if (!el || !('IntersectionObserver' in window)) return;

    const obs = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || '';
      const obj = { val: 0 };
      if (window.anime) {
        anime({
          targets: obj, val: target, round: 1, duration: 1500, easing: 'easeOutExpo',
          update: () => { el.textContent = (target >= 1000 ? obj.val.toLocaleString('en-US') : obj.val) + suffix; }
        });
        if (ring) {
          const circumference = 340;
          anime({
            targets: ring,
            strokeDashoffset: [circumference, circumference * (1 - pct / 100)],
            duration: 1600, easing: 'easeOutQuart'
          });
        }
      }
      obs.disconnect();
    }), { threshold: 0.45 });
    obs.observe(card);
  });
}

// Kick off session hydration & animations
hydrateSession();
initAnimations();
