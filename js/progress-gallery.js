document.addEventListener("DOMContentLoaded", () => {
  const viewport = document.getElementById("pgViewport");
  if (!viewport) return; // กัน error ถ้า section ไม่อยู่

  const thumb = document.getElementById("pgThumb");
  const prev = document.getElementById("pgPrev");
  const next = document.getElementById("pgNext");

  if (!thumb || !prev || !next) return; // ตรวจสอบว่ามี elements ทั้งหมด

  const getMaxScroll = () =>
    viewport.scrollWidth - viewport.clientWidth;

  function updateThumb() {
    const max = getMaxScroll();
    const bar = thumb.parentElement;
    if (!bar) return;
    
    const barW = bar.clientWidth;
    const barPadding = 18; // padding left/right ของ bar
    const arrowWidth = 13; // ความกว้างของ arrow
    const arrowSpace = arrowWidth + 5; // พื้นที่สำหรับ arrow + spacing
    const availableWidth = barW - (barPadding * 2) - (arrowSpace * 2); // พื้นที่ที่ thumb เลื่อนได้ (หักพื้นที่ arrows)

    const visibleRatio = viewport.clientWidth / viewport.scrollWidth;
    const thumbW = Math.max(40, availableWidth * visibleRatio * 0.8); // ลดขนาด thumb ลง 20%
    thumb.style.width = thumbW + "px";

    const ratio = max <= 0 ? 0 : viewport.scrollLeft / max;
    const maxTranslateX = availableWidth - thumbW; // ตำแหน่งสูงสุดที่ thumb เลื่อนได้
    thumb.style.transform = `translateX(${barPadding + arrowSpace + maxTranslateX * ratio}px)`;
  }

  // Auto-scroll functionality
  let autoScrollInterval = null;
  let isAutoScrolling = true;
  let scrollDirection = 1; // 1 = right, -1 = left

  function startAutoScroll() {
    if (autoScrollInterval) clearInterval(autoScrollInterval);
    
    autoScrollInterval = setInterval(() => {
      if (!isAutoScrolling) return;
      
      const max = getMaxScroll();
      if (max <= 0) return;
      
      const currentScroll = viewport.scrollLeft;
      const scrollAmount = 2; // ความเร็วในการเลื่อน
      
      if (scrollDirection === 1) {
        // เลื่อนไปขวา
        if (currentScroll >= max) {
          scrollDirection = -1; // เปลี่ยนทิศทาง
        } else {
          viewport.scrollBy({ left: scrollAmount, behavior: "auto" });
        }
      } else {
        // เลื่อนไปซ้าย
        if (currentScroll <= 0) {
          scrollDirection = 1; // เปลี่ยนทิศทาง
        } else {
          viewport.scrollBy({ left: -scrollAmount, behavior: "auto" });
        }
      }
    }, 20); // อัปเดตทุก 20ms
  }

  // Drag to scroll functionality
  let isDragging = false;
  let startX = 0;
  let scrollLeft = 0;

  viewport.addEventListener("mousedown", (e) => {
    isDragging = true;
    isAutoScrolling = false; // หยุด auto-scroll เมื่อลาก
    viewport.style.cursor = "grabbing";
    startX = e.pageX - viewport.offsetLeft;
    scrollLeft = viewport.scrollLeft;
  });

  viewport.addEventListener("mouseleave", () => {
    isDragging = false;
    viewport.style.cursor = "grab";
    isAutoScrolling = true; // เริ่ม auto-scroll ใหม่เมื่อปล่อย
  });

  viewport.addEventListener("mouseup", () => {
    isDragging = false;
    viewport.style.cursor = "grab";
    isAutoScrolling = true; // เริ่ม auto-scroll ใหม่เมื่อปล่อย
  });

  viewport.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - viewport.offsetLeft;
    const walk = (x - startX) * 2; // ความเร็วในการลาก
    viewport.scrollLeft = scrollLeft - walk;
  });

  // Pause auto-scroll on hover
  viewport.addEventListener("mouseenter", () => {
    isAutoScrolling = false;
  });

  viewport.addEventListener("mouseleave", () => {
    isAutoScrolling = true;
  });

  prev.addEventListener("click", () => {
    isAutoScrolling = false;
    viewport.scrollBy({ left: -viewport.clientWidth * 0.8, behavior: "smooth" });
    setTimeout(() => { isAutoScrolling = true; }, 1000);
  });
  
  next.addEventListener("click", () => {
    isAutoScrolling = false;
    viewport.scrollBy({ left: viewport.clientWidth * 0.8, behavior: "smooth" });
    setTimeout(() => { isAutoScrolling = true; }, 1000);
  });

  // Drag thumb to scroll functionality
  let isDraggingThumb = false;
  let thumbStartX = 0;
  let thumbStartTranslateX = 0;
  let bar = null;
  const barPadding = 18;
  const arrowWidth = 13;
  const arrowSpace = arrowWidth + 5;

  function getThumbBarInfo() {
    bar = thumb.parentElement;
    if (!bar) return null;
    const barW = bar.clientWidth;
    const availableWidth = barW - (barPadding * 2) - (arrowSpace * 2);
    return { barW, availableWidth };
  }

  thumb.addEventListener("mousedown", (e) => {
    e.stopPropagation();
    isDraggingThumb = true;
    isAutoScrolling = false; // หยุด auto-scroll เมื่อลาก thumb
    thumb.style.cursor = "grabbing";
    
    const barInfo = getThumbBarInfo();
    if (!barInfo) return;
    
    thumbStartX = e.pageX;
    // เก็บตำแหน่ง translateX ปัจจุบันของ thumb
    const currentTransform = thumb.style.transform;
    thumbStartTranslateX = parseFloat(currentTransform.match(/translateX\(([^)]+)\)/)?.[1] || 0);
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDraggingThumb) return;
    e.preventDefault();
    
    const barInfo = getThumbBarInfo();
    if (!barInfo) return;
    
    const deltaX = e.pageX - thumbStartX;
    const max = getMaxScroll();
    if (max <= 0) return;
    
    const availableWidth = barInfo.availableWidth;
    const visibleRatio = viewport.clientWidth / viewport.scrollWidth;
    const thumbW = Math.max(40, availableWidth * visibleRatio * 0.8);
    const maxThumbTranslate = availableWidth - thumbW;
    
    // คำนวณตำแหน่ง thumb ใหม่ (หัก padding และ arrowSpace)
    const newTranslateX = thumbStartTranslateX + deltaX;
    const thumbX = newTranslateX - barPadding - arrowSpace;
    const clampedThumbX = Math.max(0, Math.min(maxThumbTranslate, thumbX));
    
    // อัปเดต thumb position
    thumb.style.transform = `translateX(${barPadding + arrowSpace + clampedThumbX}px)`;
    
    // อัปเดต viewport scroll ตามตำแหน่ง thumb
    const ratio = maxThumbTranslate > 0 ? clampedThumbX / maxThumbTranslate : 0;
    viewport.scrollLeft = ratio * max;
  });

  document.addEventListener("mouseup", () => {
    if (isDraggingThumb) {
      isDraggingThumb = false;
      thumb.style.cursor = "grab";
      isAutoScrolling = true; // เริ่ม auto-scroll ใหม่เมื่อปล่อย thumb
    }
  });

  // ตั้งค่า cursor สำหรับ thumb
  thumb.style.cursor = "grab";

  viewport.addEventListener("scroll", updateThumb);
  window.addEventListener("resize", updateThumb);
  
  // เริ่ม auto-scroll
  startAutoScroll();
  updateThumb();
  
  // ตั้งค่า cursor
  viewport.style.cursor = "grab";
});  