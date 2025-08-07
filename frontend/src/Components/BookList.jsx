function BookList({ books, onEdit, onDelete }) {
    return (
        <div className="bg-white rounded shadow">
            <div className="p-4 border-b">
                <h2 className="text-xl font-bold">Books</h2>
            </div>

            {books.length === 0 ? (
                <div className="p-4 text-center text-gray-500">
                    No books found
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                        <tr>
                            <th className="p-3 text-left">Book Title</th>
                            <th className="p-3 text-left">Author</th>
                            <th className="p-3 text-left">Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {books.map((book) => (
                            <tr key={book.id} className="border-t hover:bg-gray-50">
                                <td className="p-3">{book.title}</td>
                                <td className="p-3">{book.author}</td>
                                <td className="p-3">
                                    <button
                                        onClick={() => onEdit(book)}
                                        className="text-blue-600 hover:underline mr-2"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => onDelete(book.id)}
                                        className="text-red-600 hover:underline"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default BookList;