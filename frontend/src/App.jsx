import { useState, useEffect } from 'react';
import { getBooks, createBook, updateBook, deleteBook } from './api';
import BookList from './Components/BookList.jsx';
import BookForm from './Components/BookForm.jsx';

function App() {
    const [books, setBooks] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingBook, setEditingBook] = useState(null);
    const [loading, setLoading] = useState(true);

    // Load books when app starts
    useEffect(() => {
        loadBooks();
    }, []);

    async function loadBooks() {
        try {
            const response = await getBooks();
            setBooks(response.data);
        } catch (error) {
            alert('Error loading books');
        } finally {
            setLoading(false);
        }
    }

    async function handleSave(bookData) {
        try {
            if (editingBook) {
                await updateBook(editingBook.id, bookData);
            } else {
                await createBook(bookData);
            }
            loadBooks();
            setShowForm(false);
            setEditingBook(null);
        } catch (error) {
            alert('Error saving book');
        }
    }

    function handleEdit(book) {
        setEditingBook(book);
        setShowForm(true);
    }

    async function handleDelete(id) {
        if (confirm('Delete this book?')) {
            try {
                await deleteBook(id);
                loadBooks();
            } catch (error) {
                alert('Error deleting book');
            }
        }
    }

    function handleCancel() {
        setShowForm(false);
        setEditingBook(null);
    }

    function handleAddNew() {
        setEditingBook(null);
        setShowForm(true);
    }

    if (loading) {
        return <div className="p-8">Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-100">
            <div className="container mx-auto p-8">
                <h1 className="text-3xl font-bold mb-8">Book Management</h1>

                {showForm ? (
                    <BookForm
                        book={editingBook}
                        onSave={handleSave}
                        onCancel={handleCancel}
                    />
                ) : (
                    <div>
                        <button
                            onClick={handleAddNew}
                            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mb-4"
                        >
                            Add New Book
                        </button>

                        <BookList
                            books={books}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}

export default App;