import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const ListedBooks = () => {
  const navigate = useNavigate();

  // 📌 STATES
  const [tab, setTab] = useState("read");
  const [sortBy, setSortBy] = useState("");

  // 📌 LOCAL STORAGE DATA
  const readBooks = JSON.parse(localStorage.getItem("read")) || [];
  const wishlistBooks =
    JSON.parse(localStorage.getItem("wishlist")) || [];

  // 📌 SORT + FILTER LOGIC
  const displayedBooks = useMemo(() => {
    let books =
      tab === "read" ? readBooks : wishlistBooks;

    if (sortBy === "rating") {
      return [...books].sort(
        (a, b) => b.rating - a.rating
      );
    }

    if (sortBy === "pages") {
      return [...books].sort(
        (a, b) => b.totalPages - a.totalPages
      );
    }

    if (sortBy === "year") {
      return [...books].sort(
        (a, b) =>
          b.yearOfPublishing - a.yearOfPublishing
      );
    }

    return books;
  }, [tab, sortBy, readBooks, wishlistBooks]);

  return (
    <div className="w-11/12 max-w-[1171px] mx-auto py-6 md:py-10">

      {/* TITLE */}
      <h1 className="text-2xl md:text-4xl font-bold text-center mb-6 md:mb-8">
        Listed Books
      </h1>

      {/* SORT DROPDOWN */}
      <div className="flex justify-center md:justify-end mb-6">
        <select
          onChange={(e) => setSortBy(e.target.value)}
          className="border px-4 py-2 rounded-md focus:outline-none w-full md:w-auto"
        >
          <option value="">Sort By</option>
          <option value="rating">Rating</option>
          <option value="pages">
            Number of Pages
          </option>
          <option value="year">
            Published Year
          </option>
        </select>
      </div>

      {/* TABS */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">

        <button
          onClick={() => setTab("read")}
          className={`w-full md:w-auto px-5 py-2 rounded transition ${
            tab === "read"
              ? "bg-green-500 text-white"
              : "bg-gray-200"
          }`}
        >
          Read Books
        </button>

        <button
          onClick={() => setTab("wishlist")}
          className={`w-full md:w-auto px-5 py-2 rounded transition ${
            tab === "wishlist"
              ? "bg-green-500 text-white"
              : "bg-gray-200"
          }`}
        >
          Wishlist Books
        </button>

      </div>

      {/* EMPTY STATE */}
      {displayedBooks.length === 0 ? (
        <p className="text-center text-gray-500 text-lg mt-10">
          No books found
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {displayedBooks.map((book) => (
            <div
              key={book.bookId}
              className="border rounded-2xl p-4 md:p-5 bg-white shadow-sm hover:shadow-lg transition duration-300"
            >

              {/* IMAGE */}
              <div className="bg-[#F3F3F3] rounded-xl flex justify-center items-center h-[220px] p-4">
                <img
                  src={book.image}
                  alt={book.bookName}
                  className="max-h-[180px] w-full object-contain"
                />
              </div>

              {/* TAGS */}
              <div className="flex flex-wrap gap-2 mt-4">
                {book.tags?.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs bg-green-100 text-green-600 px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* INFO */}
              <h2 className="text-lg md:text-xl font-bold mt-3 break-words">
                {book.bookName}
              </h2>

              <p className="text-sm text-gray-600 mt-1 break-words">
                By: {book.author}
              </p>

              <p className="text-sm text-gray-500 mt-1">
                Category: {book.category}
              </p>

              {/* DETAILS */}
              <div className="text-sm text-gray-500 mt-3 space-y-1">
                <p>Pages: {book.totalPages}</p>
                <p className="break-words">
                  Publisher: {book.publisher}
                </p>
                <p>
                  Year: {book.yearOfPublishing}
                </p>
                <p>Rating: ⭐ {book.rating}</p>
              </div>

              {/* BUTTON */}
              <button
                onClick={() =>
                  navigate(`/book/${book.bookId}`)
                }
                className="mt-5 w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
              >
                View Details
              </button>

            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default ListedBooks;
