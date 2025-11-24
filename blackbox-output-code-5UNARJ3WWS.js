document.addEventListener('DOMContentLoaded', function() {
    const forgiveBtn = document.getElementById('forgiveBtn');
    const notYetBtn = document.getElementById('notYetBtn');
    const responseDiv = document.getElementById('response');
    const messageP = document.getElementById('message');
    const buttonsDiv = document.querySelector('.buttons');

    function showResponse(message) {
        messageP.textContent = message;
        responseDiv.classList.remove('hidden');
        buttonsDiv.style.display = 'none';
    }

    forgiveBtn.addEventListener('click', function() {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        showResponse("Thank you! I love you so much. 💖 Let's move forward together.");
    });

    notYetBtn.addEventListener('mouseenter', function() {
        notYetBtn.style.position = 'absolute';
        notYetBtn.style.left = Math.random() * 80 + '%';
        notYetBtn.style.top = Math.random() * 80 + '%';
    });

    notYetBtn.addEventListener('click', function() {
        setTimeout(() => {
            showResponse("I understand. Take your time—I'm here when you're ready. 😊");
        }, 1000);
    });
});