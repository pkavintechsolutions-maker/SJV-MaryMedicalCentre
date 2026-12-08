if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const formatCount = new Intl.NumberFormat('en-IN');
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (entry.target.hasAttribute('data-reveal')) entry.target.classList.add('reveal-in');
      const counters = entry.target.querySelectorAll('[data-patient-count]');
      if (counters.length) {
        const start = performance.now();
        const animate = (now) => {
          const progress = Math.min((now - start) / 1000, 1);
          for (const counter of counters) {
            const value = Math.round(Number(counter.dataset.patientCount) * progress);
            counter.textContent = formatCount.format(value);
          }
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      }
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.18 });

  for (const section of document.querySelectorAll('[data-reveal], .patient-stats')) observer.observe(section);
}
