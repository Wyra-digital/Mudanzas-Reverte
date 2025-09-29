// composables/useScrollControl.js
import { ref, onMounted, onUnmounted } from 'vue';

// Estado singleton
const isVisible = ref(true);
let scrollListener = null;
let ticking = false;

// Throttle function optimizada para evitar redistribuciones
function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
}

export function useScrollControl() {
  let lastScroll = 0;

  const handleScroll = () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        // Usar window.scrollY en lugar de pageYOffset para mejor rendimiento
        const currentScroll = window.scrollY || 0;
        
        // Solo actualizar si hay cambio significativo (más de 5px)
        if (Math.abs(currentScroll - lastScroll) > 5) {
          if (currentScroll > lastScroll && currentScroll > 64) {
            isVisible.value = false;
          } else {
            isVisible.value = true;
          }
          lastScroll = currentScroll;
        }
        
        ticking = false;
      });
      ticking = true;
    }
  };

  // Throttled version del handler con mejor rendimiento
  const throttledHandleScroll = throttle(handleScroll, 16); // ~60fps

  onMounted(() => {
    if (typeof window !== 'undefined' && !scrollListener) {
      scrollListener = throttledHandleScroll;
      // Usar passive: true para mejor rendimiento
      window.addEventListener('scroll', scrollListener, { passive: true });
    }
  });

  onUnmounted(() => {
    if (typeof window !== 'undefined' && scrollListener) {
      window.removeEventListener('scroll', scrollListener);
      scrollListener = null;
    }
  });

  return { isVisible };
}