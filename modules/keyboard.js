
let currentIndex = -1;

export function initKeyboardNavigation() {

    document.addEventListener('keydown', (e) => {
        const validKeys = ['ArrowDown', 'ArrowUp', 'Enter'];

        if (!validKeys.includes(e.key)) {
            return;
        }

        const items = [...document.querySelectorAll('#book-list ul li')]
            .filter(li => (
                li.style.display !== 'none' &&
                !li.classList.contains('empty') &&
                !li.classList.contains('hidden-text')
            ));

        if (items.length === 0) {
            return;
        }

        e.preventDefault();

        // remove previous selection:
        items.forEach(li => 
            li.classList.remove('selected')
        );

        if (e.key === 'ArrowDown') {
            currentIndex = (currentIndex + 1) % items.length;
        }

        if (e.key === 'ArrowUp') {
            currentIndex = (currentIndex - 1 + items.length) % items.length;
        }

        if (currentIndex >= 0) {
            items[currentIndex].classList.add('selected');
            items[currentIndex].scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });
        }

        if (e.key === 'Enter' && currentIndex >= 0) {
            const selected = items[currentIndex];
            const editBtn = selected.querySelector('.edit');

            if (editBtn) editBtn.click();

        }
    });
}
