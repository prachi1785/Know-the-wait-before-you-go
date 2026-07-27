/* ==========================================================================
   District Queue - Premium Case Study Interactive Script
   Vanilla JS - High performance, elegant transitions, zero dependencies.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initScrollSpy();
  initHeroStoryboard();
  initCharts();
  initPersonas();
  initStakeholderMatrix();
  initProcessComparison();
  initFishbone();
  initSolutionsShowcase();
  initRequirementsFilter();
  initReflectionReveal();
});

/* ==========================================================================
   1. Scroll Spy & Progress Indicator
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");
  const progressBar = document.querySelector(".scroll-progress");

  // Calculate and update scroll progress bar
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    if (progressBar) progressBar.style.width = `${progress}%`;

    // Highlight active section in sidebar
    let currentSectionId = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute("id");
      }
    });

    if (currentSectionId) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentSectionId}`) {
          link.classList.add("active");
        }
      });
    }
  });
}

/* ==========================================================================
   2. Rewindable Hero Storyboard
   ========================================================================== */
const STORY_DATA = {
  traditional: [
    {
      title: "1. Walks to Restaurant",
      desc: "Without any prior knowledge of wait times, the customer travels to their favorite local spot.",
      graphic: `<svg viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Building -->
        <rect x="200" y="30" width="100" height="90" rx="4" fill="#f3f3f3" stroke="#d2d2d7" stroke-width="2"/>
        <rect x="235" y="80" width="30" height="40" rx="2" fill="#d2d2d7"/>
        <line x1="200" y1="120" x2="300" y2="120" stroke="#1d1d1f" stroke-width="2"/>
        <!-- Walking Figure -->
        <circle cx="60" cy="50" r="10" stroke="#86868b" stroke-width="2"/>
        <line x1="60" y1="60" x2="60" y2="95" stroke="#86868b" stroke-width="2"/>
        <line x1="60" y1="95" x2="45" y2="120" stroke="#86868b" stroke-width="2"/>
        <line x1="60" y1="95" x2="75" y2="120" stroke="#86868b" stroke-width="2"/>
        <line x1="60" y1="70" x2="80" y2="85" stroke="#86868b" stroke-width="2"/>
        <!-- Path dots -->
        <circle cx="100" cy="120" r="2" fill="#d2d2d7"/>
        <circle cx="130" cy="120" r="2" fill="#d2d2d7"/>
        <circle cx="160" cy="120" r="2" fill="#d2d2d7"/>
      </svg>`
    },
    {
      title: "2. Encounters Long Wait",
      desc: "Upon arrival, the host delivers the news: 'There is currently a 45 to 60 minute wait time.'",
      graphic: `<svg viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Building Entrance -->
        <rect x="20" y="20" width="80" height="100" rx="4" fill="#f3f3f3" stroke="#d2d2d7" stroke-width="2"/>
        <rect x="45" y="80" width="30" height="40" rx="2" fill="#d2d2d7"/>
        <line x1="20" y1="120" x2="300" y2="120" stroke="#1d1d1f" stroke-width="2"/>
        <!-- Host -->
        <circle cx="85" cy="65" r="8" stroke="#1d1d1f" stroke-width="2"/>
        <line x1="85" y1="73" x2="85" y2="105" stroke="#1d1d1f" stroke-width="2"/>
        <!-- Queue Lines -->
        <g stroke="#86868b" stroke-width="2">
          <circle cx="180" cy="65" r="8"/>
          <line x1="180" y1="73" x2="180" y2="105"/>
          <circle cx="215" cy="65" r="8"/>
          <line x1="215" y1="73" x2="215" y2="105"/>
          <circle cx="250" cy="65" r="8"/>
          <line x1="250" y1="73" x2="250" y2="105"/>
        </g>
        <!-- Speech Bubble -->
        <path d="M95 30 H170 V60 H115 L95 70 Z" fill="#e25c5c" opacity="0.1"/>
        <path d="M95 30 H170 V60 H115 L95 70 Z" stroke="#e25c5c" stroke-width="1.5"/>
        <text x="105" y="48" fill="#e25c5c" font-size="9" font-family="sans-serif" font-weight="bold">Wait: 45m-60m</text>
      </svg>`
    },
    {
      title: "3. Leaves Disappointed",
      desc: "Frustrated by the friction and lack of visibility, the customer abandons their choice and leaves.",
      graphic: `<svg viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Restaurant Building -->
        <rect x="20" y="30" width="90" height="90" rx="4" fill="#f3f3f3" stroke="#d2d2d7" stroke-width="2"/>
        <line x1="20" y1="120" x2="300" y2="120" stroke="#1d1d1f" stroke-width="2"/>
        <!-- Customer Walking Away -->
        <circle cx="230" cy="50" r="10" stroke="#e25c5c" stroke-width="2"/>
        <line x1="230" y1="60" x2="230" y2="95" stroke="#e25c5c" stroke-width="2"/>
        <line x1="230" y1="95" x2="215" y2="120" stroke="#e25c5c" stroke-width="2"/>
        <line x1="230" y1="95" x2="245" y2="120" stroke="#e25c5c" stroke-width="2"/>
        <line x1="230" y1="70" x2="210" y2="80" stroke="#e25c5c" stroke-width="2"/>
        <!-- Sad face representation -->
        <path d="M226 53 Q230 49 234 53" stroke="#e25c5c" stroke-width="1.5" fill="none"/>
        <circle cx="226" cy="47" r="1" fill="#e25c5c"/>
        <circle cx="234" cy="47" r="1" fill="#e25c5c"/>
        <!-- Abandonment line -->
        <path d="M120 70 L170 70" stroke="#e25c5c" stroke-width="2" stroke-dasharray="4 4"/>
        <path d="M170 70 L164 64 M170 70 L164 76" stroke="#e25c5c" stroke-width="2"/>
      </svg>`
    }
  ],
  digital: [
    {
      title: "1. Checks Wait Remotely",
      desc: "Before stepping out, the customer opens District Queue to inspect real-time wait lists.",
      graphic: `<svg viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Customer with phone -->
        <circle cx="80" cy="50" r="10" stroke="#1d1d1f" stroke-width="2"/>
        <line x1="80" y1="60" x2="80" y2="95" stroke="#1d1d1f" stroke-width="2"/>
        <line x1="80" y1="95" x2="65" y2="120" stroke="#1d1d1f" stroke-width="2"/>
        <line x1="80" y1="95" x2="95" y2="120" stroke="#1d1d1f" stroke-width="2"/>
        <line x1="80" y1="70" x2="105" y2="70" stroke="#1d1d1f" stroke-width="2"/>
        <!-- iPhone Screen Graphic representation -->
        <rect x="180" y="20" width="60" height="100" rx="8" fill="#ffffff" stroke="#1d1d1f" stroke-width="2"/>
        <rect x="188" y="30" width="44" height="60" rx="3" fill="#f5f5f7" stroke="#e5e5e7"/>
        <rect x="192" y="36" width="36" height="8" rx="2" fill="#0066cc" opacity="0.2"/>
        <rect x="192" y="48" width="28" height="4" fill="#86868b"/>
        <rect x="192" y="56" width="20" height="4" fill="#86868b"/>
        <circle cx="210" cy="110" r="4" stroke="#d2d2d7"/>
        <path d="M110 70 L160 70" stroke="#0066cc" stroke-width="1.5" stroke-dasharray="3 3"/>
      </svg>`
    },
    {
      title: "2. Joins Queue Digitally",
      desc: "They join the remote queue with one click. District tracks their live position in line.",
      graphic: `<svg viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Digital Success screen -->
        <rect x="110" y="15" width="100" height="110" rx="8" fill="#ffffff" stroke="#0066cc" stroke-width="2"/>
        <!-- Success Indicator -->
        <circle cx="160" cy="50" r="16" fill="#e6f0fa"/>
        <path d="M152 50 L157 55 L168 44" stroke="#0066cc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Text details -->
        <rect x="130" y="80" width="60" height="6" rx="2" fill="#1d1d1f"/>
        <rect x="140" y="92" width="40" height="4" rx="2" fill="#86868b"/>
        <rect x="145" y="102" width="30" height="4" rx="2" fill="#86868b"/>
      </svg>`
    },
    {
      title: "3. Seated Immediately",
      desc: "Arriving exactly when their table is ready, the customer is seated immediately with no idle waiting.",
      graphic: `<svg viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Dining Table -->
        <rect x="120" y="70" width="80" height="50" rx="4" fill="#f3f3f3" stroke="#d2d2d7" stroke-width="2"/>
        <line x1="120" y1="120" x2="200" y2="120" stroke="#1d1d1f" stroke-width="2"/>
        <!-- Seated Customer (Happy) -->
        <circle cx="95" cy="55" r="8" stroke="#24b47e" stroke-width="2"/>
        <path d="M95 63 C95 75 95 85 95 90" stroke="#24b47e" stroke-width="2"/>
        <path d="M91 58 Q95 62 99 58" stroke="#24b47e" stroke-width="1.5" fill="none"/>
        <!-- Seated Host (Serving) -->
        <circle cx="225" cy="55" r="8" stroke="#1d1d1f" stroke-width="2"/>
        <path d="M225 63 C225 75 225 85 225 90" stroke="#1d1d1f" stroke-width="2"/>
        <!-- Table Accessories -->
        <circle cx="160" cy="80" r="6" fill="#e5e5e7"/>
        <rect x="145" y="83" width="8" height="2" fill="#86868b"/>
        <rect x="167" y="83" width="8" height="2" fill="#86868b"/>
      </svg>`
    }
  ]
};

function initHeroStoryboard() {
  const toggleBtns = document.querySelectorAll(".scenario-toggles .toggle-btn");
  const animCanvas = document.querySelector(".animation-canvas");
  const stepIndicator = document.querySelector(".step-indicator");
  const prevBtn = document.querySelector(".btn-prev");
  const nextBtn = document.querySelector(".btn-next");

  let currentScenario = "digital"; // default
  let currentStep = 0;

  function renderStep() {
    const steps = STORY_DATA[currentScenario];
    const data = steps[currentStep];

    // Render graphic frame
    animCanvas.innerHTML = `
      <div class="anim-frame active">
        <div class="anim-graphic">${data.graphic}</div>
        <div class="anim-label">${data.title}</div>
        <div class="anim-desc">${data.desc}</div>
      </div>
    `;

    // Render dot indicators
    stepIndicator.innerHTML = "";
    steps.forEach((_, index) => {
      const dot = document.createElement("div");
      dot.className = `step-dot ${index === currentStep ? "active" : ""}`;
      dot.addEventListener("click", () => {
        currentStep = index;
        renderStep();
      });
      stepIndicator.appendChild(dot);
    });

    // Handle button disabled states
    prevBtn.disabled = currentStep === 0;
    nextBtn.disabled = currentStep === steps.length - 1;
  }

  // Handle Scenario Toggling
  toggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentScenario = btn.dataset.scenario;
      currentStep = 0;
      renderStep();
    });
  });

  prevBtn.addEventListener("click", () => {
    if (currentStep > 0) {
      currentStep--;
      renderStep();
    }
  });

  nextBtn.addEventListener("click", () => {
    const steps = STORY_DATA[currentScenario];
    if (currentStep < steps.length - 1) {
      currentStep++;
      renderStep();
    }
  });

  // Initial render
  renderStep();
}

/* ==========================================================================
   3. Custom Interactive SVG Charts
   ========================================================================== */
function initCharts() {
  const tooltip = document.getElementById("chart-tooltip");

  // Helper function to attach tooltips
  function attachTooltip(container, selector, hoverAttr = null) {
    container.querySelectorAll(selector).forEach((el) => {
      el.addEventListener("mouseenter", (e) => {
        if (el.tagName === "circle") el.setAttribute("r", "7");
        else el.style.opacity = 0.8;
        
        const label = e.target.dataset.label;
        const val = e.target.dataset.val;
        tooltip.innerHTML = `<strong>${label}</strong>: ${val}`;
        tooltip.style.opacity = 1;
      });
      el.addEventListener("mousemove", (e) => {
        const bounds = container.getBoundingClientRect();
        tooltip.style.left = `${e.clientX - bounds.left + 15}px`;
        tooltip.style.top = `${e.clientY - bounds.top - 30}px`;
      });
      el.addEventListener("mouseleave", () => {
        if (el.tagName === "circle") el.setAttribute("r", "5");
        else el.style.opacity = 1;
        tooltip.style.opacity = 0;
      });
    });
  }

  // Chart 1: Abandonment Reasons (Bar Chart)
  const barWrapper = document.getElementById("chart-abandonment");
  if (barWrapper && tooltip) {
    const barsData = [
      { label: "Wait > 30m", val: 58, color: "#e25c5c" },
      { label: "No Seating", val: 22, color: "#86868b" },
      { label: "Lack of Updates", val: 12, color: "#d2d2d7" },
      { label: "Other", val: 8, color: "#e5e5e7" }
    ];

    let svgHtml = `<svg width="100%" height="100%" viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">`;
    for (let i = 1; i <= 4; i++) {
      let y = 140 - i * 30;
      svgHtml += `<line x1="40" y1="${y}" x2="280" y2="${y}" stroke="#e5e5e7" stroke-width="1" stroke-dasharray="2 2"/>`;
    }
    barsData.forEach((bar, index) => {
      let x = 60 + index * 55;
      let barHeight = bar.val * 1.5;
      let y = 140 - barHeight;
      svgHtml += `
        <rect class="chart-element" data-label="${bar.label}" data-val="${bar.val}%" x="${x}" y="${y}" width="30" height="${barHeight}" rx="2" fill="${bar.color}" style="cursor:pointer; transition: opacity 0.2s;"/>
        <text x="${x + 15}" y="155" fill="#86868b" font-size="8" font-family="sans-serif" text-anchor="middle">${bar.label}</text>
      `;
    });
    svgHtml += `
      <text x="30" y="143" fill="#86868b" font-size="8" font-family="sans-serif" text-anchor="end">0%</text>
      <text x="30" y="98" fill="#86868b" font-size="8" font-family="sans-serif" text-anchor="end">30%</text>
      <text x="30" y="53" fill="#86868b" font-size="8" font-family="sans-serif" text-anchor="end">60%</text>
      <line x1="40" y1="140" x2="280" y2="140" stroke="#1d1d1f" stroke-width="1"/>
    </svg>`;
    
    barWrapper.innerHTML = svgHtml;
    attachTooltip(barWrapper, ".chart-element");
  }

  // Chart 2: Acceptable Wait Times (Area/Distribution Curve)
  const areaWrapper = document.getElementById("chart-acceptable-wait");
  if (areaWrapper && tooltip) {
    let svgHtml = `<svg width="100%" height="100%" viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="curveGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0066cc" stop-opacity="0.15"/>
          <stop offset="100%" stop-color="#0066cc" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <line x1="40" y1="100" x2="280" y2="100" stroke="#e5e5e7" stroke-width="1" stroke-dasharray="2 2"/>
      <line x1="40" y1="60" x2="280" y2="60" stroke="#e5e5e7" stroke-width="1" stroke-dasharray="2 2"/>
      <path d="M 40 140 Q 80 50 120 40 T 200 130 T 280 140 L 280 140 L 40 140 Z" fill="url(#curveGrad)"/>
      <path d="M 40 140 Q 80 50 120 40 T 200 130 T 280 140" stroke="#0066cc" stroke-width="2" fill="none"/>
      
      <circle class="chart-element" data-label="15 Mins (Optimum)" data-val="92% Acceptable" cx="80" cy="74" r="5" fill="#0066cc" style="cursor:pointer;"/>
      <circle class="chart-element" data-label="30 Mins (Threshold)" data-val="46% Acceptable" cx="150" cy="95" r="5" fill="#0066cc" style="cursor:pointer;"/>
      <circle class="chart-element" data-label="60 Mins (Abandonment)" data-val="8% Acceptable" cx="240" cy="136" r="5" fill="#e25c5c" style="cursor:pointer;"/>
      
      <line x1="40" y1="140" x2="280" y2="140" stroke="#1d1d1f" stroke-width="1"/>
      <text x="80" y="155" fill="#86868b" font-size="8" text-anchor="middle">15m</text>
      <text x="150" y="155" fill="#86868b" font-size="8" text-anchor="middle">30m</text>
      <text x="240" y="155" fill="#86868b" font-size="8" text-anchor="middle">60m</text>
      <text x="30" y="143" fill="#86868b" font-size="8" text-anchor="end">0%</text>
      <text x="30" y="43" fill="#86868b" font-size="8" text-anchor="end">100%</text>
    </svg>`;
    
    areaWrapper.innerHTML = svgHtml;
    attachTooltip(areaWrapper, ".chart-element");
  }

  // Chart 3: Peak Dining Hours (Line Chart)
  const peakWrapper = document.getElementById("chart-peak-hours");
  if (peakWrapper && tooltip) {
    let svgHtml = `<svg width="100%" height="100%" viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
      <!-- Gridlines -->
      <line x1="40" y1="100" x2="280" y2="100" stroke="#e5e5e7" stroke-width="1" stroke-dasharray="2 2"/>
      <line x1="40" y1="60" x2="280" y2="60" stroke="#e5e5e7" stroke-width="1" stroke-dasharray="2 2"/>
      <!-- Peak hours line -->
      <path d="M 45 130 C 80 120, 100 45, 120 50 C 140 55, 160 110, 180 120 C 200 130, 220 30, 240 35 C 260 40, 275 110, 280 125" stroke="#86868b" stroke-width="2" fill="none"/>
      <!-- Highlighted Peak Dots -->
      <circle class="chart-element" data-label="Lunch Peak (12-1pm)" data-val="65% Capacity" cx="115" cy="49" r="5" fill="#0066cc" style="cursor:pointer;"/>
      <circle class="chart-element" data-label="Dinner Peak (7-8pm)" data-val="95% Capacity" cx="230" cy="32" r="5" fill="#e25c5c" style="cursor:pointer;"/>
      
      <!-- Axis Labels -->
      <line x1="40" y1="140" x2="280" y2="140" stroke="#1d1d1f" stroke-width="1"/>
      <text x="45" y="155" fill="#86868b" font-size="8" text-anchor="middle">11a</text>
      <text x="115" y="155" fill="#86868b" font-size="8" text-anchor="middle">1p</text>
      <text x="175" y="155" fill="#86868b" font-size="8" text-anchor="middle">5p</text>
      <text x="230" y="155" fill="#86868b" font-size="8" text-anchor="middle">7p</text>
      <text x="280" y="155" fill="#86868b" font-size="8" text-anchor="middle">10p</text>
      <text x="30" y="143" fill="#86868b" font-size="8" text-anchor="end">Low</text>
      <text x="30" y="43" fill="#86868b" font-size="8" text-anchor="end">Peak</text>
    </svg>`;

    peakWrapper.innerHTML = svgHtml;
    attachTooltip(peakWrapper, ".chart-element");
  }

  // Chart 4: Customer Satisfaction vs. Wait Time (Curve)
  const satWrapper = document.getElementById("chart-satisfaction");
  if (satWrapper && tooltip) {
    let svgHtml = `<svg width="100%" height="100%" viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
      <!-- Gridlines -->
      <line x1="40" y1="100" x2="280" y2="100" stroke="#e5e5e7" stroke-width="1" stroke-dasharray="2 2"/>
      <line x1="40" y1="60" x2="280" y2="60" stroke="#e5e5e7" stroke-width="1" stroke-dasharray="2 2"/>
      <!-- Satisfaction slope path -->
      <path d="M 45 40 Q 120 50 180 110 T 280 135" stroke="#24b47e" stroke-width="2" fill="none"/>
      <!-- Interactive Dots -->
      <circle class="chart-element" data-label="Short Wait (< 15m)" data-val="94% CSAT" cx="70" cy="42" r="5" fill="#24b47e" style="cursor:pointer;"/>
      <circle class="chart-element" data-label="Medium Wait (30m)" data-val="68% CSAT" cx="160" cy="85" r="5" fill="#f5a623" style="cursor:pointer;"/>
      <circle class="chart-element" data-label="Long Wait (> 60m)" data-val="12% CSAT" cx="250" cy="131" r="5" fill="#e25c5c" style="cursor:pointer;"/>

      <!-- Axis Labels -->
      <line x1="40" y1="140" x2="280" y2="140" stroke="#1d1d1f" stroke-width="1"/>
      <text x="70" y="155" fill="#86868b" font-size="8" text-anchor="middle">10m wait</text>
      <text x="160" y="155" fill="#86868b" font-size="8" text-anchor="middle">30m wait</text>
      <text x="250" y="155" fill="#86868b" font-size="8" text-anchor="middle">60m wait</text>
      <text x="30" y="143" fill="#86868b" font-size="8" text-anchor="end">0%</text>
      <text x="30" y="43" fill="#86868b" font-size="8" text-anchor="end">100%</text>
    </svg>`;

    satWrapper.innerHTML = svgHtml;
    attachTooltip(satWrapper, ".chart-element");
  }
}

/* ==========================================================================
   4. Personas Interactive Tabs
   ========================================================================== */
function initPersonas() {
  const triggers = document.querySelectorAll(".personas-wrapper .tab-trigger");
  const panes = document.querySelectorAll(".personas-wrapper .tab-pane");

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      triggers.forEach((t) => t.classList.remove("active"));
      panes.forEach((p) => p.classList.remove("active"));

      trigger.classList.add("active");
      const targetPane = document.getElementById(trigger.dataset.tab);
      if (targetPane) targetPane.classList.add("active");
    });
  });
}

/* ==========================================================================
   5. Stakeholder Analysis Matrix
   ========================================================================== */
const STAKEHOLDER_DATA = {
  customers: {
    title: "Customers (Diners)",
    influence: "Low",
    interest: "High",
    desc: "Primary end-users of the product. They hold low transactional power but shape the platform's survival. Their core driver is reducing wait uncertainty. Engagement strategy: Keep informed via real-time notifications and provide direct value."
  },
  hosts: {
    title: "Restaurant Hosts",
    influence: "High",
    interest: "High",
    desc: "Key operational gatekeepers. If they fail to adopt the digital waitlist, the product crashes. Their core driver is minimizing manual crowd management and repetitive questions. Engagement strategy: Manage closely with highly optimized, simple UI interfaces."
  },
  managers: {
    title: "Restaurant Managers",
    influence: "High",
    interest: "High",
    desc: "Decision-makers at the restaurant level. Focused on business survival, staff efficiency, and seat utilization. Engagement strategy: Partner closely, providing visual analytics showing reduced abandonment rates and potential revenue saved."
  },
  product: {
    title: "District Product Team",
    influence: "High",
    interest: "High",
    desc: "Responsible for roadmap design and technical implementation. Core driver is expanding the discovery journey to retention/fulfillment metrics. Engagement strategy: Manage closely, aligning development to core platform OKRs."
  },
  owners: {
    title: "Restaurant Owners / Investors",
    influence: "High",
    interest: "Medium",
    desc: "Concerned with long-term profitability and brand reputation. They authorize system integrations but rarely manage the day-to-day operations. Engagement strategy: Keep satisfied by presenting periodic ROI and high-level strategy metrics."
  },
  support: {
    title: "District Customer Support",
    influence: "Low",
    interest: "Medium",
    desc: "Impacted when system wait estimation bugs occur or bookings fail. Engagement strategy: Keep informed of feature rollouts, API health, and provide clear customer dispute runbooks."
  }
};

function initStakeholderMatrix() {
  const badges = document.querySelectorAll(".stakeholder-badge");
  const title = document.getElementById("stakeholder-title");
  const inflBadge = document.getElementById("stakeholder-influence");
  const intrBadge = document.getElementById("stakeholder-interest");
  const desc = document.getElementById("stakeholder-desc");

  badges.forEach((badge) => {
    badge.addEventListener("click", () => {
      badges.forEach((b) => b.classList.remove("active"));
      badge.classList.add("active");

      const key = badge.dataset.stakeholder;
      const data = STAKEHOLDER_DATA[key];

      if (data) {
        title.innerText = data.title;
        inflBadge.innerText = `Influence: ${data.influence}`;
        intrBadge.innerText = `Interest: ${data.interest}`;
        desc.innerText = data.desc;
      }
    });
  });
}

/* ==========================================================================
   6. As-Is vs To-Be Process Toggling
   ========================================================================== */
function initProcessComparison() {
  const toggleBtns = document.querySelectorAll(".process-view-btn");
  const panes = document.querySelectorAll(".process-pane");

  toggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleBtns.forEach((b) => b.classList.remove("active"));
      panes.forEach((p) => p.classList.remove("active"));

      btn.classList.add("active");
      const targetPane = document.getElementById(btn.dataset.pane);
      if (targetPane) targetPane.classList.add("active");
    });
  });
}

/* ==========================================================================
   7. Root Cause Analysis - Fishbone to 5 Whys Mapping
   ========================================================================== */
const FIVE_WHYS_DATA = {
  people: [
    { title: "Why 1", desc: "Customers walk away from restaurant lines without dining." },
    { title: "Why 2", desc: "They discover the waiting time is too long (45-60 minutes)." },
    { title: "Why 3", desc: "They had no way of knowing the queue length before traveling." },
    { title: "Why 4", desc: "The platform only helps with discovery, not queue status." },
    { title: "Why 5", desc: "Restaurants manage all queue listings on manual clipboards." },
    { title: "Root Cause", desc: "No visibility channel linking digital seekers to physical queue realities." }
  ],
  process: [
    { title: "Why 1", desc: "Restaurant hosts spend 40% of their shift answering wait-time questions." },
    { title: "Why 2", desc: "Diners repeatedly crowd the door asking 'how much longer?'" },
    { title: "Why 3", desc: "Hosts write names manually and estimate waits by gut feel." },
    { title: "Why 4", desc: "No real-time customer status board exists in the lobby." },
    { title: "Why 5", desc: "No automation/algorithm updates wait lists when tables clear." },
    { title: "Root Cause", desc: "Host-centric, analog queue management processes lack automation." }
  ],
  technology: [
    { title: "Why 1", desc: "District experiences customer drop-offs right after restaurant discovery." },
    { title: "Why 2", desc: "Users exit the app to travel, and search competitors if lines are long." },
    { title: "Why 3", desc: "District does not provide a transaction or check-in system." },
    { title: "Why 4", desc: "No API integration links restaurant POS/seating tools to District." },
    { title: "Why 5", desc: "Discovery was built as a static directory rather than a live hub." },
    { title: "Root Cause", desc: "Technical system architecture stops at discovery, ignoring fulfillment." }
  ],
  information: [
    { title: "Why 1", desc: "Wait estimates provided by hosts are highly inaccurate." },
    { title: "Why 2", desc: "They estimate based on average table stay time, which fluctuates." },
    { title: "Why 3", desc: "They do not log clean timestamps for seating vs. bill settlement." },
    { title: "Why 4", desc: "No historic dining analytics database exists for calculations." },
    { title: "Why 5", desc: "Data collection is completely unstructured." },
    { title: "Root Cause", desc: "Total lack of real-time seat tracking and temporal analytics data." }
  ]
};

function initFishbone() {
  const bones = document.querySelectorAll(".fishbone-interactive-bone");
  const whysList = document.querySelector(".whys-list");
  const cardTitle = document.getElementById("whys-category-title");

  function displayWhys(category) {
    const list = FIVE_WHYS_DATA[category];
    if (!list) return;

    // Set title
    const formattedTitle = category.charAt(0).toUpperCase() + category.slice(1);
    cardTitle.innerText = `${formattedTitle} Category Analysis`;

    // Clear and build list
    whysList.innerHTML = "";
    list.forEach((item, index) => {
      const li = document.createElement("li");
      li.className = "why-item";
      li.innerHTML = `
        <span class="why-num">${index === 5 ? "★" : index + 1}</span>
        <div class="why-content">
          <strong>${item.title}</strong>
          ${item.desc}
        </div>
      `;
      whysList.appendChild(li);

      // Slide in animation delay
      setTimeout(() => {
        li.classList.add("revealed");
      }, index * 150);
    });
  }

  bones.forEach((bone) => {
    bone.addEventListener("click", () => {
      bones.forEach((b) => b.classList.remove("active"));
      bone.classList.add("active");

      const category = bone.dataset.bone;
      displayWhys(category);
    });
  });

  // Default display
  displayWhys("people");
}

/* ==========================================================================
   8. Solutions Mockup Showcase
   ========================================================================== */
const FEATURE_SCREENS = {
  liveWait: {
    device: "phone",
    content: `
      <div class="phone-header-bar">
        <span>09:41</span>
        <span>District Queue</span>
      </div>
      <div class="phone-app-card">
        <div class="phone-app-card-title">District Grill</div>
        <div class="phone-app-card-subtitle">Steakhouse &bull; 0.4 miles</div>
        <div class="phone-badge-group">
          <span class="phone-badge phone-badge-accent">Live Wait: 15m</span>
          <span class="phone-badge phone-badge-success">4 Parties Waiting</span>
        </div>
        <div class="phone-btn">Join Remote Queue</div>
      </div>
      <div style="font-size:0.65rem; color:#86868b; padding:4px;">
        Live seating updates refresh every 30 seconds. Powered by hosts' dashboard logs.
      </div>
    `
  },
  joinQueue: {
    device: "phone",
    content: `
      <div class="phone-header-bar">
        <span>09:42</span>
        <span>District Queue</span>
      </div>
      <div class="phone-app-card" style="border-color:#0066cc;">
        <div class="phone-app-card-title" style="text-align:center;">Queue Confirmed</div>
        <div style="font-size:1.8rem; text-align:center; font-family:serif; margin:8px 0; color:#0066cc;">#4 in Line</div>
        <div style="text-align:center; font-size:0.7rem; color:#6e6e73; margin-bottom:12px;">Est. Seating: 12 mins</div>
        <div class="phone-btn" style="background-color:#e25c5c;">Leave Queue</div>
      </div>
    `
  },
  notifications: {
    device: "phone",
    content: `
      <div class="phone-header-bar" style="color:#ffffff;">
        <span>09:50</span>
        <span style="opacity:0.6;">Locked</span>
      </div>
      <div class="ios-notification">
        <div class="ios-notification-header">
          <span>DISTRICT QUEUE</span>
          <span>now</span>
        </div>
        <div class="ios-notification-body">You're next in line!</div>
        <div class="ios-notification-desc">Your table is almost ready. Please arrive at District Grill in 5 mins.</div>
      </div>
      <div class="ios-notification">
        <div class="ios-notification-header">
          <span>DISTRICT QUEUE</span>
          <span>10m ago</span>
        </div>
        <div class="ios-notification-body">Table Status Update</div>
        <div class="ios-notification-desc">Position updated: You are now #2 in line. Est wait: 6 mins.</div>
      </div>
    `,
    bg: "#111111" // Dark locked screen aesthetic
  },
  whileWait: {
    device: "phone",
    content: `
      <div class="phone-header-bar">
        <span>09:43</span>
        <span>Suggestions</span>
      </div>
      <div style="font-size:0.7rem; font-weight:600; margin-bottom:8px;">While you wait:</div>
      <div class="phone-app-card" style="margin-bottom:8px; padding:8px;">
        <strong>Blue Bottle Coffee</strong>
        <div style="font-size:0.65rem; color:#6e6e73;">2 min walk &bull; Cafe</div>
        <div style="font-size:0.65rem; color:#0066cc; margin-top:4px;">Special: 10% off for waiting diners</div>
      </div>
      <div class="phone-app-card" style="margin-bottom:8px; padding:8px;">
        <strong>Strand Book Store</strong>
        <div style="font-size:0.65rem; color:#6e6e73;">4 min walk &bull; Books</div>
      </div>
    `
  },
  alternatives: {
    device: "phone",
    content: `
      <div class="phone-header-bar">
        <span>09:44</span>
        <span>Alternatives</span>
      </div>
      <div style="font-size:0.7rem; font-weight:600; margin-bottom:8px; color:#e25c5c;">Wait exceeds preference</div>
      <div class="phone-app-card" style="margin-bottom:8px; padding:8px;">
        <strong>The Green Fork</strong>
        <div style="font-size:0.65rem; color:#6e6e73;">No Wait &bull; 0.2 miles &bull; 4.6★</div>
        <div style="font-size:0.65rem; color:#24b47e; margin-top:4px;">Fastest alternative table</div>
      </div>
      <div class="phone-app-card" style="margin-bottom:8px; padding:8px;">
        <strong>Bistro West</strong>
        <div style="font-size:0.65rem; color:#6e6e73;">10m Wait &bull; 0.5 miles &bull; 4.8★</div>
      </div>
    `
  },
  dashboard: {
    device: "desktop",
    content: "" // Filled dynamically inside logic below
  }
};

function initSolutionsShowcase() {
  const menuItems = document.querySelectorAll(".feature-menu-item");
  const phoneMockup = document.querySelector(".phone-mockup");
  const browserMockup = document.querySelector(".browser-mockup");
  const phoneContainer = document.getElementById("mockup-phone-container");
  const desktopContainer = document.getElementById("mockup-desktop-container");

  function switchFeature(key) {
    const data = FEATURE_SCREENS[key];
    if (!data) return;

    if (data.device === "phone") {
      desktopContainer.classList.remove("active");
      phoneContainer.classList.add("active");
      
      const screen = phoneMockup.querySelector(".phone-screen");
      screen.innerHTML = data.content;

      // Handle locking/dark styling for notifications screen
      if (data.bg) {
        screen.style.background = data.bg;
      } else {
        screen.style.background = "#f8f9fa";
      }
    } else if (data.device === "desktop") {
      phoneContainer.classList.remove("active");
      desktopContainer.classList.add("active");
    }
  }

  menuItems.forEach((item) => {
    item.addEventListener("click", () => {
      menuItems.forEach((i) => i.classList.remove("active"));
      item.classList.add("active");

      const key = item.dataset.feature;
      switchFeature(key);
    });
  });

  // Default active feature
  switchFeature("liveWait");
}

/* ==========================================================================
   9. Requirements Filtering Table
   ========================================================================== */
function initRequirementsFilter() {
  const filterBtns = document.querySelectorAll(".table-filter-bar .filter-btn");
  const rows = document.querySelectorAll(".req-table tbody tr");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;

      rows.forEach((row) => {
        if (filter === "all" || row.dataset.type === filter) {
          row.style.display = "";
        } else {
          row.style.display = "none";
        }
      });
    });
  });
}

/* ==========================================================================
   10. Scroll Reveal for Final Reflection
   ========================================================================== */
function initReflectionReveal() {
  const reflectionSection = document.getElementById("reflection");
  if (!reflectionSection) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          reflectionSection.classList.add("active");
        }
      });
    },
    { threshold: 0.3 }
  );

  observer.observe(reflectionSection);
}
