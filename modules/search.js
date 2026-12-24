
import { ul, inputSearch } from "./dom.js";

export function initSearch() {

    inputSearch.addEventListener('input', (e) => {
        const text = e.target.value.trim().toLowerCase();

        // 1 count matches:
        let found = 0;         

        ul.querySelectorAll('li:not(.nothing)').forEach(li => {

            // 2 avoids crashes if don’t have .name
            const nameElement = li.querySelector('.name');  
            if(!nameElement) {
                return;
            }

            const match = nameElement.textContent
            .toLowerCase()
            .includes(text);

            li.style.display = match ? 'flex' : 'none';

            // 3 count matches
            if(match) {                       
                found++;
            }
        });

        //  4 textMessage:
        let textMessage = ul.querySelector('.nothing');

        if (found === 0 && text !== '') {
            if (!textMessage) {
                textMessage = document.createElement('li');
                textMessage.className = 'nothing';
                textMessage.textContent = '“No books found! Enter a correct name.”';
                ul.appendChild(textMessage);
            }
        } 
        else if (textMessage) {
            textMessage.remove();
        }

        // input is empty, show books:
        if (text === '') {
            ul.querySelectorAll('li:not(.nothing)').forEach(li => {
                li.style.display = 'flex';
            });

        }

    });

}
