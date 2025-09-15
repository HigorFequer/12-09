lucide.createIcons();

// JS básico do site DG (sem backend)
(function () {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Menu mobile Larii
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('[data-nav]');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.getAttribute('data-open') === 'true';
      nav.setAttribute('data-open', String(!open));
      toggle.setAttribute('aria-expanded', String(!open));
    });
  }

  // Mock de login (apenas front-end)
  const form = document.getElementById('loginForm');
  if (form) {
    const emailEl = document.getElementById('email');
    const passEl = document.getElementById('password');

    const showError = (name, msg) => {
      const el = document.querySelector(`.error[data-for="${name}"]`);
      if (el) el.textContent = msg || '';
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      showError('email', '');
      showError('password', '');

      const email = emailEl.value.trim();
      const pass = passEl.value;

      let valid = true;
      if (!email) { showError('email', 'Informe seu e-mail.'); valid = false; }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError('email', 'E-mail inválido.'); valid = false; }
      if (!pass || pass.length < 8) { showError('password', 'A senha deve ter ao menos 8 caracteres.'); valid = false; }

      if (!valid) return;

      // Credenciais de demonstração (mock local)
      if (email === 'demo@dg.com' && pass === 'SenhaForte123') {
        localStorage.setItem('dg_auth', JSON.stringify({ email, ts: Date.now() }));
        alert('Login bem-sucedido! (mock)');
        window.location.href = 'index.html';
      } else {
        showError('password', 'Credenciais inválidas (use demo@dg.com / SenhaForte123 para testar).');
      }
    });
  }

})();

// Carousel autoplay
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll(".carousel-images img");
  let currentIndex = 0;

  if (images.length > 0) {
    // mostra a primeira imagem
    showImage(currentIndex);

    function showImage(index) {
      images.forEach(img => img.classList.remove("active"));
      images[index].classList.add("active");
    }

    function nextImage() {
      currentIndex = (currentIndex + 1) % images.length;
      showImage(currentIndex);
    }

    // troca automaticamente a cada 3 segundos
    setInterval(nextImage, 3000);
  }
});

document.querySelectorAll(".external-link").forEach(link => {
  link.addEventListener("click", function (event) {
    event.preventDefault(); // impede o redirecionamento imediato
    const url = this.href;

    alert("Você está sendo redirecionado para um link externo do Linkedin.");

    // depois do alerta, abre o link
    window.open(url, "_blank");
  });
});
