// Smooth Scroll for Navigation
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Example: Alert on clicking project
document.querySelectorAll('.project').forEach(card => {
  card.addEventListener('click', () => {
    alert("This project link can open demo or GitHub repo!");
  });
});