/* ==========================================================================
   LOCAL BAKERY & CAKE SHOP - INTERACTIVE JAVASCRIPT (ES6)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all interactive modules
  initThemeToggle();
  initRtlToggle();
  initMobileNavbar();
  initThreeDHeroCake();
  initCakePriceCalculator();
  initFreshBatchTimer();
  initCategoryFilter();
  initSwiperSlider();
  initGLightbox();
  initEnquiryForm();
  initFaqAccordion();
  initScrollEffects();
});

/* --------------------------------------------------------------------------
   FAQ ACCORDION DROPDOWN TOGGLE
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const faqButtons = document.querySelectorAll('#bakeryFaqAccordion .accordion-button');
  if (!faqButtons.length) return;

  faqButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute('data-bs-target');
      if (!targetId) return;

      const targetCollapse = document.querySelector(targetId);
      if (!targetCollapse) return;

      const isShowing = targetCollapse.classList.contains('show');

      // Close all accordion panels in bakeryFaqAccordion
      const allCollapses = document.querySelectorAll('#bakeryFaqAccordion .accordion-collapse');
      const allButtons = document.querySelectorAll('#bakeryFaqAccordion .accordion-button');

      allCollapses.forEach(c => c.classList.remove('show'));
      allButtons.forEach(b => {
        b.classList.add('collapsed');
        b.setAttribute('aria-expanded', 'false');
      });

      // Toggle current panel
      if (!isShowing) {
        targetCollapse.classList.add('show');
        btn.classList.remove('collapsed');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   0. MOBILE HAMBURGER MENU TOGGLE
   -------------------------------------------------------------------------- */
function initMobileNavbar() {
  const toggler = document.querySelector('.navbar-toggler');
  const collapseEl = document.getElementById('bakeryNavbar');
  if (!toggler || !collapseEl) return;

  const icon = toggler.querySelector('i');

  toggler.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();

    const isExpanded = collapseEl.classList.contains('show');

    if (isExpanded) {
      collapseEl.classList.remove('show');
      toggler.setAttribute('aria-expanded', 'false');
      toggler.classList.remove('active');
      if (icon) {
        icon.className = 'fa-solid fa-bars-staggered fs-2';
      }
    } else {
      collapseEl.classList.add('show');
      toggler.setAttribute('aria-expanded', 'true');
      toggler.classList.add('active');
      if (icon) {
        icon.className = 'fa-solid fa-xmark fs-2';
      }
    }
  });

  // Close menu when clicking anywhere outside
  document.addEventListener('click', (e) => {
    if (collapseEl.classList.contains('show') && !collapseEl.contains(e.target) && !toggler.contains(e.target)) {
      collapseEl.classList.remove('show');
      toggler.setAttribute('aria-expanded', 'false');
      toggler.classList.remove('active');
      if (icon) {
        icon.className = 'fa-solid fa-bars-staggered fs-2';
      }
    }
  });

  // Close menu when clicking any nav link inside
  const menuItems = collapseEl.querySelectorAll('.nav-link-custom, .btn-bakery-primary');
  menuItems.forEach(link => {
    link.addEventListener('click', () => {
      collapseEl.classList.remove('show');
      toggler.setAttribute('aria-expanded', 'false');
      toggler.classList.remove('active');
      if (icon) {
        icon.className = 'fa-solid fa-bars-staggered fs-2';
      }
    });
  });
}

/* --------------------------------------------------------------------------
   1. DARK / LIGHT THEME TOGGLE & RTL TOGGLE
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const themeBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');
  
  if (!themeBtn || !themeIcon) return;

  // Check saved preference or default to light
  const savedTheme = localStorage.getItem('bakeryTheme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('bakeryTheme', newTheme);
    updateThemeIcon(newTheme);
  });

  function updateThemeIcon(theme) {
    if (theme === 'dark') {
      themeIcon.className = 'fa-solid fa-sun';
      themeBtn.setAttribute('title', 'Switch to Light Mode');
    } else {
      themeIcon.className = 'fa-solid fa-moon';
      themeBtn.setAttribute('title', 'Switch to Dark Mode');
    }
  }
}

function initRtlToggle() {
  const rtlBtn = document.getElementById('rtlToggleBtn');
  if (!rtlBtn) return;

  const savedRtl = localStorage.getItem('bakeryRtl') || 'false';
  if (savedRtl === 'true') {
    document.documentElement.setAttribute('dir', 'rtl');
    rtlBtn.classList.add('active-rtl');
  }

  rtlBtn.addEventListener('click', () => {
    const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
    if (isRtl) {
      document.documentElement.removeAttribute('dir');
      localStorage.setItem('bakeryRtl', 'false');
      rtlBtn.classList.remove('active-rtl');
    } else {
      document.documentElement.setAttribute('dir', 'rtl');
      localStorage.setItem('bakeryRtl', 'true');
      rtlBtn.classList.add('active-rtl');
    }
  });
}

/* --------------------------------------------------------------------------
   2. THREE.JS LUXURY 3D CAKE CANVAS
   -------------------------------------------------------------------------- */
function initThreeDHeroCake() {
  const container = document.getElementById('hero3dCanvasContainer');
  const canvas = document.getElementById('hero3dCanvas');
  if (!container || !canvas || typeof THREE === 'undefined') return;

  // Scene, Camera, Renderer Setup
  const scene = new THREE.Scene();
  
  const camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.1,
    1000
  );
  camera.position.set(0, 3.5, 9);

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true
  });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // Lights Setup
  const ambientLight = new THREE.AmbientLight(0xfff5ea, 1.2);
  scene.add(ambientLight);

  const mainLight = new THREE.DirectionalLight(0xffdfb3, 2.5);
  mainLight.position.set(5, 8, 5);
  mainLight.castShadow = true;
  mainLight.shadow.mapSize.width = 1024;
  mainLight.shadow.mapSize.height = 1024;
  scene.add(mainLight);

  const rimLight = new THREE.PointLight(0xd9a441, 3, 20);
  rimLight.position.set(-5, 4, -3);
  scene.add(rimLight);

  // Group for the 3D Cake
  const cakeGroup = new THREE.Group();
  scene.add(cakeGroup);

  // Materials
  const creamMat = new THREE.MeshStandardMaterial({
    color: 0xfff8f0,
    roughness: 0.3,
    metalness: 0.05
  });

  const chocolateMat = new THREE.MeshStandardMaterial({
    color: 0x4a2e16,
    roughness: 0.2,
    metalness: 0.1
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd9a441,
    roughness: 0.15,
    metalness: 0.85
  });

  const strawberryMat = new THREE.MeshStandardMaterial({
    color: 0xf48fb1,
    roughness: 0.4,
    metalness: 0.05
  });

  const standMat = new THREE.MeshStandardMaterial({
    color: 0xf4e7d3,
    roughness: 0.2,
    metalness: 0.5
  });

  // Cake Stand Base
  const standBaseGeo = new THREE.CylinderGeometry(2.4, 2.8, 0.3, 48);
  const standBase = new THREE.Mesh(standBaseGeo, standMat);
  standBase.position.y = -1.65;
  standBase.receiveShadow = true;
  cakeGroup.add(standBase);

  const standPillarGeo = new THREE.CylinderGeometry(0.5, 0.7, 0.8, 32);
  const standPillar = new THREE.Mesh(standPillarGeo, standMat);
  standPillar.position.y = -1.1;
  cakeGroup.add(standPillar);

  const standTopGeo = new THREE.CylinderGeometry(2.6, 2.6, 0.2, 48);
  const standTop = new THREE.Mesh(standTopGeo, standMat);
  standTop.position.y = -0.6;
  standTop.receiveShadow = true;
  cakeGroup.add(standTop);

  // Bottom Tier Cake Layer
  const bottomTierGeo = new THREE.CylinderGeometry(2.1, 2.1, 1.2, 48);
  const bottomTier = new THREE.Mesh(bottomTierGeo, creamMat);
  bottomTier.position.y = 0.1;
  bottomTier.castShadow = true;
  bottomTier.receiveShadow = true;
  cakeGroup.add(bottomTier);

  // Bottom Gold Ribbon Trim
  const ribbonGeo = new THREE.TorusGeometry(2.12, 0.04, 16, 64);
  const ribbon = new THREE.Mesh(ribbonGeo, goldMat);
  ribbon.rotation.x = Math.PI / 2;
  ribbon.position.y = -0.45;
  cakeGroup.add(ribbon);

  // Middle Tier Cake Layer
  const middleTierGeo = new THREE.CylinderGeometry(1.5, 1.5, 1.0, 48);
  const middleTier = new THREE.Mesh(middleTierGeo, chocolateMat);
  middleTier.position.y = 1.2;
  middleTier.castShadow = true;
  middleTier.receiveShadow = true;
  cakeGroup.add(middleTier);

  // Top Tier Cake Layer
  const topTierGeo = new THREE.CylinderGeometry(0.9, 0.9, 0.8, 48);
  const topTier = new THREE.Mesh(topTierGeo, strawberryMat);
  topTier.position.y = 2.1;
  topTier.castShadow = true;
  topTier.receiveShadow = true;
  cakeGroup.add(topTier);

  // Frosting Swirl Beads Top Decor
  const pearlGeo = new THREE.SphereGeometry(0.09, 16, 16);
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    const x = Math.cos(angle) * 0.82;
    const z = Math.sin(angle) * 0.82;
    const pearl = new THREE.Mesh(pearlGeo, creamMat);
    pearl.position.set(x, 2.52, z);
    cakeGroup.add(pearl);
  }

  // Strawberries & Gold Leaf Accents on Top
  const berryGeo = new THREE.ConeGeometry(0.18, 0.3, 16);
  const berryMat = new THREE.MeshStandardMaterial({ color: 0xd81b60, roughness: 0.3 });
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    const x = Math.cos(angle) * 0.45;
    const z = Math.sin(angle) * 0.45;
    const berry = new THREE.Mesh(berryGeo, berryMat);
    berry.rotation.x = Math.PI;
    berry.position.set(x, 2.65, z);
    cakeGroup.add(berry);
  }

  // Sparkling Gold Particles floating in air
  const particleCount = 70;
  const particleGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 8;
    positions[i + 1] = (Math.random() - 0.5) * 6 + 1;
    positions[i + 2] = (Math.random() - 0.5) * 8;
  }

  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xd9a441,
    size: 0.08,
    transparent: true,
    opacity: 0.75
  });

  const particleSystem = new THREE.Points(particleGeo, particleMat);
  scene.add(particleSystem);

  // Mouse Interaction Variables
  let mouseX = 0;
  let mouseY = 0;
  let targetRotationX = 0;
  let targetRotationY = 0;

  document.addEventListener('mousemove', (e) => {
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;
    mouseX = (e.clientX - windowHalfX) / windowHalfX;
    mouseY = (e.clientY - windowHalfY) / windowHalfY;
  });

  // Animation Loop
  function animate() {
    requestAnimationFrame(animate);

    // Continuous slow rotation
    cakeGroup.rotation.y += 0.006;

    // Smooth mouse tilt parallax
    targetRotationY = mouseX * 0.35;
    targetRotationX = mouseY * 0.2;

    cakeGroup.rotation.y += (targetRotationY - cakeGroup.rotation.y) * 0.05;
    cakeGroup.rotation.x += (targetRotationX - cakeGroup.rotation.x) * 0.05;

    // Floating particle movement
    const pos = particleSystem.geometry.attributes.position.array;
    for (let i = 1; i < particleCount * 3; i += 3) {
      pos[i] += 0.003;
      if (pos[i] > 4) pos[i] = -2;
    }
    particleSystem.geometry.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
  }

  animate();

  // 3D Card Tilt Mouse Interaction
  const cakeWrap = document.getElementById('hero3dCakeWrap');
  if (cakeWrap && container) {
    container.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      const tiltX = -(y / (rect.height / 2)) * 15;
      const tiltY = (x / (rect.width / 2)) * 15;

      cakeWrap.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.03)`;
    });

    container.addEventListener('mouseleave', () => {
      cakeWrap.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
    });
  }

  // Handle Window Resize
  window.addEventListener('resize', () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });
}

/* --------------------------------------------------------------------------
   3. CUSTOM CAKE PRICE CALCULATOR STUDIO
   -------------------------------------------------------------------------- */
function initCakePriceCalculator() {
  const calcForm = document.getElementById('cakeCalcForm');
  const priceDisplay = document.getElementById('calcTotalPrice');
  const applyBtn = document.getElementById('applyCalcToFormBtn');
  
  if (!calcForm || !priceDisplay) return;

  const cakeImgPreview = document.getElementById('calcCakePreviewImg');
  const flavorImages = {
    'Madagascar Vanilla Bean': 'image/344.jpg',
    'Belgian Dark Chocolate': 'image/11.jpg',
    'Classic Red Velvet': 'image/3.jpg',
    'Salted Caramel Biscoff': 'image/cac.jpg'
  };

  function updatePrice() {
    let basePrice = 35; // Standard base starting price

    // Tier Multiplier
    const selectedTier = document.querySelector('input[name="cakeTier"]:checked');
    if (selectedTier) {
      basePrice += parseFloat(selectedTier.value);
    }

    // Weight/Size Multiplier
    const selectedSize = document.querySelector('input[name="cakeWeight"]:checked');
    if (selectedSize) {
      basePrice += parseFloat(selectedSize.value);
    }

    // Premium Base Flavor & Image Update
    const selectedFlavor = document.querySelector('input[name="cakeFlavorOpt"]:checked');
    if (selectedFlavor) {
      basePrice += parseFloat(selectedFlavor.value);
      const flavorName = selectedFlavor.getAttribute('data-name');
      if (cakeImgPreview && flavorName && flavorImages[flavorName]) {
        cakeImgPreview.src = flavorImages[flavorName];
      }
    }

    // Frosting Addon
    const selectedFrosting = document.querySelector('input[name="frostingOpt"]:checked');
    if (selectedFrosting) {
      basePrice += parseFloat(selectedFrosting.value);
    }

    // Checkbox Addons
    const checkboxes = document.querySelectorAll('input[name="cakeAddon"]:checked');
    checkboxes.forEach(cb => {
      basePrice += parseFloat(cb.value);
    });

    // Update Display smoothly
    priceDisplay.textContent = `$${basePrice.toFixed(0)}`;
  }

  // Event Listeners for live price update
  calcForm.addEventListener('change', updatePrice);
  updatePrice(); // initial call

  // Apply to Enquiry Form button
  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      // Transfer selected values to main Enquiry Form
      const selectedFlavorRadio = document.querySelector('input[name="cakeFlavorOpt"]:checked');
      const selectedSizeRadio = document.querySelector('input[name="cakeWeight"]:checked');
      
      const flavorField = document.getElementById('enquiryFlavor');
      const sizeField = document.getElementById('enquirySize');
      const budgetField = document.getElementById('enquiryBudget');

      if (flavorField && selectedFlavorRadio) {
        const flavorName = selectedFlavorRadio.getAttribute('data-name');
        if (flavorName) flavorField.value = flavorName;
      }

      if (sizeField && selectedSizeRadio) {
        const sizeName = selectedSizeRadio.getAttribute('data-name');
        if (sizeName) sizeField.value = sizeName;
      }

      if (budgetField) {
        budgetField.value = priceDisplay.textContent;
      }

      // Smooth scroll down to enquiry form
      const enquirySection = document.getElementById('contact');
      if (enquirySection) {
        enquirySection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
}

/* --------------------------------------------------------------------------
   4. OVEN FRESH BATCH COUNTDOWN TIMER
   -------------------------------------------------------------------------- */
function initFreshBatchTimer() {
  const hoursEl = document.getElementById('timerHours');
  const minsEl = document.getElementById('timerMins');
  const secsEl = document.getElementById('timerSecs');

  if (!hoursEl || !minsEl || !secsEl) return;

  // Set target 2 hours and 45 mins from current time
  let totalSeconds = 2 * 3600 + 45 * 60;

  setInterval(() => {
    if (totalSeconds <= 0) {
      totalSeconds = 3 * 3600; // reset 3 hours cycle
    } else {
      totalSeconds--;
    }

    const hours = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    hoursEl.textContent = String(hours).padStart(2, '0');
    minsEl.textContent = String(mins).padStart(2, '0');
    secsEl.textContent = String(secs).padStart(2, '0');
  }, 1000);
}

/* --------------------------------------------------------------------------
   5. CATEGORY & MASONRY GRID FILTER
   -------------------------------------------------------------------------- */
function initCategoryFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterItems = document.querySelectorAll('.category-filterable-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active class
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      filterItems.forEach(item => {
        if (filterValue === 'all' || item.classList.contains(filterValue)) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.9)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6. SWIPER TESTIMONIAL SLIDER
   -------------------------------------------------------------------------- */
function initSwiperSlider() {
  if (typeof Swiper === 'undefined') return;

  new Swiper('.testimonials-swiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: {
      delay: 4500,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      1200: {
        slidesPerView: 3,
      }
    }
  });
}

/* --------------------------------------------------------------------------
   7. GLIGHTBOX MASONRY LIGHTBOX
   -------------------------------------------------------------------------- */
function initGLightbox() {
  if (typeof GLightbox === 'undefined') return;

  GLightbox({
    selector: '.glightbox-gallery',
    touchNavigation: true,
    loop: true,
    zoomable: true
  });
}

/* --------------------------------------------------------------------------
   8. CUSTOM CAKE ENQUIRY FORM VALIDATION & MODAL
   -------------------------------------------------------------------------- */
function initEnquiryForm() {
  const form = document.getElementById('customEnquiryForm');
  const modalEl = document.getElementById('orderSuccessModal');
  const refCodeEl = document.getElementById('modalOrderRef');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      e.stopPropagation();
      form.classList.add('was-validated');
      return;
    }

    // Generate Order Ref Code
    const randomRef = 'BAKE-' + Math.floor(100000 + Math.random() * 900000);
    if (refCodeEl) refCodeEl.textContent = `#${randomRef}`;

    // Show Bootstrap Modal
    if (modalEl && typeof bootstrap !== 'undefined') {
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
    }

    // Reset Form
    form.reset();
    form.classList.remove('was-validated');
  });
}

/* --------------------------------------------------------------------------
   9. SCROLL EFFECTS & BACK TO TOP BUTTON
   -------------------------------------------------------------------------- */
function initScrollEffects() {
  const navbar = document.querySelector('.navbar-bakery');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const navLinks = document.querySelectorAll('.nav-link-custom');

  // Find all valid sections and sort them strictly by DOM vertical offsetTop (top to bottom)
  const navSections = Array.from(navLinks)
    .map(link => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const target = document.querySelector(href);
        if (target) return { id: href.substring(1), element: target, link: link };
      }
      return null;
    })
    .filter(Boolean)
    .sort((a, b) => a.element.offsetTop - b.element.offsetTop);

  function updateActiveLink() {
    // 1. Navbar scrolled style
    if (window.scrollY > 80) {
      if (navbar) navbar.classList.add('scrolled');
      if (backToTopBtn) backToTopBtn.classList.add('visible');
    } else {
      if (navbar) navbar.classList.remove('scrolled');
      if (backToTopBtn) backToTopBtn.classList.remove('visible');
    }

    // 2. Robust Active section ScrollSpy for navbar links
    const scrollPosition = window.scrollY + 160;
    const isAtBottom = (window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 50);

    let activeNavSection = null;

    if (isAtBottom && navSections.length > 0) {
      activeNavSection = navSections[navSections.length - 1];
    } else {
      for (let i = 0; i < navSections.length; i++) {
        const sec = navSections[i];
        const top = sec.element.offsetTop;
        const nextSec = navSections[i + 1];
        const bottom = nextSec ? nextSec.element.offsetTop : document.body.offsetHeight;

        if (scrollPosition >= top && scrollPosition < bottom) {
          activeNavSection = sec;
          break;
        }
      }
    }

    if (!activeNavSection && navSections.length > 0 && window.scrollY < 200) {
      activeNavSection = navSections[0];
    }

    if (activeNavSection) {
      navLinks.forEach(link => link.classList.remove('active'));
      activeNavSection.link.classList.add('active');
    }
  }

  window.addEventListener('scroll', updateActiveLink);
  updateActiveLink(); // Run once on init

  // Smooth scroll and auto-close mobile drawer on link click
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.length > 1 && href.startsWith('#')) {
        const targetEl = document.querySelector(href);
        if (targetEl) {
          e.preventDefault();
          const navHeight = navbar ? navbar.offsetHeight : 80;
          const targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - navHeight + 5;

          window.scrollTo({
            top: Math.max(0, targetPosition),
            behavior: 'smooth'
          });

          // Highlight matching navbar link immediately
          const matchingNavLink = Array.from(navLinks).find(l => l.getAttribute('href') === href);
          if (matchingNavLink) {
            navLinks.forEach(l => l.classList.remove('active'));
            matchingNavLink.classList.add('active');
          }

          // Auto-close mobile navbar collapse drawer
          const navbarCollapse = document.getElementById('bakeryNavbar');
          if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            navbarCollapse.classList.remove('show');
            const toggler = document.querySelector('.navbar-toggler');
            if (toggler) {
              toggler.setAttribute('aria-expanded', 'false');
              toggler.classList.remove('active');
              const icon = toggler.querySelector('i');
              if (icon) icon.className = 'fa-solid fa-bars-staggered fs-2';
            }
          }
        }
      }
    });
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}
