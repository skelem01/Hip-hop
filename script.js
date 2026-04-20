// script.js

// Music Player Functionality
function playMusic() {
    var audio = new Audio('path/to/music.mp3');
    audio.play();
}

// Animation Example
function animateElement(elementId) {
    var element = document.getElementById(elementId);
    element.style.transition = 'transform 0.5s';
    element.style.transform = 'scale(1.1)';
    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, 500);
}

// Smooth Scrolling Functionality
function smoothScroll(targetId) {
    var target = document.getElementById(targetId);
    target.scrollIntoView({ behavior: 'smooth' });
}

// Dynamic Content Loading
function loadDynamicContent() {
    var contentDiv = document.getElementById('dynamic-content');
    contentDiv.innerHTML = '<p>This is dynamic content loaded!</p>';
}

// Example usage
// playMusic();
// animateElement('myElement');
// smoothScroll('targetSection');
// loadDynamicContent();