
import { checkBox, ul } from "./dom.js";
import { deleteBook, updateBook } from "./api.js";

export function checkEmptyList() {

    const list = ul;

    const alreadyExists = list.querySelector('.empty');

    if (list.children.length === 0 && !checkBox.checked && !alreadyExists) { 
        
        const li = document.createElement("li");
        li.className = "empty";
        li.textContent = "No books added yet!";
        list.appendChild(li);
    }
}


export function initEditDelete() {

    ul.addEventListener('click', (e) => {

        const li = e.target.closest('li');
        if(!li) return;

        const spanName = li.querySelector('.name');

        if (!spanName) {
            return;
        }
        
        const bookId = spanName.dataset.id;

        if(e.target.classList.contains('delete')) {

            deleteBook(bookId)
            .then(() => {
                li.remove();
                checkEmptyList();  
            })
            .catch(error => {
                console.error("Delete failed:",error);
            })

        }

        if(e.target.classList.contains('edit')) {

            const currentName = spanName.textContent;

            const input = document.createElement('input');
            input.type = 'text';
            input.value = currentName;
            input.className = 'edit-input';

            li.replaceChild(input,spanName);
            input.focus();

            let cancelled = false;

            const saveEdit = () => {

                if(cancelled) return;

                const newName = input.value.trim();

                if(!newName || newName === currentName) {

                    if(li.contains(input)) {

                        li.replaceChild(spanName,input);
                    }

                return;
                }

                updateBook(bookId,newName).then(data => {

                    spanName.textContent = data.BookName;

                    if(li.contains(input)) {

                        li.replaceChild(spanName,input);
                    }
                })
                .catch(error => {
                    console.error("Edit failed:", error);

                    if(li.contains(input)) {

                        li.replaceChild(spanName,input);
                    }
                });

            };

            input.addEventListener('blur', saveEdit);

            input.addEventListener('keydown', (e) => {

                if(e.key === 'Escape') {

                    cancelled = true;
                    li.replaceChild(spanName,input);
                    return;
                }

                if(e.key === 'Enter') {
                    saveEdit();
                }

            });

        }

    });

}
