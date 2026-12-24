
import { addBookToList } from "./addBook.js";
import { getBooks } from "./api.js";

export async function loadBooks() {

    const loader = document.getElementById("loader");
    const button = document.querySelector(".button");

    try {
        loader.classList.remove("hidden"); 
        button.disabled = true;
        
        const books = await getBooks();    

        books.forEach(book => (
            addBookToList(book)
        ));

        return books;
    } 
    catch(error) {
        console.error("Load failed:", error);
        return [];
    }
    finally {
        loader.classList.add("hidden"); 
        button.disabled = false;
    }
}
