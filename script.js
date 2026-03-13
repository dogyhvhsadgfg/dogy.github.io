document.addEventListener('DOMContentLoaded', () => {
    const startScreen = document.getElementById('start-screen');
    const profileCard = document.getElementById('profile-card');
    const bgAudio = document.getElementById('bg-audio');
    const playBtn = document.getElementById('play-btn');
    const volControl = document.getElementById('vol-control');
    const progIndicator = document.getElementById('progress-indicator');
    const profileBio = document.getElementById('profile-bio');
    const profileName = document.getElementById('profile-name');
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');

    const bioText = "The Fool that doesn't belong to this era,\nThe Mysterious Ruler Above the Gray Fog,\nThe King of Yellow and Black who wields good luck.";
    const nameText = "dogy";
    let isPlaying = false;

    // Set glitch text attribute
    profileName.setAttribute('data-text', nameText);

    // Entry Logic - Smooth Integration
    document.querySelector('.start-socials').addEventListener('click', (e) => {
        e.stopPropagation();
    });

    startScreen.addEventListener('click', () => {
        // Start audio
        bgAudio.play().then(() => {
            isPlaying = true;
            playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        }).catch(err => console.log("Audio play blocked"));

        startScreen.classList.add('hidden');
        
        gsap.to(profileCard, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 2,
            ease: "expo.out",
            onStart: () => {
                profileCard.classList.remove('hidden');
                profileCard.classList.add('visible');
            },
            onComplete: () => {
                startTypewriter();
                animateEntryElements();
            }
        });
    });

    function animateEntryElements() {
        gsap.from('.widget', {
            y: 30,
            opacity: 0,
            duration: 1.2,
            stagger: 0.2,
            ease: "power4.out"
        });
        // Socials are now immediate or handled by CSS for reliability
        gsap.set('.nav-item', { opacity: 1, scale: 1 });
    }

    // Particle System (Liquid Ash)
    let particles = [];
    function initParticles() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        particles = [];
        for (let i = 0; i < 120; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 1,
                speedX: Math.random() * 0.4 - 0.2,
                speedY: Math.random() * -0.8 - 0.2,
                opacity: Math.random() * 0.4 + 0.1
            });
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX + Math.sin(p.y / 50) * 0.3;
            
            if (p.y < -10) {
                p.y = canvas.height + 10;
                p.x = Math.random() * canvas.width;
            }
            
            ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        });
        requestAnimationFrame(animateParticles);
    }
    initParticles();
    animateParticles();
    window.addEventListener('resize', initParticles);

    // 3D Tilt Effect
    const container = document.querySelector('.card-container');
    window.addEventListener('mousemove', (e) => {
        if (!profileCard.classList.contains('visible')) return;
        
        const xAxis = (window.innerWidth / 2 - e.pageX) / 40;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 40;
        
        gsap.to(container, {
            rotationY: -xAxis,
            rotationX: yAxis,
            duration: 1,
            ease: "power2.out"
        });

        const moveX = (e.clientX - window.innerWidth / 2) / 70;
        const moveY = (e.clientY - window.innerHeight / 2) / 70;
        gsap.to('.bg-layer', {
            x: moveX,
            y: moveY,
            duration: 2,
            ease: "power2.out"
        });
    });

    container.addEventListener('mouseleave', () => {
        gsap.to(container, {
            rotationX: 0,
            rotationY: 0,
            duration: 2,
            ease: "elastic.out(1, 0.4)"
        });
    });

    // Typewriter
    function startTypewriter() {
        typeWriter(profileName, nameText, 150, () => {
            setTimeout(() => typeWriter(profileBio, bioText, 40), 400);
        });
    }

    function typeWriter(element, text, speed, callback) {
        let i = 0;
        element.textContent = ""; 
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else if (callback) {
                callback();
            }
        }
        type();
    }

    // Audio Controls
    const tryPlay = () => {
        bgAudio.play().then(() => {
            isPlaying = true;
            playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        }).catch(err => {
            console.warn("Manual play error:", err);
            // Fallback: try music.mp3 if audio.mp3 fails
            if (bgAudio.src.includes('audio.mp3')) {
                bgAudio.src = 'music.mp3';
                bgAudio.play().catch(() => {});
            }
        });
    };

    playBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgAudio.pause();
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
        } else {
            tryPlay();
            playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        }
        isPlaying = !isPlaying;
    });

    const muteBtn = document.getElementById('mute-btn');
    let lastVolume = 0.25;
    bgAudio.volume = 0.25;

    // Toggle Mute Logic
    function updateVolumeIcon(vol) {
        if (vol == 0 || bgAudio.muted) {
            muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
        } else if (vol < 0.5) {
            muteBtn.innerHTML = '<i class="fas fa-volume-down"></i>';
        } else {
            muteBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
        }
    }

    muteBtn.addEventListener('click', () => {
        if (bgAudio.muted) {
            bgAudio.muted = false;
            bgAudio.volume = lastVolume;
            volControl.value = lastVolume;
        } else {
            lastVolume = bgAudio.volume;
            bgAudio.muted = true;
            volControl.value = 0;
        }
        updateVolumeIcon(volControl.value);
    });

    volControl.addEventListener('input', (e) => {
        const vol = e.target.value;
        bgAudio.volume = vol;
        bgAudio.muted = (vol == 0);
        updateVolumeIcon(vol);
        if (vol > 0) lastVolume = vol;
    });

    bgAudio.addEventListener('timeupdate', () => {
        if (!bgAudio.duration) return;
        const progress = (bgAudio.currentTime / bgAudio.duration) * 100;
        progIndicator.style.width = `${progress}%`;
    });
});
