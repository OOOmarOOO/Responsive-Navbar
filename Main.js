let BTN1=document.querySelector(".open")
let BTN2=document.querySelector(".close")
let div=document.querySelector(".Container")
BTN2.addEventListener("click",function(){
    BTN2.classList.add("hide")
    div.classList.add("hide")
    BTN1.classList.remove("hide")
})
BTN1.addEventListener("click",function(){
    BTN2.classList.remove("hide")
    div.classList.remove("hide")
    BTN1.classList.add("hide")
})


const canvas = document.createElement('canvas');
canvas.id = 'bg-canvas';
canvas.style.position = 'fixed';
canvas.style.top = '0';
canvas.style.left = '0';
canvas.style.width = '100vw';
canvas.style.height = '100vh';
canvas.style.zIndex = '-1';
canvas.style.pointerEvents = 'none';
document.body.prepend(canvas);

const ctx = canvas.getContext('2d');
let circles = [];
const NUM_CIRCLES = 30;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function randomColor() {
  const colors = [
    '#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF', '#FF6F91',
    '#845EC2', '#FFC75F', '#F9F871', '#0081CF', '#B39CD0'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

function createCircle() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: 20 + Math.random() * 60,
    color: randomColor(),
    dx: (Math.random() - 0.5) * 2,
    dy: (Math.random() - 0.5) * 2,
    dr: (Math.random() - 0.5) * 0.5
  };
}

function updateCircle(circle) {
  circle.x += circle.dx;
  circle.y += circle.dy;
  circle.r += circle.dr;


  if (circle.x < 0 || circle.x > canvas.width) circle.dx *= -1;
  if (circle.y < 0 || circle.y > canvas.height) circle.dy *= -1;
  if (circle.r < 10 || circle.r > 80) circle.dr *= -1;


  if (Math.random() < 0.01) circle.color = randomColor();
}

function drawCircle(circle) {
  ctx.beginPath();
  ctx.arc(circle.x, circle.y, circle.r, 0, Math.PI * 2);
  ctx.fillStyle = circle.color;
  ctx.globalAlpha = 0.6;
  ctx.fill();
  ctx.globalAlpha = 1;
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  circles.forEach(circle => {
    updateCircle(circle);
    drawCircle(circle);
  });
  requestAnimationFrame(animate);
}

circles = Array.from({length: NUM_CIRCLES}, createCircle);
animate();

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  circles.forEach(circle => {
    updateCircle(circle);
    drawCircle(circle);
  });
  requestAnimationFrame(animate);
}