document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const questionContainer = document.getElementById('questionContainer');
    const successContainer = document.getElementById('successContainer');
    const heartsContainer = document.getElementById('heartsContainer');

    let yesScale = 1;

    // Handle "No" button click
    noBtn.addEventListener('click', () => {
        yesScale += 0.2; // Increase scale by 20%
        yesBtn.style.transform = `scale(${yesScale})`;

        // Optional: Make the "No" button slightly smaller or move it randomly (simple shrink for now per spec)
        // Spec says: "No button remains same or slightly shrinks"
        // Let's just keep it same to focus on the Yes button growing monster.
    });

    // Handle "Yes" button click
    yesBtn.addEventListener('click', () => {
        questionContainer.style.display = 'none';
        successContainer.classList.remove('hidden');

        startGraffitiEffect();
    });

    // Pink heart emojis only
    const pinkHearts = ['💖', '💗', '💕', '💓', '💞'];

    function startGraffitiEffect() {
        // Create initial burst of pink hearts
        for (let i = 0; i < 30; i++) {
            createHeart();
        }

        // Continue creating pink hearts
        setInterval(() => {
            if (Math.random() > 0.3) createHeart();
        }, 200);
    }

    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        // Use random pink heart emoji from Apple's emoji set
        heart.innerHTML = pinkHearts[Math.floor(Math.random() * pinkHearts.length)];

        // Randomize size
        const size = Math.random() * 2 + 1; // 1rem to 3rem
        heart.style.fontSize = `${size}rem`;

        // Randomize position
        const startLeft = Math.random() * 100; // 0% to 100% vw
        heart.style.left = `${startLeft}vw`;
        heart.style.top = '100vh'; // Start from bottom

        // Randomize animation duration
        const duration = Math.random() * 3 + 2; // 2s to 5s
        heart.style.animationDuration = `${duration}s`;

        heartsContainer.appendChild(heart);

        // Cleanup after animation
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }

    // createGraffitiText function removed - now using only pink hearts
});
