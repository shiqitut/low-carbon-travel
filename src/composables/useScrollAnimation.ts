import { ref, onMounted, onUnmounted, watch } from 'vue';

export function useScrollAnimation() {
  const isVisible = ref(false);
  let observer: IntersectionObserver | null = null;

  const options = {
    root: null, // 使用视口作为根元素
    rootMargin: '0px',
    threshold: 0.1 // 元素10%进入视口时触发
  };

  const handleIntersection = (entries: IntersectionObserverEntry[]) => {
    const [entry] = entries;
    if (entry && entry.isIntersecting) {
      isVisible.value = true;
      if (observer) {
        observer.unobserve(entry.target);
      }
    }
  };

  const observeElement = (element: HTMLElement | null) => {
    if (!element) return;

    if (window.IntersectionObserver) {
      observer = new IntersectionObserver(handleIntersection, options);
      observer.observe(element);
    } else {
      // 浏览器不支持IntersectionObserver时，直接显示
      isVisible.value = true;
    }
  };

  onUnmounted(() => {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  });

  return {
    isVisible,
    observeElement
  };
}
