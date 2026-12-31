const main = document.querySelector('main');
const sections = Array.from(main.children);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function currentPage() {
    const position = Math.round(main.scrollTop / main.clientHeight);
    return Math.max(0, Math.min(position, sections.length - 1));
}

function goTo(index) {
    const section = sections[Math.max(0, Math.min(index, sections.length - 1))];
    main.scrollTo({
        top: section.offsetTop,
        behavior: reducedMotion.matches ? 'auto' : 'smooth'
    });
}

let visible;
function refresh() {
    const active = sections[currentPage()];
    if (active === visible) return;
    visible?.classList.remove('visible');
    active.classList.add('visible');
    visible = active;
}

main.addEventListener('scroll', refresh, { passive: true });
window.addEventListener('resize', refresh);
refresh();

const keys = {
    ArrowRight: 1, ArrowDown: 1, PageDown: 1,
    ArrowLeft: -1, ArrowUp: -1, PageUp: -1,
    Home: -sections.length, End: sections.length
};

document.addEventListener('keydown', event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    goTo(currentPage() + keys[event.key]);
});

// Let native scroll snapping handle vertical gestures and leave pinch zoom alone.
let start;
main.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });
main.addEventListener('touchcancel', () => {
    start = null;
}, { passive: true });
main.addEventListener('touchend', event => {
    const first = start;
    start = null;
    if (!first || window.visualViewport?.scale > 1.03) return;
    const dx = first.clientX - event.changedTouches[0].clientX;
    const dy = first.clientY - event.changedTouches[0].clientY;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 2.4) {
        goTo(currentPage() + Math.sign(dx));
    }
}, { passive: true });
