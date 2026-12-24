
// All server communication:

const BASE_URL = 'http://localhost:3000/api/books';

export const getBooks = async () => {

    const res = await fetch(BASE_URL);

    if(!res.ok) {
        throw new Error("Fetch error");
    }

    return await res.json();
};


export const addBook = async (bookName) => {

    const res = await fetch(BASE_URL, {
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify({ bookName })
    });

    if(!res.ok) {
        throw new Error("Add failed");
    }

    return await res.json();
};


export const deleteBook = async (id) => {

    await fetch(`${BASE_URL}/${id}`, {
        method:'DELETE'
    });
};


export const updateBook = async (id, bookName) => {

    const res = await fetch(`${BASE_URL}/${id}`, {
        method:'PUT',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify({bookName})
    });

    return await res.json();
};
