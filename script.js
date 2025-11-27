document.addEventListener('DOMContentLoaded', function() {
  const navbarToggle = document.querySelector('.navbar-toggle');
  const navbarMenu = document.querySelector('.navbar-menu');
  
  navbarToggle.addEventListener('click', function() {
    navbarToggle.classList.toggle('active');
    navbarMenu.classList.toggle('active');
  });
  
  // Close menu when clicking on a link
  const menuLinks = document.querySelectorAll('.navbar-menu ul li a');
  menuLinks.forEach(link => {
    link.addEventListener('click', function() {
      navbarToggle.classList.remove('active');
      navbarMenu.classList.remove('active');
    });
  });
});

// Add scroll effect to navbar
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.padding = '10px 0';
    navbar.style.backgroundColor = 'rgba(26, 42, 74, 0.98)';
  } else {
    navbar.style.padding = '15px 0';
    navbar.style.backgroundColor = 'rgba(26, 42, 74, 0.95)';
  }
});