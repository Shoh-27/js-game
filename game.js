// Screen management
const screens = {
    start: document.getElementById('startScreen'),
    game: document.getElementById('gameScreen'),
    gameOver: document.getElementById('gameOver')
};

// Show specific screen
const showScreen = (screenName) => {
    Object.keys(screens).forEach(key => {
        screens[key].classList.add('hidden');
    });
    screens[screenName].classList.remove('hidden');
};

// Knife types configuration
const knifeTypes = {
    classic: {
        blade: '#e0e0e0',
        bladeShine: 'rgba(255, 255, 255, 0.5)',
        handle: '#4a4a4a',
        handleGrip: '#666'
    },
    red: {
        blade: '#e0e0e0',
        bladeShine: 'rgba(255, 255, 255, 0.5)',
        handle: '#ff4b2b',
        handleGrip: '#ff6b4b'
    },
    gold: {
        blade: '#ffd700',
        bladeShine: 'rgba(255, 255, 255, 0.7)',
        handle: '#d4af37',
        handleGrip: '#f0c869'
    },
    blue: {
        blade: '#89f7fe',
        bladeShine: 'rgba(255, 255, 255, 0.8)',
        handle: '#66a6ff',
        handleGrip: '#89b9ff'
    },
    rainbow: {
        blade: '#e0e0e0',
        bladeShine: 'rgba(255, 255, 255, 0.5)',
        handle: 'rainbow',
        handleGrip: 'rainbow'
    },
    dark: {
        blade: '#2c3e50',
        bladeShine: 'rgba(52, 73, 94, 0.7)',
        handle: '#1a1a1a',
        handleGrip: '#333'
    }
};

// Boss target configurations
const bossTargets = [
    {
        name: 'Pizza',
        draw: (ctx, x, y, radius, rotation) => {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(rotation);

            // Pizza base
            ctx.fillStyle = '#f4d03f';
            ctx.beginPath();
            ctx.arc(0, 0, radius, 0, Math.PI * 2);
            ctx.fill();

            // Tomato sauce
            ctx.fillStyle = '#e74c3c';
            ctx.beginPath();
            ctx.arc(0, 0, radius - 8, 0, Math.PI * 2);
            ctx.fill();

            // Cheese spots
            ctx.fillStyle = '#f9e79f';
            for (let i = 0; i < 6; i++) {
                const angle = (Math.PI * 2 / 6) * i;
                const dist = radius - 25;
                ctx.beginPath();
                ctx.arc(Math.cos(angle) * dist, Math.sin(angle) * dist, 8, 0, Math.PI * 2);
                ctx.fill();
            }

            // Pepperoni
            ctx.fillStyle = '#c0392b';
            for (let i = 0; i < 8; i++) {
                const angle = (Math.PI * 2 / 8) * i + 0.2;
                const dist = radius - 35;
                ctx.beginPath();
                ctx.arc(Math.cos(angle) * dist, Math.sin(angle) * dist, 10, 0, Math.PI * 2);
                ctx.fill();
            }

            // Center
            ctx.fillStyle = '#f4d03f';
            ctx.beginPath();
            ctx.arc(0, 0, 15, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        }
    },
    {
        name: 'Watermelon',
        draw: (ctx, x, y, radius, rotation) => {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(rotation);

            // Green outer layer
            ctx.fillStyle = '#27ae60';
            ctx.beginPath();
            ctx.arc(0, 0, radius, 0, Math.PI * 2);
            ctx.fill();

            // Light green layer
            ctx.fillStyle = '#52be80';
            ctx.beginPath();
            ctx.arc(0, 0, radius - 8, 0, Math.PI * 2);
            ctx.fill();

            // Red flesh
            ctx.fillStyle = '#e74c3c';
            ctx.beginPath();
            ctx.arc(0, 0, radius - 15, 0, Math.PI * 2);
            ctx.fill();

            // Seeds
            ctx.fillStyle = '#2c3e50';
            for (let i = 0; i < 12; i++) {
                const angle = (Math.PI * 2 / 12) * i + Math.random() * 0.3;
                const dist = (radius - 25) * (0.5 + Math.random() * 0.4);
                ctx.beginPath();
                ctx.ellipse(Math.cos(angle) * dist, Math.sin(angle) * dist, 4, 6, angle, 0, Math.PI * 2);
                ctx.fill();
            }

            // Center
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(0, 0, 15, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        }
    },
    {
        name: 'Orange',
        draw: (ctx, x, y, radius, rotation) => {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(rotation);

            // Orange outer
            const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
            gradient.addColorStop(0, '#f39c12');
            gradient.addColorStop(0.8, '#e67e22');
            gradient.addColorStop(1, '#d68910');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(0, 0, radius, 0, Math.PI * 2);
            ctx.fill();

            // Orange segments
            ctx.strokeStyle = '#f9e79f';
            ctx.lineWidth = 2;
            for (let i = 0; i < 8; i++) {
                const angle = (Math.PI * 2 / 8) * i;
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
                ctx.stroke();
            }

            // Center
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(0, 0, 15, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        }
    },
    {
        name: 'Kiwi',
        draw: (ctx, x, y, radius, rotation) => {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(rotation);

            // Brown fuzzy outer
            ctx.fillStyle = '#8B4513';
            ctx.beginPath();
            ctx.arc(0, 0, radius, 0, Math.PI * 2);
            ctx.fill();

            // Green flesh
            ctx.fillStyle = '#82e0aa';
            ctx.beginPath();
            ctx.arc(0, 0, radius - 5, 0, Math.PI * 2);
            ctx.fill();

            // Light green inner
            ctx.fillStyle = '#abebc6';
            ctx.beginPath();
            ctx.arc(0, 0, radius - 15, 0, Math.PI * 2);
            ctx.fill();

            // Seeds pattern
            ctx.strokeStyle = '#2c3e50';
            ctx.lineWidth = 1;
            for (let ring = 0; ring < 3; ring++) {
                const ringRadius = (radius - 20) * (0.3 + ring * 0.25);
                const seedCount = 8 + ring * 4;
                for (let i = 0; i < seedCount; i++) {
                    const angle = (Math.PI * 2 / seedCount) * i;
                    const x = Math.cos(angle) * ringRadius;
                    const y = Math.sin(angle) * ringRadius;
                    ctx.beginPath();
                    ctx.moveTo(x, y);
                    ctx.lineTo(x, y + 3);
                    ctx.stroke();
                }
            }

            // Center
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(0, 0, 12, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        }
    },
    {
        name: 'Cookie',
        draw: (ctx, x, y, radius, rotation) => {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(rotation);

            // Cookie base
            ctx.fillStyle = '#d4a574';
            ctx.beginPath();
            ctx.arc(0, 0, radius, 0, Math.PI * 2);
            ctx.fill();

            // Darker edges
            ctx.strokeStyle = '#a67c52';
            ctx.lineWidth = 8;
            ctx.beginPath();
            ctx.arc(0, 0, radius - 4, 0, Math.PI * 2);
            ctx.stroke();

            // Chocolate chips
            ctx.fillStyle = '#3e2723';
            const chipPositions = [
                { angle: 0, dist: 35 }, { angle: 1, dist: 45 }, { angle: 2, dist: 25 },
                { angle: 3, dist: 50 }, { angle: 4, dist: 30 }, { angle: 5, dist: 40 },
                { angle: 0.5, dist: 55 }, { angle: 2.5, dist: 35 }, { angle: 4.5, dist: 45 },
                { angle: 1.5, dist: 20 }, { angle: 3.5, dist: 50 }
            ];

            chipPositions.forEach(pos => {
                const chipX = Math.cos(pos.angle) * pos.dist;
                const chipY = Math.sin(pos.angle) * pos.dist;
                ctx.beginPath();
                ctx.arc(chipX, chipY, 6, 0, Math.PI * 2);
                ctx.fill();
            });

            // Center
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(0, 0, 15, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        }
    }
];

// Selected knife type
let selectedKnife = 'classic';

// Knife selection handling
const knifeCards = document.querySelectorAll('.knife-card');
knifeCards.forEach(card => {
    card.addEventListener('click', () => {
        knifeCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        selectedKnife = card.getAttribute('data-knife');
    });
});

// Canvas setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Set canvas size
const setCanvasSize = () => {
    const size = Math.min(window.innerWidth - 40, 600);
    canvas.width = size;
    canvas.height = size;
};
setCanvasSize();

// Game state
const game = {
    circle: {
        x: canvas.width / 2,
        y: canvas.height / 2,
        radius: 80,
        rotation: 0,
        rotationSpeed: 0.02
    },

    knives: [],
    throwingKnife: null,
    apples: [],
    fallingApplePieces: [],

    score: 0,
    level: 1,
    knivesPerLevel: 8,
    knivesThrown: 0,

    isBossLevel: false,
    currentBoss: null,

    isGameOver: false,
    isThrowingKnife: false,
    isGameStarted: false
};

// Knife configuration
const knifeConfig = {
    length: 70,
    width: 6,
    handleLength: 20,
    speed: 15,
    startY: canvas.height - 80
};

// Audio context for sound effects - prevent auto-play issues
let audioContext = null;

const initAudioContext = () => {
    if (!audioContext) {
        try {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.log('Audio not supported');
        }
    }
};

const createSound = (frequency, duration, type = 'sine', volume = 0.3) => {
    if (!audioContext) return;

    try {
        // Resume context if suspended
        if (audioContext.state === 'suspended') {
            audioContext.resume();
        }

        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = type;

        gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    } catch (e) {
        // Silent fail
    }
};

// Sound effects
const sounds = {
    hit: () => createSound(400, 0.1, 'square', 0.2),
    appleHit: () => {
        createSound(800, 0.05, 'sine', 0.15);
        setTimeout(() => createSound(600, 0.05, 'sine', 0.15), 50);
    },
    gameOver: () => createSound(200, 0.3, 'sawtooth', 0.2),
    bossAppear: () => {
        createSound(300, 0.1, 'square', 0.15);
        setTimeout(() => createSound(400, 0.1, 'square', 0.15), 100);
        setTimeout(() => createSound(500, 0.2, 'square', 0.15), 200);
    }
};

// Update on resize
window.addEventListener('resize', () => {
    setCanvasSize();
    game.circle.x = canvas.width / 2;
    game.circle.y = canvas.height / 2;
    knifeConfig.startY = canvas.height - 80;
});

// Generate apples for the level
const generateApples = () => {
    game.apples = [];
    const appleCount = game.isBossLevel ? Math.min(3 + Math.floor(game.level / 6), 6) : Math.min(2 + Math.floor(game.level / 3), 5);

    for (let i = 0; i < appleCount; i++) {
        game.apples.push({
            angle: (Math.PI * 2 / appleCount) * i + Math.random() * 0.5,
            hit: false
        });
    }
};

// Add pre-stuck knives for boss levels
const addPreStuckKnives = () => {
    if (!game.isBossLevel) return;

    // Add 2 random knives
    const knife1Angle = Math.random() * Math.PI * 2;
    const knife2Angle = knife1Angle + Math.PI + (Math.random() - 0.5) * 1.5; // Opposite side with variation

    game.knives.push({
        angle: knife1Angle,
        type: ['classic', 'red', 'gold', 'blue'][Math.floor(Math.random() * 4)]
    });

    game.knives.push({
        angle: knife2Angle,
        type: ['classic', 'red', 'gold', 'blue'][Math.floor(Math.random() * 4)]
    });
};

// Create falling apple pieces
const createApplePieces = (x, y) => {
    game.fallingApplePieces.push({
        x: x, y: y,
        vx: -3 - Math.random() * 2,
        vy: -4 - Math.random() * 2,
        rotation: 0,
        rotationSpeed: -0.1 - Math.random() * 0.1,
        half: 'left',
        life: 60
    });

    game.fallingApplePieces.push({
        x: x, y: y,
        vx: 3 + Math.random() * 2,
        vy: -4 - Math.random() * 2,
        rotation: 0,
        rotationSpeed: 0.1 + Math.random() * 0.1,
        half: 'right',
        life: 60
    });
};

// Draw apple half
const drawAppleHalf = (x, y, rotation, half) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);

    if (half === 'left') {
        ctx.beginPath();
        ctx.arc(0, 0, 12, Math.PI / 2, Math.PI * 1.5);
        ctx.lineTo(0, -12);
        ctx.lineTo(0, 12);
        ctx.closePath();
        ctx.fillStyle = '#ff4444';
        ctx.fill();

        ctx.fillStyle = '#ffeecc';
        ctx.fillRect(-1, -8, 1, 16);

        ctx.fillStyle = 'rgba(255, 100, 100, 0.6)';
        ctx.beginPath();
        ctx.arc(-6, -3, 4, 0, Math.PI * 2);
        ctx.fill();
    } else {
        ctx.beginPath();
        ctx.arc(0, 0, 12, -Math.PI / 2, Math.PI / 2);
        ctx.lineTo(0, 12);
        ctx.lineTo(0, -12);
        ctx.closePath();
        ctx.fillStyle = '#ff4444';
        ctx.fill();

        ctx.fillStyle = '#ffeecc';
        ctx.fillRect(0, -8, 1, 16);

        ctx.fillStyle = 'rgba(255, 100, 100, 0.6)';
        ctx.beginPath();
        ctx.arc(6, -3, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#8B4513';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -12);
        ctx.lineTo(2, -16);
        ctx.stroke();
    }

    ctx.restore();
};

// Update falling apple pieces
const updateFallingApplePieces = () => {
    for (let i = game.fallingApplePieces.length - 1; i >= 0; i--) {
        const piece = game.fallingApplePieces[i];
        piece.vy += 0.3;
        piece.x += piece.vx;
        piece.y += piece.vy;
        piece.rotation += piece.rotationSpeed;
        piece.life--;

        if (piece.y > canvas.height + 50 || piece.life <= 0) {
            game.fallingApplePieces.splice(i, 1);
        }
    }
};

// Draw falling apple pieces
const drawFallingApplePieces = () => {
    game.fallingApplePieces.forEach(piece => {
        const alpha = piece.life / 60;
        ctx.globalAlpha = alpha;
        drawAppleHalf(piece.x, piece.y, piece.rotation, piece.half);
        ctx.globalAlpha = 1;
    });
};

// Draw an apple
const drawApple = (x, y) => {
    ctx.save();
    ctx.translate(x, y);

    ctx.fillStyle = '#ff4444';
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 100, 100, 0.6)';
    ctx.beginPath();
    ctx.arc(-3, -3, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(2, -16);
    ctx.stroke();

    ctx.fillStyle = '#4CAF50';
    ctx.beginPath();
    ctx.ellipse(4, -15, 5, 3, Math.PI / 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
};

// Draw all apples
const drawApples = () => {
    ctx.save();
    ctx.translate(game.circle.x, game.circle.y);

    game.apples.forEach(apple => {
        if (!apple.hit) {
            const totalAngle = apple.angle + game.circle.rotation;
            const distance = game.circle.radius + 5;
            const appleX = Math.cos(totalAngle) * distance;
            const appleY = Math.sin(totalAngle) * distance;
            drawApple(appleX, appleY);
        }
    });

    ctx.restore();
};

// Draw the circle (normal or boss)
const drawCircle = () => {
    if (game.isBossLevel && game.currentBoss) {
        game.currentBoss.draw(ctx, game.circle.x, game.circle.y, game.circle.radius, game.circle.rotation);
    } else {
        // Normal circle
        ctx.save();
        ctx.translate(game.circle.x, game.circle.y);
        ctx.rotate(game.circle.rotation);

        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, game.circle.radius);
        gradient.addColorStop(0, '#ff6b6b');
        gradient.addColorStop(0.7, '#ee5a6f');
        gradient.addColorStop(1, '#c44569');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, game.circle.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(0, 0, 15, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 2;
        for (let i = 0; i < 8; i++) {
            const angle = (Math.PI * 2 / 8) * i;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(angle) * game.circle.radius, Math.sin(angle) * game.circle.radius);
            ctx.stroke();
        }

        ctx.restore();
    }
};

// Draw a knife
const drawKnife = (x, y, angle, knifeType = selectedKnife) => {
    const knife = knifeTypes[knifeType];

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    ctx.fillStyle = knife.blade;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(knifeConfig.width / 2, knifeConfig.length - knifeConfig.handleLength);
    ctx.lineTo(knifeConfig.width / 2, knifeConfig.length);
    ctx.lineTo(-knifeConfig.width / 2, knifeConfig.length);
    ctx.lineTo(-knifeConfig.width / 2, knifeConfig.length - knifeConfig.handleLength);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = knife.bladeShine;
    ctx.fillRect(-knifeConfig.width / 4, 0, knifeConfig.width / 4, knifeConfig.length - knifeConfig.handleLength);

    if (knife.handle === 'rainbow') {
        const rainbowGradient = ctx.createLinearGradient(0, knifeConfig.length - knifeConfig.handleLength, 0, knifeConfig.length);
        rainbowGradient.addColorStop(0, '#ff0000');
        rainbowGradient.addColorStop(0.17, '#ff7f00');
        rainbowGradient.addColorStop(0.33, '#ffff00');
        rainbowGradient.addColorStop(0.5, '#00ff00');
        rainbowGradient.addColorStop(0.67, '#0000ff');
        rainbowGradient.addColorStop(0.83, '#4b0082');
        rainbowGradient.addColorStop(1, '#9400d3');
        ctx.fillStyle = rainbowGradient;
    } else {
        ctx.fillStyle = knife.handle;
    }
    ctx.fillRect(-knifeConfig.width / 2, knifeConfig.length - knifeConfig.handleLength, knifeConfig.width, knifeConfig.handleLength);

    if (knife.handleGrip !== 'rainbow') {
        ctx.strokeStyle = knife.handleGrip;
        ctx.lineWidth = 1;
        for (let i = knifeConfig.length - knifeConfig.handleLength + 5; i < knifeConfig.length; i += 4) {
            ctx.beginPath();
            ctx.moveTo(-knifeConfig.width / 2, i);
            ctx.lineTo(knifeConfig.width / 2, i);
            ctx.stroke();
        }
    }

    ctx.restore();
};

// Draw stuck knives
const drawStuckKnives = () => {
    game.knives.forEach(knife => {
        const totalAngle = knife.angle + game.circle.rotation;
        const distance = game.circle.radius - 10;
        const knifeX = game.circle.x + Math.cos(totalAngle) * distance;
        const knifeY = game.circle.y + Math.sin(totalAngle) * distance;
        drawKnife(knifeX, knifeY, totalAngle - Math.PI / 2, knife.type);
    });
};

// Draw throwing knife
const drawThrowingKnife = () => {
    if (game.throwingKnife) {
        drawKnife(game.throwingKnife.x, game.throwingKnife.y, 0, selectedKnife);
    }
};

// Draw knife icon
const drawKnifeIcon = (container, knifeType, used = false) => {
    const iconCanvas = document.createElement('canvas');
    iconCanvas.width = 20;
    iconCanvas.height = 40;
    iconCanvas.className = 'knife-icon';
    if (used) iconCanvas.classList.add('used');

    const iconCtx = iconCanvas.getContext('2d');
    const knife = knifeTypes[knifeType];

    const scale = 0.25;
    iconCtx.save();
    iconCtx.translate(10, 5);
    iconCtx.scale(scale, scale);

    iconCtx.fillStyle = knife.blade;
    iconCtx.beginPath();
    iconCtx.moveTo(0, 0);
    iconCtx.lineTo(knifeConfig.width / 2, knifeConfig.length - knifeConfig.handleLength);
    iconCtx.lineTo(knifeConfig.width / 2, knifeConfig.length);
    iconCtx.lineTo(-knifeConfig.width / 2, knifeConfig.length);
    iconCtx.lineTo(-knifeConfig.width / 2, knifeConfig.length - knifeConfig.handleLength);
    iconCtx.closePath();
    iconCtx.fill();

    if (knife.handle === 'rainbow') {
        const rainbowGradient = iconCtx.createLinearGradient(0, knifeConfig.length - knifeConfig.handleLength, 0, knifeConfig.length);
        rainbowGradient.addColorStop(0, '#ff0000');
        rainbowGradient.addColorStop(0.33, '#ffff00');
        rainbowGradient.addColorStop(0.67, '#0000ff');
        rainbowGradient.addColorStop(1, '#9400d3');
        iconCtx.fillStyle = rainbowGradient;
    } else {
        iconCtx.fillStyle = knife.handle;
    }
    iconCtx.fillRect(-knifeConfig.width / 2, knifeConfig.length - knifeConfig.handleLength, knifeConfig.width, knifeConfig.handleLength);

    iconCtx.restore();
    container.appendChild(iconCanvas);
};

// Update knives display
const updateKnivesDisplay = () => {
    const container = document.getElementById('knifeIcons');
    container.innerHTML = '';

    const total = game.knivesPerLevel;
    for (let i = 0; i < total; i++) {
        const used = i < game.knivesThrown;
        drawKnifeIcon(container, selectedKnife, used);
    }
};

// Check collision
const checkCollision = (throwingKnifeAngle) => {
    const normalizeAngle = (angle) => {
        let normalized = angle % (Math.PI * 2);
        if (normalized < 0) normalized += Math.PI * 2;
        return normalized;
    };

    const throwAngle = normalizeAngle(throwingKnifeAngle);

    for (let knife of game.knives) {
        const knifeAngle = normalizeAngle(knife.angle + game.circle.rotation);
        let diff = Math.abs(throwAngle - knifeAngle);
        if (diff > Math.PI) diff = Math.PI * 2 - diff;

        const collisionThreshold = 0.26;
        if (diff < collisionThreshold) return true;
    }

    return false;
};

// Check apple hit
const checkAppleHit = (throwingKnifeAngle) => {
    const normalizeAngle = (angle) => {
        let normalized = angle % (Math.PI * 2);
        if (normalized < 0) normalized += Math.PI * 2;
        return normalized;
    };

    const throwAngle = normalizeAngle(throwingKnifeAngle);

    for (let apple of game.apples) {
        if (apple.hit) continue;
        const appleAngle = normalizeAngle(apple.angle + game.circle.rotation);
        let diff = Math.abs(throwAngle - appleAngle);
        if (diff > Math.PI) diff = Math.PI * 2 - diff;

        const hitThreshold = 0.2;
        if (diff < hitThreshold) {
            apple.hit = true;

            const distance = game.circle.radius + 5;
            const appleX = game.circle.x + Math.cos(appleAngle) * distance;
            const appleY = game.circle.y + Math.sin(appleAngle) * distance;

            createApplePieces(appleX, appleY);
            sounds.appleHit();
            return true;
        }
    }

    return false;
};
// Throw knife
const throwKnife = () => {
    if (game.isThrowingKnife || game.isGameOver || !game.isGameStarted) return;
    // Initialize audio on first interaction
    initAudioContext();

    game.isThrowingKnife = true;
    game.throwingKnife = {
        x: game.circle.x,
        y: knifeConfig.startY,
        targetY: game.circle.y + game.circle.radius - 15
    };
};
// Update throwing knife
// ================= UPDATE THROWING KNIFE =================
const updateThrowingKnife = () => {
    if (!game.throwingKnife) return;

    game.throwingKnife.y -= knifeConfig.speed;

    if (game.throwingKnife.y <= game.throwingKnife.targetY) {
        const dx = game.throwingKnife.x - game.circle.x;
        const dy = game.throwingKnife.y - game.circle.y;
        const hitAngle = Math.atan2(dy, dx);

        if (checkCollision(hitAngle)) {
            sounds.gameOver();
            gameOver();
        } else {
            const appleHit = checkAppleHit(hitAngle);

            game.knives.push({
                angle: hitAngle - game.circle.rotation,
                type: selectedKnife
            });

            sounds.hit();

            game.score++;
            if (appleHit) game.score += 2;

            game.knivesThrown++;

            if (game.knivesThrown >= game.knivesPerLevel) {
                levelUp();
            }

            updateUI();
            updateKnivesDisplay();
        }

        game.throwingKnife = null;
        game.isThrowingKnife = false;
    }
};

// ================= LEVEL UP =================
const levelUp = () => {
    game.level++;
    game.knivesThrown = 0;
    game.knives = [];

    game.isBossLevel = game.level % 3 === 0;

    if (game.isBossLevel) {
        game.currentBoss =
            bossTargets[Math.floor(Math.random() * bossTargets.length)];

        game.circle.rotationSpeed += 0.008;
        game.knivesPerLevel = Math.min(10 + Math.floor(game.level / 3), 15);

        sounds.bossAppear();
        addPreStuckKnives();
    } else {
        game.currentBoss = null;
        game.circle.rotationSpeed += 0.004;

        if (game.level % 3 === 1 && game.level > 1) {
            game.knivesPerLevel = Math.min(game.knivesPerLevel + 1, 12);
        }
    }

    generateApples();
    updateUI();
    updateKnivesDisplay();
};

// ================= UI =================
const updateUI = () => {
    document.getElementById('score').textContent = game.score;
    const levelText = game.isBossLevel
        ? `${game.level} 👑`
        : game.level;
    document.getElementById('level').textContent = levelText;
};

// ================= GAME OVER =================
const gameOver = () => {
    game.isGameOver = true;
    game.isGameStarted = false;

    document.getElementById('finalScore').textContent = game.score;
    document.getElementById('finalLevel').textContent = game.level;

    showScreen('gameOver');
};

// ================= RESET GAME =================
const resetGame = () => {
    game.circle.rotation = 0;
    game.circle.rotationSpeed = 0.02;

    game.knives = [];
    game.throwingKnife = null;
    game.fallingApplePieces = [];

    game.score = 0;
    game.level = 1;
    game.knivesThrown = 0;
    game.knivesPerLevel = 8;

    game.isBossLevel = false;
    game.currentBoss = null;

    game.isGameOver = false;
    game.isThrowingKnife = false;
    game.isGameStarted = true;

    generateApples();
    updateUI();
    updateKnivesDisplay();
};

// ================= START / MENU =================
const startGame = () => {
    initAudioContext();
    resetGame();
    showScreen('game');
};

const returnToMenu = () => {
    game.isGameStarted = false;
    game.fallingApplePieces = [];
    showScreen('start');
};

// ================= GAME LOOP =================
const gameLoop = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!game.isGameOver && game.isGameStarted) {
        game.circle.rotation += game.circle.rotationSpeed;
        updateThrowingKnife();
        updateFallingApplePieces();
    } else if (game.fallingApplePieces.length > 0) {
        updateFallingApplePieces();
    }

    if (game.isGameStarted) {
        drawCircle();
        drawApples();
        drawStuckKnives();
        drawThrowingKnife();
    }

    drawFallingApplePieces();
    requestAnimationFrame(gameLoop);
};

// ================= EVENTS (FAqat BIR MARTA) =================
canvas.addEventListener('click', throwKnife);

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        throwKnife();
    }
});

canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    throwKnife();
});

document.getElementById('startBtn').addEventListener('click', startGame);
document.getElementById('restartBtn').addEventListener('click', startGame);
document.getElementById('menuBtn').addEventListener('click', returnToMenu);

// ================= INIT =================
updateUI();
updateKnivesDisplay();
gameLoop();
