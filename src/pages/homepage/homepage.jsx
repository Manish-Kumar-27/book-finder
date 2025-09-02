import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./homepage.css";

function Homepage() {
    const [query, setQuery] = useState("");
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;

        setLoading(true);
        setError("");
        setBooks([]);

        try {
            const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`);
            const data = await res.json();
            if (data.docs && data.docs.length > 0) {
                setBooks(data.docs.slice(0, 20));
            } else {
                setError("No results found.");
            }
        } catch (err) {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="homepage">
            <h1 className="title"> Book Finder</h1>

            <form onSubmit={handleSearch} className="searchBar">
                <input
                    type="text"
                    placeholder="Search by title, author, subject..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>

            {loading && <p>Loading...</p>}
            {error && <p className="error">{error}</p>}

            <div className="results">
                {books.map((book, index) => (
                    <Link to={`/book/${book.key.replace("/works/", "")}`} key={index} className="book-card">
                        <div>
                            <img
                                src={
                                    book.cover_i
                                        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                                        : book.isbn && book.isbn.length > 0
                                            ? `https://covers.openlibrary.org/b/isbn/${book.isbn[0]}-M.jpg`
                                            : "https://www.huber-online.com/daisy_website_files/product_img/no-image.jpg"
                                }
                                alt={book.title}
                            />
                            <h2 >{book.title}</h2>
                            <p>Author(s): {book.author_name?.join(", ") || "Unknown"}</p>
                            <p>First Published: {book.first_publish_year || "N/A"}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div >
    );
}



export default Homepage;