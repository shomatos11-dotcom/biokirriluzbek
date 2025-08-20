const words = "kirriluzbek";
const waterfallLeft = document.querySelector('.waterfall-left');
const waterfallBottom = document.querySelector('.waterfall-bottom');

for (let i = 0; i < 15; i++) {
    const span = document.createElement('span');
    span.textContent = words;
    span.style.top = `-${Math.random() * 100}px`;
    span.style.left = `${Math.random() * 120}px`;
    span.style.animationDuration = `${8 + Math.random() * 7}s`;
    span.style.animationDelay = `${Math.random() * 10}s`;
    waterfallLeft.appendChild(span);
}

for (let i = 0; i < 15; i++) {
    const span = document.createElement('span');
    span.textContent = words;
    span.style.left = `-${Math.random() * 150}px`;
    span.style.bottom = `0px`;
    span.style.animationDuration = `${10 + Math.random() * 8}s`;
    span.style.animationDelay = `${Math.random() * 10}s`;
    waterfallBottom.appendChild(span);
}