function searchSite() {
  const input = document.getElementById('searchInput').value.toLowerCase();

  const pages = {
    home: 'index.html',
    about: 'about.html',
    services: 'services.html',
    projects: 'projects.html',
    contact: 'contact.html'
  };

  for (let key in pages) {
    if (input.includes(key)) {
      window.location.href = pages[key];
      return;
    }
  }

  alert('Page not found. Try: Home, About, Services, Projects, or Contact');
}