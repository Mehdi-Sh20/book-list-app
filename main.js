
import { initAddBook } from "./modules/addBook.js";
import { loadBooks } from "./modules/loadBooks.js";
import { initSearch } from "./modules/search.js";
import { initHideBooksMessage, initCheckboxHideMessage } from "./modules/hideBooks.js";
import { initEditDelete, checkEmptyList } from "./modules/editDelete.js";
import { initKeyboardNavigation } from "./modules/keyboard.js"
import "./modules/closeSeaarchBox.js";


async function init() {
    await loadBooks();
    
    checkEmptyList();
    initAddBook();
    initSearch();
    initHideBooksMessage();
    initCheckboxHideMessage();
    initEditDelete();
    initKeyboardNavigation();
}

init();
