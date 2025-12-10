// Custom cursor movement
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX - 15 + 'px'; // Offset for center
    cursor.style.top = e.clientY - 15 + 'px';
});
document.addEventListener('touchmove', (e) => {
    const touch = e.touches[0];
    cursor.style.left = touch.clientX - 15 + 'px';
    cursor.style.top = touch.clientY - 15 + 'px';
});

// Cursor "touching" effect on interactive elements
const interactiveElements = document.querySelectorAll('img, p, button');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.style.transform = 'scale(1.5)');
    el.addEventListener('mouseleave', () => cursor.style.transform = 'scale(1)');
    el.addEventListener('touchstart', () => cursor.style.transform = 'scale(1.5)');
    el.addEventListener('touchend', () => cursor.style.transform = 'scale(1)');
});

// Falling hearts animation
function createFallingHeart() {
    const heart = document.createElement('div');
    heart.className = 'falling-heart';
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw'; // Random horizontal position
    heart.style.animationDuration = (Math.random() * 3 + 2) + 's'; // Random fall speed (2-5s)
    heart.style.animationDelay = Math.random() * 2 + 's'; // Stagger start
    document.getElementById('heartsContainer').appendChild(heart);
    setTimeout(() => heart.remove(), 5000); // Remove after animation
}
setInterval(createFallingHeart, 100); // Add a heart every 0.1 seconds

window.showSurprise = function() {
    const surprise = document.getElementById('surprise');
    surprise.style.display = 'block';
    
    // Trigger heart explosion animation
    document.getElementById('loveExplosion').classList.add('active');
    
    // Turn background dark
    document.body.classList.add('dark-mode');

    // Play the song
    const song = document.getElementById('loveSong');
    if (song) song.play().catch(e => console.log("Audio play failed:", e));

    startHeartFirework(); // Start the canvas animation

    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
}

// Heart Firework Animation
function startHeartFirework() {
    const canvas = document.getElementById('fireworkCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const heartPoints = [];
    
    // Generate heart shape points
    for (let i = 0; i < Math.PI * 2; i += 0.02) {
        const x = 16 * Math.pow(Math.sin(i), 3);
        const y = -(13 * Math.cos(i) - 5 * Math.cos(2 * i) - 2 * Math.cos(3 * i) - Math.cos(4 * i));
        heartPoints.push({ x, y });
    }

    // Create particles based on heart points
    // Scale factor to make it big
    const scale = Math.min(canvas.width, canvas.height) / 40; 
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    heartPoints.forEach(point => {
        // Create multiple particles per point for a "firework" look
        for(let j=0; j<15; j++) {
            particles.push({
                x: centerX + point.x * scale,
                y: centerY + point.y * scale,
                vx: (Math.random() - 0.5) * 2, // Jitter
                vy: (Math.random() - 0.5) * 2,
                alpha: Math.random(),
                color: Math.random() > 0.5 ? '#ff0040' : '#ffffff', // Red and white
                size: Math.random() * 3 + 1
            });
        }
    });

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            // Twinkle effect
            p.alpha -= 0.005;
            if (p.alpha <= 0) p.alpha = 1;
            
            // Slight expansion/movement
            p.x += p.vx * 1.5;
            p.y += p.vy * 1.5;

            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// Reject button "run away" logic
const rejectBtn = document.getElementById('rejectBtn');
const moveThreshold = 100; // Distance in pixels to trigger movement (increased for better UX)

document.addEventListener('mousemove', (e) => {
    if (!rejectBtn) return;

    const rect = rejectBtn.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;

    const distance = Math.sqrt(
        Math.pow(e.clientX - btnCenterX, 2) + 
        Math.pow(e.clientY - btnCenterY, 2)
    );

    if (distance < moveThreshold) {
        // Move button to a random position within the viewport
        const newX = Math.random() * (window.innerWidth - rect.width);
        const newY = Math.random() * (window.innerHeight - rect.height);
        
        rejectBtn.style.position = 'fixed'; // Switch to fixed to move freely
        rejectBtn.style.left = newX + 'px';
        rejectBtn.style.top = newY + 'px';
    }
});

// Also handle touch for mobile
document.addEventListener('touchmove', (e) => {
    if (!rejectBtn) return;
    const touch = e.touches[0];
    
    const rect = rejectBtn.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;

    const distance = Math.sqrt(
        Math.pow(touch.clientX - btnCenterX, 2) + 
        Math.pow(touch.clientY - btnCenterY, 2)
    );

    if (distance < moveThreshold) {
        const newX = Math.random() * (window.innerWidth - rect.width);
        const newY = Math.random() * (window.innerHeight - rect.height);
        
        rejectBtn.style.position = 'fixed';
        rejectBtn.style.left = newX + 'px';
        rejectBtn.style.top = newY + 'px';
    }
});
