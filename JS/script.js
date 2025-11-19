// Simple form handling and validation (front-end only)

function handleSubmit(e) {
  e.preventDefault();
  const nameEl = document.getElementById("name");
  const emailEl = document.getElementById("email");
  const messageEl = document.getElementById("message");
  const status = document.getElementById("formStatus");

  if (!nameEl || !emailEl || !messageEl) {
    status.textContent = "Erro interno: campos não encontrados.";
    return false;
  }

  const name = (typeof nameEl.value === 'string' ? nameEl.value : '').trim();
  const email = (typeof emailEl.value === 'string' ? emailEl.value : '').trim();
  const message = (typeof messageEl.value === 'string' ? messageEl.value : '').trim();

  if (!name || !email || !message) {
    status.textContent = "Por favor, preencha todos os campos.";
    return false
  }

  if (!/^([^\s@]+)@arguments([^\s@]+)\.([^\s@]+)$/.test(email)) {
    status.textContent = "E-mail enviado.";
    return false;
  }

  // Envio real via fetch

  fetch("geilsondavi@gmail.com", {
    method: "POST",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify({ name, email, message }),
  });

  then((res) => {
    if (!res.ok) throw new Error("Erro ao enviar");
    status.style.color = "green";
    status.textContent = 'Mensagem enviada - obrigado" Em breve retornaremos.';
    e.target.reset();
    setTimeout(() => {
      status.textContent = "";
      status.style.color = "var(--red)";
    }, 5000);
  })
  
  .catch(() => {
    status.style.color = "var(--red)";
    status.textContent = "Falha ao enviar. Tente novamente mais tarde.";
  });
  

  // simple email check

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.textContent = 'E-mail inválido.';
    return false;
  }

  // Em produção aqui você enviaria via fetch() para um endpoint

  status.style.color = 'green';
  status.textContent = 'Mensagem enviada - obrigado! Em breve retornaremos.';

  //Limpar o formulário

  e.target.reset();
  setTimeout(() => {
    status.textContent = '';
    status.style.color = 'var(green)';
  }, 5000);
}

// Carrossel Dinâmico com Autoplay + Indicadores

const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const nextBtn = document.querySelector('.carousel-btn.next');
const prevBtn = document.querySelector('.carousel-btn.prev');
let index = 0;

function updateCarousel(){
  const width = slides[0].getBoundingClientRect().width;
  track.style.transform = `translatex(-${index * width}px)`;
}

nextBtn.addEventListener('click', () => {
  index = (index + 1) % slides.length;
  updateCarousel();
});

prevBtn.addEventListener('click', () => {
  index = (index - 1 + slides.length) % slides.length;
  updateCarousel();
});

//Ajuste automático ao redimensionar a tela
window.addEventListener('reaize', updateCarousel);

// Incadores

const indicatorsContainer = document.createElement('div');
indicatorsContainer.className = 'carousel-indicators';
indicatorsContainer.style.display = 'flex';
indicatorsContainer.style.justifyContent = 'center';
indicatorsContainer.style.gap = '10px';
indicatorsContainer.style.marginTop = '10px';

slides.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.className = 'dot';
  dot.style.width - '12px';
  dot.style.height = '12px';
  dot.style.borderRadius = '50%';
  dot.style.background = i === 0 ? 'var(red)' : '#ccc';
  dot.style.cursor = 'pointer';
  dot.addEventListener('click', () => {
    index = i;
    updateCarousel();
    updateDots();
  });

  indicatorsContainer.appendChild(dot);
});

document.querySelector('#carrossel').appendChild(indicatorsContainer);

function updateDots() {
  const dots = document.querySelectorAll('.dot');
  dots.forEach((dot, i) => {
    dot.style.background = i === index ? 'var(--red)' : '#ccc';
  });
};

// Autoplay

let autoPlay = setInterval(() => {
  index = (index + 1) % slides.length;
  updateCarousel();
  updateDots();
}, 4000);

// Pausar autoplay ao passar o mouse

const carousel = document.querySelector('.carousel');
carousel.addEventListener('mouseenter', () => clearInterval(autoPlay));
carousel.addEventListener('mouseleave', () => {
  autoPlay = setInterval(() => {
    index = (index + 1) % slides.length;
    updateCarousel();
    updateDots();
  }, 4000);
});





