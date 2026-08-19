// js/slider.js
document.addEventListener("DOMContentLoaded", () => {
    // Tenant Slider
    const tenantTrack = document.querySelector(".slider-track");
    const tenantDots = document.querySelectorAll(".dot");
    const tenantSlides = document.querySelectorAll(".slide");
    const tenantRightArrow = document.querySelector(".slider-arrow.right");
    const tenantLeftArrow = document.querySelector(".slider-arrow.left");
    
    if (tenantTrack && tenantSlides.length > 0) {
      let tenantIndex = 0;
      let tenantAutoScrollInterval = null;
      const AUTO_SCROLL_DELAY = 4000; // 4 seconds
  
      function updateTenantSlide() {
        tenantTrack.style.transform = `translateX(-${tenantIndex * 100}%)`;
        tenantDots.forEach(d => d.classList.remove("active"));
        if (tenantDots[tenantIndex]) {
          tenantDots[tenantIndex].classList.add("active");
        }
      }

      function nextTenantSlide() {
        tenantIndex = (tenantIndex + 1) % tenantSlides.length;
        updateTenantSlide();
      }

      function startTenantAutoScroll() {
        stopTenantAutoScroll();
        tenantAutoScrollInterval = setInterval(nextTenantSlide, AUTO_SCROLL_DELAY);
      }

      function stopTenantAutoScroll() {
        if (tenantAutoScrollInterval) {
          clearInterval(tenantAutoScrollInterval);
          tenantAutoScrollInterval = null;
        }
      }

      function pauseTenantAutoScroll() {
        stopTenantAutoScroll();
        // Resume auto-scroll after 6 seconds of inactivity
        setTimeout(startTenantAutoScroll, 6000);
      }

      // Start auto-scroll
      startTenantAutoScroll();
  
      if (tenantRightArrow) {
        tenantRightArrow.onclick = () => {
          tenantIndex = (tenantIndex + 1) % tenantSlides.length;
          updateTenantSlide();
          pauseTenantAutoScroll();
        };
      }
  
      if (tenantLeftArrow) {
        tenantLeftArrow.onclick = () => {
          tenantIndex = (tenantIndex - 1 + tenantSlides.length) % tenantSlides.length;
          updateTenantSlide();
          pauseTenantAutoScroll();
        };
      }
  
      tenantDots.forEach((dot, i) => {
        dot.onclick = () => {
          tenantIndex = i;
          updateTenantSlide();
          pauseTenantAutoScroll();
        };
      });

      // Pause auto-scroll when hovering over slider
      const tenantSlider = document.querySelector(".tenant-slider");
      if (tenantSlider) {
        tenantSlider.addEventListener("mouseenter", stopTenantAutoScroll);
        tenantSlider.addEventListener("mouseleave", startTenantAutoScroll);
      }
    }

    // Floor Slider
    const floorSlider = document.querySelector(".floor-slider");
    const floorTrack = document.querySelector(".floor-slider-track");
    const floorDots = document.querySelectorAll(".floor-dot");
    const floorSlides = document.querySelectorAll(".floor-slide");
    const floorRightArrow = floorSlider ? floorSlider.querySelector(".slider-arrow.right") : null;
    const floorLeftArrow = floorSlider ? floorSlider.querySelector(".slider-arrow.left") : null;
    
    if (floorTrack && floorSlides.length > 0) {
      let floorIndex = 0;
      let floorAutoScrollInterval = null;
      const FLOOR_AUTO_SCROLL_DELAY = 5000; // 5 seconds

      function updateFloorSlide() {
        floorTrack.style.transform = `translateX(-${floorIndex * 100}%)`;
        floorDots.forEach(d => d.classList.remove("active"));
        if (floorDots[floorIndex]) {
          floorDots[floorIndex].classList.add("active");
        }
      }

      function nextFloorSlide() {
        floorIndex = (floorIndex + 1) % floorSlides.length;
        updateFloorSlide();
      }

      function startFloorAutoScroll() {
        stopFloorAutoScroll();
        floorAutoScrollInterval = setInterval(nextFloorSlide, FLOOR_AUTO_SCROLL_DELAY);
      }

      function stopFloorAutoScroll() {
        if (floorAutoScrollInterval) {
          clearInterval(floorAutoScrollInterval);
          floorAutoScrollInterval = null;
        }
      }

      function pauseFloorAutoScroll() {
        stopFloorAutoScroll();
        // Resume auto-scroll after 8 seconds of inactivity
        setTimeout(startFloorAutoScroll, 8000);
      }

      // Initialize to show first slide
      updateFloorSlide();

      // Start auto-scroll
      startFloorAutoScroll();
  
      if (floorRightArrow) {
        floorRightArrow.onclick = () => {
          floorIndex = (floorIndex + 1) % floorSlides.length;
          updateFloorSlide();
          pauseFloorAutoScroll();
        };
      }
  
      if (floorLeftArrow) {
        floorLeftArrow.onclick = () => {
          floorIndex = (floorIndex - 1 + floorSlides.length) % floorSlides.length;
          updateFloorSlide();
          pauseFloorAutoScroll();
        };
      }
  
      floorDots.forEach((dot, i) => {
        dot.onclick = () => {
          floorIndex = i;
          updateFloorSlide();
          pauseFloorAutoScroll();
        };
      });

      // Pause auto-scroll when hovering over slider
      if (floorSlider) {
        floorSlider.addEventListener("mouseenter", stopFloorAutoScroll);
        floorSlider.addEventListener("mouseleave", startFloorAutoScroll);
      }
    }

    // Plans & Rates Slider (Touch/Swipe only, no auto-scroll)
    const plansSlider = document.querySelector(".plans-rates__slider");
    const plansViewport = document.querySelector(".plans-rates__viewport");
    const plansTrack = document.querySelector(".plans-rates__track");
    const plansDots = document.querySelectorAll(".plans-dot");
    const plansCards = plansTrack ? plansTrack.querySelectorAll(".plan-card") : [];
    
    if (plansTrack && plansCards.length > 0 && plansViewport) {
      let plansIndex = 0;
      let startX = 0;
      let currentX = 0;
      let isDragging = false;
      const slideWidth = 100 / plansCards.length;

      function updatePlansSlide() {
        plansTrack.style.transform = `translateX(-${plansIndex * slideWidth}%)`;
        plansDots.forEach(d => d.classList.remove("active"));
        if (plansDots[plansIndex]) {
          plansDots[plansIndex].classList.add("active");
        }
      }

      function goToSlide(index) {
        if (index >= 0 && index < plansCards.length) {
          plansIndex = index;
          updatePlansSlide();
        }
      }

      // Initialize
      updatePlansSlide();

      // Touch events
      plansViewport.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
        plansTrack.style.transition = 'none';
      });

      plansViewport.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        currentX = e.touches[0].clientX;
        const diffX = startX - currentX;
        const currentTranslate = -plansIndex * slideWidth;
        const newTranslate = currentTranslate + (diffX / plansViewport.offsetWidth) * 100;
        plansTrack.style.transform = `translateX(-${Math.max(0, Math.min(newTranslate, slideWidth * (plansCards.length - 1)))})%`;
      });

      plansViewport.addEventListener('touchend', () => {
        if (!isDragging) return;
        isDragging = false;
        plansTrack.style.transition = 'transform 0.5s ease';
        
        const diffX = startX - currentX;
        const threshold = plansViewport.offsetWidth * 0.2; // 20% threshold

        if (Math.abs(diffX) > threshold) {
          if (diffX > 0 && plansIndex < plansCards.length - 1) {
            goToSlide(plansIndex + 1);
          } else if (diffX < 0 && plansIndex > 0) {
            goToSlide(plansIndex - 1);
          } else {
            updatePlansSlide();
          }
        } else {
          updatePlansSlide();
        }
      });

      // Mouse events for desktop drag
      let mouseStartX = 0;
      let mouseCurrentX = 0;
      let isMouseDragging = false;

      plansViewport.addEventListener('mousedown', (e) => {
        mouseStartX = e.clientX;
        isMouseDragging = true;
        plansTrack.style.transition = 'none';
        plansViewport.style.cursor = 'grabbing';
      });

      plansViewport.addEventListener('mousemove', (e) => {
        if (!isMouseDragging) return;
        mouseCurrentX = e.clientX;
        const diffX = mouseStartX - mouseCurrentX;
        const currentTranslate = -plansIndex * slideWidth;
        const newTranslate = currentTranslate + (diffX / plansViewport.offsetWidth) * 100;
        plansTrack.style.transform = `translateX(-${Math.max(0, Math.min(newTranslate, slideWidth * (plansCards.length - 1)))})%`;
      });

      plansViewport.addEventListener('mouseup', () => {
        if (!isMouseDragging) return;
        isMouseDragging = false;
        plansTrack.style.transition = 'transform 0.5s ease';
        plansViewport.style.cursor = 'grab';
        
        const diffX = mouseStartX - mouseCurrentX;
        const threshold = plansViewport.offsetWidth * 0.2;

        if (Math.abs(diffX) > threshold) {
          if (diffX > 0 && plansIndex < plansCards.length - 1) {
            goToSlide(plansIndex + 1);
          } else if (diffX < 0 && plansIndex > 0) {
            goToSlide(plansIndex - 1);
          } else {
            updatePlansSlide();
          }
        } else {
          updatePlansSlide();
        }
      });

      plansViewport.addEventListener('mouseleave', () => {
        if (isMouseDragging) {
          isMouseDragging = false;
          plansTrack.style.transition = 'transform 0.5s ease';
          plansViewport.style.cursor = 'grab';
          updatePlansSlide();
        }
      });

      // Dots navigation
      plansDots.forEach((dot, i) => {
        dot.onclick = () => {
          goToSlide(i);
        };
      });
    }
  });  

// Construction Progress Slider
