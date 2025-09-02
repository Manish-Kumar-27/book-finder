import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./bookdetails.css";

export default function BookDetails() {
    const { id } = useParams();
    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBook = async () => {
            try {
                const res = await fetch(`https://openlibrary.org/works/${id}.json`);
                const data = await res.json();
                setBook(data);
            } catch (err) {
                console.error("Error fetching book details:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchBook();
    }, [id]);

    if (loading) return <p>Loading book details...</p>;
    if (!book) return <p>Book not found.</p>;

    return (
        <div className="book-details">
            <Link to="/" className="back-btn">⬅ Back</Link>
            <h1>{book.title}</h1>
            {book.description && (
                <p className="desc">
                    {typeof book.description === "string" ? book.description : book.description.value}
                </p>
            )}
            <p><strong>First Published:</strong> {book.first_publish_date || "N/A"}</p>
            {book.covers && (
                <img
                    src={`https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`}
                    alt={book.title}
                    className="cover-img"
                />
            )}
        </div>
    );
}
