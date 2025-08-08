function createHeart() {
  const heart = document.createElement('div');
  heart.innerText = '❤️';
  heart.className = 'falling-heart';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (2 + Math.random() * 3) + 's';
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 5000);
}

setInterval(createHeart, 300);

// Thêm CSS cho hiệu ứng trái tim rơi
const style = document.createElement('style');
style.innerHTML = `
.falling-heart {
  position: fixed;
  top: -30px;
  font-size: 2em;
  pointer-events: none;
  animation: heartFall linear forwards;
}
@keyframes heartFall {
  0% { transform: translateY(0); opacity: 0.85; }
  90% { opacity: 1; }
  100% { transform: translateY(100vh); opacity: 0; }
}
`;
document.head.appendChild(style);
