
import { ul, inputText, button } from "./dom.js";
import { addBook } from "./api.js";

export function addBookToList(book) {

    const li = document.createElement('li');
    li.className = 'list';

    const spanName = document.createElement('span');
    spanName.className = 'name';
    spanName.textContent = book.BookName;
    spanName.dataset.id = book.Id;

    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'actions';

    const editBtn = document.createElement('span');
    editBtn.className = 'edit';
    editBtn.textContent = 'Edit';

    const deleteBtn = document.createElement('span');
    deleteBtn.className = 'delete';
    deleteBtn.textContent = 'Delete';

    actionsDiv.append(editBtn, deleteBtn);
    li.append(spanName, actionsDiv);
    ul.appendChild(li);

    li.scrollIntoView({
        behavior:"smooth",
        block:"end"
    });
        
}

export function initAddBook() {

    button.addEventListener('click', async (e) => {
        e.preventDefault();

        const bookName = inputText.value.trim();

        if(!bookName) {
            return alert("Please enter book name!");
        }

        if([...ul.children].some(li => {
            const name = li.querySelector('.name');
            return name && name.textContent.toLowerCase() === bookName.toLowerCase();
        })) {
            return alert("The name of the book already exists!");
        }

        inputText.value='';

        try{
            const book = await addBook(bookName);

            const empty = ul.querySelector(".empty");
            if (empty) {
                empty.remove();
            }

            addBookToList(book);
            // REMOVE search message:
            const nothingMsg = ul.querySelector('.nothing');
            if (nothingMsg) nothingMsg.remove();

            // remove hidden-text message:
            const hiddenMsg = ul.querySelector('.hidden-text');
            if (hiddenMsg) hiddenMsg.remove();

            // show all books:
            ul.querySelectorAll('li').forEach(li => {
                if (!li.classList.contains('nothing') && !li.classList.contains('empty')) {
                    li.style.display = 'flex';
                }
            });

            inputText.focus();
        }
        catch(error) {
            console.log("Add failed");
        }


        // checkbox turn it off:
        const checkBox = document.getElementById('ck');

        if (checkBox && checkBox.checked) {
            checkBox.checked = false;

            // remove hidden message:
            const hiddenMsg = ul.querySelector('.hidden-text');
            if (hiddenMsg) {
                hiddenMsg.remove();
            }
            // show all books:
            ul.querySelectorAll('li').forEach(li => {
                if (!li.classList.contains('nothing') &&
                    !li.classList.contains('empty')) {
                    li.style.display = 'flex';
                }
            });
        }

    });


    inputText.addEventListener('keydown', (e) => {

        if(e.key === 'Enter' && inputText.value.trim() !== '') {
            e.preventDefault();
            button.click();
        }
    });

    inputText.addEventListener('input', () => {        
        button.disabled = inputText.value.trim() === '';
    });

    // focuse behaviour simple:
    inputText.addEventListener('focus', () => {

        const message = ul.querySelector('.nothing');
        if (message) {
            message.remove();
        }
    });
}
