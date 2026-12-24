
import { ul, checkBox } from "./dom.js";
import { checkEmptyList } from "./editDelete.js";


export function initCheckboxHideMessage() {

    checkBox.addEventListener('change', () => {

        const textMessage = ul.querySelector('.hidden-text');

        if(checkBox.checked) {

            // Remove search message when hiding:
            const nothingMsg = ul.querySelector('.nothing');
            if (nothingMsg) nothingMsg.remove();


            if(!textMessage) {
                const li = document.createElement('li');
                li.className = "hidden-text";
                li.textContent = "📚 Book list now hidden!";
                ul.prepend(li);
            }    
        }
        else {
            if(textMessage) {
                textMessage.remove();
            }

            // also when showing again:
            const nothingMsg = ul.querySelector('.nothing');
            if (nothingMsg) nothingMsg.remove();

            checkEmptyList();
        }

    });

}


export function initHideBooksMessage() {

    checkBox.addEventListener('change', () => {

        ul.querySelectorAll('li').forEach( li => {

            if(!li.classList.contains('hidden-text')) {
                li.style.display = checkBox.checked ? 'none' : 'flex';
            }

        });

    });

}

