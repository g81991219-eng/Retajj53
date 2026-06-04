document.addEventListener("DOMContentLoaded", () => {
    createSnowingYarn();

    animateHeadings();
});

function createSnowingYarn() {
    const yarnEmojis = ['🧶', '🧶', '✨', '🤍', '🎀'];
    const container = document.createElement('div');
    
    container.style.position = 'fixed';
    container.style.top = '0';
    container.style.left = '0';
    container.style.width = '100vw';
    container.style.height = '100vh';
    container.style.pointerEvents = 'none';
    container.style.zIndex = '0';
    container.style.overflow = 'hidden';
    document.body.appendChild(container);

    setInterval(() => {
        if (container.childElementCount > 15) return;

        const yarn = document.createElement('div');
        yarn.innerText = yarnEmojis[Math.floor(Math.random() * yarnEmojis.length)];
        yarn.style.position = 'absolute';
        yarn.style.top = '-50px';
        yarn.style.left = Math.random() * 100 + 'vw';
        yarn.style.fontSize = Math.random() * (25 - 15) + 15 + 'px';
        yarn.style.opacity = Math.random() * (0.6 - 0.2) + 0.2;
        yarn.style.transition = 'transform 6s linear, opacity 6s linear';
        
        container.appendChild(yarn);

        setTimeout(() => {
            yarn.style.transform = `translateY(110vh) rotate(${Math.random() * 360}deg)`;
        }, 50);

        setTimeout(() => {
            yarn.remove();
        }, 6000);
    }, 2000);
}

function animateHeadings() {
    const headings = document.querySelectorAll('h1');
    
    headings.forEach(heading => {
        heading.style.cursor = 'pointer';
        heading.addEventListener('click', () => {
            heading.animate([
                { transform: 'scale(1)' },
                { transform: 'scale(1.1) rotate(-3deg)' },
                { transform: 'scale(1.1) rotate(3deg)' },
                { transform: 'scale(1)' }
            ], {
                duration: 500,
                easing: 'ease-in-out'
            });
        });
    });
}