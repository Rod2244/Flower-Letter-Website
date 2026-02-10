onload = () => {
    document.body.classList.remove("container");
};

const wrapper = document.querySelector(".wrapper");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const bookOverlay = document.getElementById("bookOverlay");
const bookContainer = document.getElementById("bookContainer");
const bookClose = document.getElementById("bookClose");
const leftPage = document.getElementById("leftPage");
const rightPage = document.getElementById("rightPage");
const leftPageText = document.getElementById("leftPageText");
const rightPageText = document.getElementById("rightPageText");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageIndicator = document.getElementById("pageIndicator");

// Scroll elements
const scrollOverlay = document.getElementById("scrollOverlay");
const scrollContainer = document.getElementById("scrollContainer");
const scrollClose = document.getElementById("scrollClose");
const scrollTitle = document.getElementById("scrollTitle");
const scrollText = document.getElementById("scrollText");
const scrollPrevBtn = document.getElementById("scrollPrevBtn");
const scrollNextBtn = document.getElementById("scrollNextBtn");

const bookPages = [
    {
        title: "A Letter for You",
        left: "Hi steff, this letter is to express my feelings towards you. I really appreciate your effort, especially on our project, and you really show me how you improve slowly but surely, which is great. I'm happy that somehow I was able to help you in the process.",
        right: "One thing that I really like about you is that you always make me feel so comfortable with you. You always make me smile without you noticing it, I guess HAHAHA, also I really love your smile, the way you smile and laught is really something for me that is hard to explain eh but one thing for sure it also make me smile too, lets just say that your smile and laughter is the ray of sunshine that lights up my darkest path."
    },
    {
        left: "I just want to thank you for everything you've done for me cause when I need someone, specially a help or even moral support, the only person who gave me that is you, and I really appreciate that so much, and I hope it won't change.",
        right: "I made this letter to express my feelings, give my thanks to you for everything you've done for me, and to wish that we can get to know each other more in the long run. Thank you so much steff, I'm so grateful that I met a wonderful person just like you. Have a wonderful day steff."
    },
];

const scrollPages = [
    {
        title: "A Letter for You",
        content: "Thank you for being patient and kind. Your smile and support brighten my days, and I'm grateful to share this journey with you."
    },
    {
        title: "Thanks & Support",
        content: "I appreciate all the help and encouragement you've given me. I promise to keep improving and to be there for you as you are for me."
    },
];

let currentPage = 0;
let isTyping = false;
let pageCharIndex = 0;

function isMobile() {
    return window.innerWidth <= 480;
}

function typewritePage(element, text, callback) {
    element.innerHTML = '';
    pageCharIndex = 0;
    isTyping = true;

    function typeChar() {
        if (pageCharIndex < text.length) {
            const char = text[pageCharIndex];
            
            if (char === '\n') {
                element.innerHTML += '<br>';
            } else {
                element.innerHTML += char.replace(/[&<>"']/g, (m) => {
                    const entityMap = {
                        '&': '&amp;',
                        '<': '&lt;',
                        '>': '&gt;',
                        '"': '&quot;',
                        "'": '&#39;'
                    };
                    return entityMap[m];
                });
            }
            pageCharIndex++;
            setTimeout(typeChar, 30);
        } else {
            isTyping = false;
            element.classList.add('complete');
            if (callback) callback();
        }
    }
    typeChar();
}

function displayPage(pageNum) {
    if (pageNum < 0 || pageNum >= bookPages.length) return;
    
    currentPage = pageNum;
    
    // Update page content
    leftPage.querySelector('.page-title').textContent = bookPages[pageNum].title;
    rightPage.querySelector('.page-title').textContent = '';
    
    // Reset page styling
    leftPageText.classList.remove('complete');
    rightPageText.classList.remove('complete');
    
    // Type left page
    typewritePage(leftPageText, bookPages[pageNum].left, () => {
        // Type right page after left is done
        typewritePage(rightPageText, bookPages[pageNum].right);
    });
    
    // Update page number displays
    const pageNum1 = pageNum * 2 + 1;
    const pageNum2 = pageNum * 2 + 2;
    leftPage.querySelector('.page-number').textContent = pageNum1;
    rightPage.querySelector('.page-number').textContent = pageNum2;
    
    // Update navigation
    pageIndicator.textContent = 'Pages ' + pageNum1 + '-' + pageNum2;
    prevBtn.disabled = (pageNum === 0);
    nextBtn.disabled = (pageNum === bookPages.length - 1);
}

function displayScroll(pageNum) {
    if (pageNum < 0 || pageNum >= scrollPages.length) return;
    
    currentPage = pageNum;
    
    // Update scroll content
    scrollTitle.textContent = scrollPages[pageNum].title;
    scrollText.innerHTML = '';
    
    // Type scroll text
    const scrollHtml = scrollPages[pageNum].content.split('\n').map(line => '<p>' + line + '</p>').join('');
    typewriteScroll(scrollText, scrollHtml);
    
    // Update navigation
    scrollPrevBtn.disabled = (pageNum === 0);
    scrollNextBtn.disabled = (pageNum === scrollPages.length - 1);
}

function typewriteScroll(element, html, callback) {
    element.innerHTML = '';
    pageCharIndex = 0;
    isTyping = true;
    
    function typeChar() {
        if (pageCharIndex < html.length) {
            element.innerHTML = html.substring(0, pageCharIndex + 1);
            pageCharIndex++;
            setTimeout(typeChar, 30);
        } else {
            isTyping = false;
            if (callback) callback();
        }
    }
    typeChar();
}

function openBook() {
    if (isMobile()) {
        openScroll();
    } else {
        bookOverlay.classList.add("active");
        bookContainer.classList.add("active");
        
        setTimeout(() => {
            displayPage(0);
        }, 300);
    }
}

function closeBook() {
    bookOverlay.classList.remove("active");
    bookContainer.classList.remove("active");
    leftPageText.innerHTML = '';
    rightPageText.innerHTML = '';
    currentPage = 0;
}

function openScroll() {
    scrollOverlay.classList.add("active");
    scrollContainer.classList.add("active");
    
    setTimeout(() => {
        displayScroll(0);
    }, 300);
}

function closeScroll() {
    scrollOverlay.classList.remove("active");
    scrollContainer.classList.remove("active");
    scrollText.innerHTML = '';
    currentPage = 0;
}

openBtn.addEventListener("click", () => {
    wrapper.classList.add("open");
    openBtn.style.display = "none";
    closeBtn.style.display = "inline-block";
    
    setTimeout(() => {
        openBook();
    }, 600);
});

closeBtn.addEventListener("click", () => {
    wrapper.classList.remove("open");
    closeBtn.style.display = "none";
    openBtn.style.display = "inline-block";
    if (isMobile()) {
        closeScroll();
    } else {
        closeBook();
    }
});

bookClose.addEventListener("click", () => {
    wrapper.classList.remove("open");
    closeBtn.style.display = "none";
    openBtn.style.display = "inline-block";
    closeBook();
});

scrollClose.addEventListener("click", () => {
    wrapper.classList.remove("open");
    closeBtn.style.display = "none";
    openBtn.style.display = "inline-block";
    closeScroll();
});

bookOverlay.addEventListener("click", () => {
    wrapper.classList.remove("open");
    closeBtn.style.display = "none";
    openBtn.style.display = "inline-block";
    closeBook();
});

scrollOverlay.addEventListener("click", () => {
    wrapper.classList.remove("open");
    closeBtn.style.display = "none";
    openBtn.style.display = "inline-block";
    closeScroll();
});

prevBtn.addEventListener("click", () => {
    if (currentPage > 0) {
        displayPage(currentPage - 1);
    }
});

nextBtn.addEventListener("click", () => {
    if (currentPage < bookPages.length - 1) {
        displayPage(currentPage + 1);
    }
});

scrollPrevBtn.addEventListener("click", () => {
    if (currentPage > 0) {
        displayScroll(currentPage - 1);
    }
});

scrollNextBtn.addEventListener("click", () => {
    if (currentPage < scrollPages.length - 1) {
        displayScroll(currentPage + 1);
    }
});
  