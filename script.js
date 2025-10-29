// Contact form alert
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  alert('Thank you for your message! Sami will contact you soon.');
  e.target.reset();
});

// Project click to show info
const projects = document.querySelectorAll('.project-item');
projects.forEach(project => {
  project.addEventListener('click', () => {
    alert(project.getAttribute('data-info'));
  });
});
