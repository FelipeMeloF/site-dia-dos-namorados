// ==========================================
// 1. SISTEMA DE PARTÍCULAS (Canvas)
// ==========================================
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
const maxParticles = 60;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
  constructor() {
    this.reset();
    this.y = Math.random() * canvas.height; // Começar espalhado
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height + 20;
    this.size = Math.random() * 12 + 6;
    this.speedY = -(Math.random() * 1.5 + 0.5);
    this.speedX = Math.random() * 1 - 0.5;
    this.opacity = Math.random() * 0.6 + 0.2;
    this.type = Math.random() > 0.5 ? 'heart' : 'petal';
    this.angle = Math.random() * Math.PI * 2;
    this.spin = Math.random() * 0.02 - 0.01;
  }

  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.angle += this.spin;

    // Sway horizontal suave
    this.speedX += Math.sin(this.y / 30) * 0.02;

    // Se sair da tela, reseta
    if (this.y < -20 || this.x < -20 || this.x > canvas.width + 20) {
      this.reset();
    }
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);

    if (this.type === 'heart') {
      // Desenhar Coração
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-this.size / 2, -this.size / 2, -this.size, this.size / 3, 0, this.size);
      ctx.bezierCurveTo(this.size, this.size / 3, this.size / 2, -this.size / 2, 0, 0);
      ctx.fillStyle = `rgba(230, 57, 70, ${this.opacity})`;
      ctx.fill();
    } else {
      // Desenhar Pétala de Rosa Bebê
      ctx.beginPath();
      ctx.ellipse(0, 0, this.size, this.size * 0.6, 0, 0, 2 * Math.PI);
      ctx.fillStyle = `rgba(248, 215, 232, ${this.opacity})`;
      ctx.fill();
      
      // Detalhe interno
      ctx.beginPath();
      ctx.ellipse(-this.size * 0.1, 0, this.size * 0.6, this.size * 0.3, 0, 0, 2 * Math.PI);
      ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity * 0.4})`;
      ctx.fill();
    }

    ctx.restore();
  }
}

// Inicializar partículas
for (let i = 0; i < maxParticles; i++) {
  particles.push(new Particle());
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();


// ==========================================
// 2. MÚSICA DE FUNDO — Mirrors (Justin Timberlake)
//    YouTube IFrame API (player oculto).
// ==========================================
const musicBtn = document.getElementById('music-toggle-btn');
const musicStatus = musicBtn.querySelector('.music-status');

let ytPlayer     = null;
let ytReady      = false;
let isPlaying    = false;
let pendingPlay  = false;

// Injeta a API do YouTube IFrame de forma assíncrona
(function loadYTAPI() {
  const tag = document.createElement('script');
  tag.src   = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(tag);
})();

// Chamado automaticamente pela API quando carregada
window.onYouTubeIframeAPIReady = function () {
  ytPlayer = new YT.Player('yt-hidden-player', {
    videoId: '5X-d3pxJWQc',   // Rock With You — Michael Jackson
    playerVars: {
      autoplay:        0,
      loop:            1,
      playlist:        'ZFlpVBFSEis',
      controls:        0,
      disablekb:       1,
      rel:             0,
      modestbranding:  1,
      iv_load_policy:  3,
      fs:              0,
    },
    events: {
      onReady: function (e) {
        ytReady = true;
        e.target.setVolume(75);
        if (pendingPlay) {
          e.target.playVideo();
          setPlayingState(true);
          pendingPlay = false;
        }
      },
      onStateChange: function (e) {
        // Loop manual (caso o loop nativo falhe)
        if (e.data === YT.PlayerState.ENDED) {
          ytPlayer.seekTo(0);
          ytPlayer.playVideo();
        }
      }
    }
  });
};

function setPlayingState(playing) {
  isPlaying = playing;
  musicBtn.classList.toggle('playing', playing);
  musicStatus.textContent = playing ? '🎵 Rock With You' : 'Tocar Música';
}

function startMusic() {
  if (ytReady && ytPlayer) {
    ytPlayer.playVideo();
    setPlayingState(true);
  } else {
    pendingPlay = true; // toca assim que o player estiver pronto
  }
}

function stopMusic() {
  if (ytPlayer) ytPlayer.pauseVideo();
  setPlayingState(false);
}

// Inicia no primeiro clique do usuário na página
let hasInteracted = false;
document.addEventListener('click', () => {
  if (!hasInteracted) {
    hasInteracted = true;
    startMusic();
  }
}, { once: true });

musicBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  isPlaying ? stopMusic() : startMusic();
});

});


// ==========================================
// 3. CONTADOR PROGRESSIVO (Desde 19/12/2023)
// ==========================================
const startDate = new Date('2023-12-19T20:00:00');

function updateLoveCounter() {
  const now = new Date();
  
  // Anos, Meses e Dias Calendários precisos
  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth();
  let days = now.getDate() - startDate.getDate();
  
  if (days < 0) {
    // Pega o último dia do mês anterior
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
    months--;
  }
  
  if (months < 0) {
    months += 12;
    years--;
  }
  
  // Horas, Minutos e Segundos
  let hours = now.getHours() - startDate.getHours();
  let minutes = now.getMinutes() - startDate.getMinutes();
  let seconds = now.getSeconds() - startDate.getSeconds();
  
  if (seconds < 0) {
    seconds += 60;
    minutes--;
  }
  if (minutes < 0) {
    minutes += 60;
    hours--;
  }
  if (hours < 0) {
    hours += 24;
    days--;
    // Se reduzir dias, re-calcula empréstimo de mês
    if (days < 0) {
      const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      days += prevMonth.getDate();
      months--;
      if (months < 0) {
        months += 12;
        years--;
      }
    }
  }

  document.getElementById('years-val').textContent = String(years).padStart(2, '0');
  document.getElementById('months-val').textContent = String(months).padStart(2, '0');
  document.getElementById('days-val').textContent = String(days).padStart(2, '0');
  document.getElementById('hours-val').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes-val').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds-val').textContent = String(seconds).padStart(2, '0');
}
setInterval(updateLoveCounter, 1000);
updateLoveCounter();


// ==========================================
// 4. TIMELINE & INTERAÇÕES PERSONALIZADAS
// ==========================================

// Kebab Reveal
const revealKebabBtn = document.getElementById('reveal-kebab-secret-btn');
const kebabSecret = document.getElementById('kebab-secret');

revealKebabBtn.addEventListener('click', () => {
  if (kebabSecret.classList.contains('hidden')) {
    kebabSecret.classList.remove('hidden');
    revealKebabBtn.textContent = "Ocultar Segredo 🤫";
  } else {
    kebabSecret.classList.add('hidden');
    revealKebabBtn.textContent = "Revele o Segredo de Lyly 🤫";
  }
});

// Animação de Chuva na Proposta de Namoro (Canvas Local)
const rainContainer = document.getElementById('rain-canvas-container');
const rainCanvas = document.createElement('canvas');
rainContainer.appendChild(rainCanvas);
const rainCtx = rainCanvas.getContext('2d');

let rainDrops = [];

function resizeRainCanvas() {
  rainCanvas.width = rainContainer.clientWidth;
  rainCanvas.height = rainContainer.clientHeight;
}

window.addEventListener('resize', resizeRainCanvas);
// Observador para redimensionar no momento que o elemento for renderizado
const resizeObserver = new ResizeObserver(() => resizeRainCanvas());
resizeObserver.observe(rainContainer);

class RainDrop {
  constructor() {
    this.reset();
    this.y = Math.random() * rainCanvas.height;
  }
  reset() {
    this.x = Math.random() * rainCanvas.width;
    this.y = -20;
    this.length = Math.random() * 15 + 10;
    this.speed = Math.random() * 8 + 4;
    this.opacity = Math.random() * 0.4 + 0.1;
  }
  update() {
    this.y += this.speed;
    if (this.y > rainCanvas.height) {
      this.reset();
    }
  }
  draw() {
    rainCtx.beginPath();
    rainCtx.moveTo(this.x, this.y);
    rainCtx.lineTo(this.x, this.y + this.length);
    rainCtx.strokeStyle = `rgba(230, 240, 255, ${this.opacity})`;
    rainCtx.lineWidth = 1.5;
    rainCtx.stroke();
  }
}

// Inicializar chuva
for (let i = 0; i < 40; i++) {
  rainDrops.push(new RainDrop());
}

function animateRain() {
  rainCtx.clearRect(0, 0, rainCanvas.width, rainCanvas.height);
  rainDrops.forEach(d => {
    d.update();
    d.draw();
  });
  requestAnimationFrame(animateRain);
}
animateRain();


// ==========================================
// 5. DATAS IMPORTANTES (Memórias Editáveis & LocalStorage)
// ==========================================
const defaultMemories = [
  { id: 'def-1', date: '2023-11-04', title: 'Primeiro Encontro', desc: 'No Food Park de Cabo Branco, com direito ao kebab vilão, caminhada na areia, rosa de papel e o primeiro beijo!' },
  { id: 'def-2', date: '2023-12-19', title: 'Início do Namoro', desc: 'No Restaurante Tartarugas em Tambaú. Um dia chuvoso transformado em romance com bombom e flor de papel.' },
  { id: 'def-3', date: '2024-06-15', title: 'Primeira Viagem Juntos', desc: 'Fomos conhecer Pipa (RN). Dias incríveis de praias, golfinhos, cumplicidade e muito amor.' },
  { id: 'def-4', date: 'Todo dia 19', title: 'Aniversário de Namoro', desc: 'Celebrado mensalmente com muito carinho para renovar nossa promessa de amor.' },
  { id: 'def-5', date: '2026-07-10', title: 'Viagem para o Maranhão', desc: 'Nossa grande aventura futura planejada para ver os Lençóis e colecionar mais memórias!' }
];

let memories = [];

function loadMemories() {
  const stored = localStorage.getItem('lyly_arnaldo_memories');
  if (stored) {
    memories = JSON.parse(stored);
  } else {
    memories = [...defaultMemories];
    saveMemories();
  }
  renderMemories();
}

function saveMemories() {
  localStorage.setItem('lyly_arnaldo_memories', JSON.stringify(memories));
}

function formatDate(dateStr) {
  if (dateStr.includes('-')) {
    const parts = dateStr.split('-');
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }
  return dateStr; // Caso seja "Todo dia 19"
}

function renderMemories() {
  const grid = document.getElementById('memories-grid');
  grid.innerHTML = '';

  // Ordenar memórias por data (as que são datas válidas primeiro)
  const sorted = [...memories].sort((a, b) => {
    if (a.date.includes('-') && b.date.includes('-')) {
      return new Date(a.date) - new Date(b.date);
    }
    return 0; // Mantém strings especiais sem reordenar
  });

  sorted.forEach(m => {
    const card = document.createElement('div');
    card.className = 'memory-card reveal active';
    card.innerHTML = `
      <div class="memory-card-header">
        <span class="memory-card-date">${formatDate(m.date)}</span>
        <button class="memory-delete-btn" data-id="${m.id}" aria-label="Excluir">&times;</button>
      </div>
      <h3 class="memory-card-title">${m.title}</h3>
      <p class="memory-card-desc">${m.desc}</p>
    `;
    
    // Evento de deletar
    card.querySelector('.memory-delete-btn').addEventListener('click', (e) => {
      const id = e.target.getAttribute('data-id');
      deleteMemory(id);
    });

    grid.appendChild(card);
  });
}

function deleteMemory(id) {
  memories = memories.filter(m => m.id !== id);
  saveMemories();
  renderMemories();
}

// Handler do Formulário
const memoryForm = document.getElementById('add-memory-form');
memoryForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const dateInput = document.getElementById('memory-date').value;
  const titleInput = document.getElementById('memory-title').value;
  const descInput = document.getElementById('memory-desc').value;

  const newMemory = {
    id: 'custom-' + Date.now(),
    date: dateInput,
    title: titleInput,
    desc: descInput
  };

  memories.push(newMemory);
  saveMemories();
  renderMemories();

  memoryForm.reset();
});

// Carregar ao iniciar
loadMemories();


// ==========================================
// 6. GALERIA PINTEREST COM LIGHTBOX MODAL
// ==========================================
const galleryItems = document.querySelectorAll('.gallery-item');
const modal = document.getElementById('gallery-modal');
const modalImg = document.getElementById('modal-img');
const captionText = document.getElementById('modal-caption');
const closeModalBtn = document.querySelector('.close-modal');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

let currentGalleryIndex = 0;
const galleryImages = [
  { src: 'assets/couple_pipa.jpg', caption: 'Água de Coco em Pipa 🥥' },
  { src: 'assets/media__1781053695269.jpg', caption: 'Nosso Desenho Lindo ❤️' },
  { src: 'assets/media__1781053695510.jpg', caption: 'Cinema e Sorrisos 🎬' },
  { src: 'assets/media__1781053695589.jpg', caption: 'Tarde Ensolarada Juntos ☀️' }
];

galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const idx = parseInt(item.getAttribute('data-index'));
    openLightbox(idx);
  });
});

function openLightbox(index) {
  currentGalleryIndex = index;
  modal.style.display = "flex";
  updateLightboxContent();
}

function updateLightboxContent() {
  modalImg.src = galleryImages[currentGalleryIndex].src;
  captionText.textContent = galleryImages[currentGalleryIndex].caption;
}

closeModalBtn.addEventListener('click', () => {
  modal.style.display = "none";
});

modal.addEventListener('click', (e) => {
  if (e.target === modal || e.target === modal.querySelector('.modal-content-wrapper')) {
    modal.style.display = "none";
  }
});

prevBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
  updateLightboxContent();
});

nextBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
  updateLightboxContent();
});

// Suporte a teclado no lightbox
document.addEventListener('keydown', (e) => {
  if (modal.style.display === "flex") {
    if (e.key === "ArrowLeft") {
      currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
      updateLightboxContent();
    } else if (e.key === "ArrowRight") {
      currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
      updateLightboxContent();
    } else if (e.key === "Escape") {
      modal.style.display = "none";
    }
  }
});


// ==========================================
// 7. 20 MOTIVOS (FLIP CARDS)
// ==========================================
const flipCards = document.querySelectorAll('.flip-card');

flipCards.forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
  });
});


// ==========================================
// 8. CARTA DE AMOR (ENVELOPE FISICO)
// ==========================================
const envelope = document.querySelector('.envelope');
const waxSeal = document.getElementById('open-envelope-btn');

waxSeal.addEventListener('click', (e) => {
  e.stopPropagation();
  envelope.classList.add('open');
});

// Clicar no envelope quando aberto para fechar
envelope.addEventListener('click', () => {
  if (envelope.classList.contains('open')) {
    envelope.classList.remove('open');
  }
});


// ==========================================
// 9. MAPA DA NOSSA HISTÓRIA (SVG Interativo)
// ==========================================
const pins = {
  'pin-cabobranco': {
    title: 'Praia de Cabo Branco 📍',
    desc: 'Onde tudo se selou. Caminhamos na praia após o kebab, Arnaldo comprou a primeira rosa de papel para Lyly e aconteceu o primeiro beijo inesquecível!'
  },
  'pin-tambau': {
    title: 'Tambaú — Restaurante Tartarugas 🐢',
    desc: 'O local do nosso romântico pedido de namoro em um dia chuvoso. Uma flor de papel com um bombom dentro que mudou nossas vidas para sempre.'
  },
  'pin-pipa': {
    title: 'Praia de Pipa (RN) 🐬',
    desc: 'Nossa primeira viagem oficial juntos. Golfinhos nadando ao nosso lado, pôr do sol nas falésias e noites românticas no centrinho.'
  },
  'pin-maranhao': {
    title: 'Viagem para o Maranhão ✈️',
    desc: 'Nossa próxima grande e ansiosa aventura. Caminhar nas areias dos Lençóis Maranhenses e registrar mais um capítulo lindo no nosso livro.'
  }
};

const tooltip = document.getElementById('map-tooltip');

Object.keys(pins).forEach(pinId => {
  const pinEl = document.getElementById(pinId);
  if (pinEl) {
    pinEl.addEventListener('click', () => {
      tooltip.style.opacity = 0;
      setTimeout(() => {
        tooltip.innerHTML = `
          <h4>${pins[pinId].title}</h4>
          <p>${pins[pinId].desc}</p>
        `;
        tooltip.style.opacity = 1;
      }, 200);
    });
  }
});


// ==========================================
// 10. QUIZ INTERATIVO
// ==========================================
const quizData = [
  {
    q: "Qual a comida favorita da Lyandra?",
    options: ["Kebab", "Acarajé", "Pizza", "Hambúrguer"],
    correct: 1,
    emoji: "🍤",
    msg: "Isso aí! O acarajé é a paixão de Lyly!"
  },
  {
    q: "Qual a cor favorita da Lyandra?",
    options: ["Rosa", "Vermelho", "Branco", "Azul"],
    correct: 2,
    emoji: "🤍",
    msg: "Certíssimo! Branco é a cor que ela mais ama!"
  },
  {
    q: "Para onde Lyandra quer viajar?",
    options: ["Paris", "Maranhão", "Orlando", "Todos os lugares possíveis"],
    correct: 3,
    emoji: "✈️",
    msg: "Exato! O mundo é pequeno demais para o desejo de viagem de Lyly!"
  },
  {
    q: "Qual o maior medo da Lyandra?",
    options: ["Baratas", "Altura", "Ser abduzida 👽", "Escuro"],
    correct: 2,
    emoji: "🛸",
    msg: "Acredite se quiser, ela morre de medo de ser abduzida por alienígenas!"
  }
];

let currentQuizIndex = 0;
let quizScore = 0;

const quizQuestionText = document.getElementById('quiz-question-text');
const quizOptionsContainer = document.getElementById('quiz-options-container');
const quizFeedbackBox = document.getElementById('quiz-feedback-box');
const feedbackEmoji = document.getElementById('feedback-emoji');
const feedbackText = document.getElementById('feedback-text');
const quizNextBtn = document.getElementById('quiz-next-btn');
const quizBox = document.getElementById('quiz-box');
const quizResultBox = document.getElementById('quiz-result-box');
const quizCurrentQ = document.getElementById('quiz-current-q');
const quizProgressBar = document.getElementById('quiz-progress-bar');

function initQuiz() {
  currentQuizIndex = 0;
  quizScore = 0;
  quizBox.classList.remove('hidden');
  quizResultBox.classList.add('hidden');
  loadQuestion();
}

function loadQuestion() {
  quizFeedbackBox.classList.add('hidden');
  const currentQ = quizData[currentQuizIndex];
  
  // Atualizar info e progresso
  quizCurrentQ.textContent = currentQuizIndex + 1;
  quizProgressBar.style.width = `${((currentQuizIndex + 1) / quizData.length) * 100}%`;
  
  quizQuestionText.textContent = currentQ.q;
  quizOptionsContainer.innerHTML = '';
  
  currentQ.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.textContent = opt;
    btn.addEventListener('click', () => selectOption(idx));
    quizOptionsContainer.appendChild(btn);
  });
}

function selectOption(selectedIdx) {
  const currentQ = quizData[currentQuizIndex];
  const options = quizOptionsContainer.querySelectorAll('.quiz-option');
  
  // Desabilitar todas as opções
  options.forEach((btn, idx) => {
    btn.style.pointerEvents = 'none';
    if (idx === currentQ.correct) {
      btn.classList.add('correct');
    }
  });

  if (selectedIdx === currentQ.correct) {
    quizScore++;
    feedbackEmoji.textContent = currentQ.emoji;
    feedbackText.textContent = `Acertou! ${currentQ.msg}`;
  } else {
    options[selectedIdx].classList.add('incorrect');
    feedbackEmoji.textContent = "😢";
    feedbackText.textContent = `Errou! A resposta correta era: ${currentQ.options[currentQ.correct]}.`;
  }
  
  quizFeedbackBox.classList.remove('hidden');
}

quizNextBtn.addEventListener('click', () => {
  currentQuizIndex++;
  if (currentQuizIndex < quizData.length) {
    loadQuestion();
  } else {
    showQuizResults();
  }
});

function showQuizResults() {
  quizBox.classList.add('hidden');
  quizResultBox.classList.remove('hidden');
  
  const scoreText = document.getElementById('quiz-score-text');
  const resultMsg = document.getElementById('quiz-result-message');
  
  scoreText.textContent = `Você acertou ${quizScore} de ${quizData.length}!`;
  
  if (quizScore === quizData.length) {
    resultMsg.textContent = "Você é o Arnaldinho perfeito! Conhece seu amor como ninguém! 😍❤️";
  } else if (quizScore >= 2) {
    resultMsg.textContent = "Muito bem! Você conhece bastante a Lyly, mas ainda há alguns segredos para descobrir! 😉";
  } else {
    resultMsg.textContent = "Opa! Parece que você precisa prestar um pouquinho mais de atenção nas manias do seu amor... refaça o teste! 😂";
  }
}

document.getElementById('quiz-restart-btn').addEventListener('click', initQuiz);

// Iniciar Quiz
initQuiz();


// ==========================================
// 11. DUP-UP CONTROLLER DE VÍDEO (Polaroid Privada)
// ==========================================
const videoInput = document.getElementById('local-video-input');
const customVideo = document.getElementById('custom-love-video');
const videoOverlay = document.getElementById('video-placeholder-overlay');

videoInput.addEventListener('change', function(event) {
  const file = event.target.files[0];
  if (file) {
    const fileURL = URL.createObjectURL(file);
    customVideo.src = fileURL;
    videoOverlay.style.display = 'none';
    customVideo.load();
    customVideo.play();
  }
});


// ==========================================
// 12. CONTAGEM REGRESSIVA PARA O MARANHÃO (10/07/2026)
// ==========================================
const countdownDate = new Date('2026-07-10T08:00:00').getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = countdownDate - now;
  
  if (distance < 0) {
    document.getElementById('cd-days').textContent = '00';
    document.getElementById('cd-hours').textContent = '00';
    document.getElementById('cd-minutes').textContent = '00';
    document.getElementById('cd-seconds').textContent = '00';
    return;
  }
  
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);
  
  document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
  document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('cd-minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('cd-seconds').textContent = String(seconds).padStart(2, '0');
}
setInterval(updateCountdown, 1000);
updateCountdown();


// ==========================================
// 13. EFEITO DE REVELAÇÃO AO ROLAR A PÁGINA
// ==========================================
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      // Para elementos de chuva/canvas, iniciar render quando visível se necessário
    }
  });
}, {
  threshold: 0.15
});

revealElements.forEach(el => {
  revealObserver.observe(el);
});
