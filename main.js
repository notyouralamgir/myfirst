// Phrase Dictionary
const phrases = [
    { bn: "কেমন আছো?", en: "How are you?" },
    { bn: "আমি ভালো আছি।", en: "I am fine." },
    { bn: "তোমার নাম কী?", en: "What is your name?" },
    { bn: "শুভ সকাল।", en: "Good morning." },
    { bn: "এখন কটা বাজে?", en: "What time is it now?" },
    { bn: "আমি দুঃখিত।", en: "I am sorry." },
    { bn: "ধন্যবাদ।", en: "Thank you." },
    { bn: "শুভ রাত্রি।", en: "Good night." },
    { bn: "আমি জানি না।", en: "I don't know." },
    { bn: "দয়া করে আমাকে সাহায্য করুন।", en: "Please help me." },
    { bn: "তোমার বাড়ি কোথায়?", en: "Where is your house?" },
    { bn: "আমি ক্ষুধার্ত।", en: "I am hungry." },
    { bn: "বৃষ্টি হচ্ছে।", en: "It is raining." },
    { bn: "সাবধানে যান।", en: "Go carefully." },
    { bn: "আবার দেখা হবে।", en: "See you again." },
    { bn: "এখন ঘুমানোর সময়।", en: "It's time to sleep." },
    { bn: "আমি অনেক খুশি।", en: "I am very happy." },
    { bn: "চলো বাইরে যাই।", en: "Let's go outside." },
    { bn: "তুমি কি তৈরি?", en: "Are you ready?" },
    { bn: "একটু অপেক্ষা করো।", en: "Wait a moment." }
];

function getRandomPhrases(count) {
    const shuffled = [...phrases].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

function displayPhrases() {
    const grid = document.getElementById('phrase-grid');
    if (!grid) return;

    const randomPhrases = getRandomPhrases(6);
    grid.innerHTML = ''; // Clear existing static cards

    randomPhrases.forEach(phrase => {
        const card = document.createElement('div');
        card.className = 'card glass';
        card.innerHTML = `
            <span class="bangla-text">${phrase.bn}</span>
            <span class="english-text">${phrase.en}</span>
        `;
        grid.appendChild(card);
        
        // Add animation to the new card
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
}

// Navbar scroll effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Intersection Observer for card animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Initialize random phrases on load
document.addEventListener('DOMContentLoaded', displayPhrases);
