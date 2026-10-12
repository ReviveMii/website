window.addEventListener('hashchange', (e) => {
    const hash = window.location.hash.substring(1);
    if (hash) {
        const target = document.getElementById(hash);
        if (target) {
            smoothScrollTo(target);
            setTimeout(() => {
                highlightElement(target);
            }, 800);
        }
    }
}, true);

document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (link) {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);

        window.location.hash = targetId;
    }
});

function smoothScrollTo(element) {
    const targetPosition = element.getBoundingClientRect().top + window.scrollY;
    const startPosition = window.scrollY;
    const distance = targetPosition - startPosition;
    const duration = 1000;
    let start = null;

    function animation(currentTime) {
        if (start === null) start = currentTime;
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);

        const easeOutCubic = 1 - Math.pow(1 - progress, 3);
        window.scrollTo(0, startPosition + distance * easeOutCubic);

        if (progress < 1) {
            requestAnimationFrame(animation);
        }
    }

    requestAnimationFrame(animation);
}

function highlightElement(element) {
    element.classList.add('highlight');
    setTimeout(() => {
        element.classList.remove('highlight');
    }, 2000);
}

window.addEventListener('load', () => {
    const hash = window.location.hash.substring(1);
    if (hash) {
        window.scrollTo(0, 0);

        setTimeout(() => {
            const target = document.getElementById(hash);
            if (target) {
                smoothScrollTo(target);
                setTimeout(() => {
                    highlightElement(target);
                }, 800);
            }
        }, 50);
    }
});
