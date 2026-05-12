// Counter Animation للـ Stats
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const isPlus = target.includes('+');
  const isM = target.includes('M');
  
  const numTarget = parseInt(target.replace(/[+M]/g, ''));
  const increment = numTarget / (duration / 16); 
  
  const updateCounter = () => {
    start += increment;
    if (start < numTarget) {
      let displayValue = Math.floor(start);
      if (isM) displayValue = displayValue + 'M';
      if (isPlus) displayValue = displayValue + '+';
      element.textContent = displayValue;
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target; 
    }
  };
  
  updateCounter();
}

const observerOptions = {
  threshold: 0.5,
  rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNumbers = entry.target.querySelectorAll('.stat-number');
      statNumbers.forEach(stat => {
        const finalValue = stat.textContent;
        stat.textContent = '0';
        animateCounter(stat, finalValue);
      });
      observer.unobserve(entry.target); 
    }
  });
}, observerOptions);

const statsSection = document.querySelector('.travelers-point');
if (statsSection) {
  observer.observe(statsSection);
}

