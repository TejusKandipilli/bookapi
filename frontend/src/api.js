import axios from 'axios';

const API_URL = 'http://localhost:8080/api/books';

export function getBooks() {
    return axios.get(API_URL);
}

export function createBook(book) {
    return axios.post(API_URL, book);
}

export function updateBook(id, book) {
    return axios.put(`${API_URL}/${id}`, book);
}

export function deleteBook(id) {
    return axios.delete(`${API_URL}/${id}`);
}