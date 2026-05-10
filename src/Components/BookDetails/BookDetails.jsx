import { useParams } from "react-router-dom";
import books from "../../data/books";
import Swal from "sweetalert2";

const BookDetails = () => {
  const { id } = useParams();

  const book = books.find((b) => b.bookId === parseInt(id));

  if (!book) {
    return (
      <p className="text-center mt-10 text-gray-500">
        Book not found
      </p>
    );
  }

  // 📌 Local Storage Data
  const readBooks = JSON.parse(localStorage.getItem("read")) || [];
  const wishlistBooks = JSON.parse(localStorage.getItem("wishlist")) || [];

  const isRead = readBooks.some((b) => b.bookId === book.bookId);
  const isWishlist = wishlistBooks.some((b) => b.bookId === book.bookId);

  // 📌 READ FUNCTION
  const handleRead = () => {
    if (isRead) {
      Swal.fire({
        icon: "info",
        title: "Already Added",
        text: "This book is already in Read list",
      });
      return;
    }

    const updated = [...readBooks, book];
    localStorage.setItem("read", JSON.stringify(updated));

    Swal.fire({
      icon: "success",
      title: "Success",
      text: "Added to Read list",
    });
  };

  // 📌 WISHLIST FUNCTION
  const handleWishlist = () => {
    if (isRead) {
      Swal.fire({
        icon: "warning",
        title: "Not Allowed",
        text: "This book is already in Read list",
      });
      return;
    }

    if (isWishlist) {
      Swal.fire({
        icon: "info",
        title: "Already Added",
        text: "This book is already in Wishlist",
      });
      return;
    }

    const updated = [...wishlistBooks, book];
    localStorage.setItem("wishlist", JSON.stringify(updated));

    Swal.fire({
      icon: "success",
      title: "Success",
      text: "Added to Wishlist",
    });
  };

  return (
    <div className="w-11/12 max-w-[1171px] mx-auto py-10">

      {/* TITLE */}
      <h1 className="text-4xl font-bold text-center mb-12">
        Book Details
      </h1>

      {/* MAIN CARD */}
      <div className="flex flex-col md:flex-row gap-10 border rounded-2xl p-6 bg-white shadow-sm">

        {/* IMAGE */}
        <div className="md:w-1/2 bg-[#F3F3F3] flex justify-center items-center rounded-xl p-8">
          <img
            src={book.image}
            alt={book.bookName}
            className="h-[420px] object-contain"
          />
        </div>

        {/* CONTENT */}
        <div className="md:w-1/2 space-y-4">

          <h2 className="text-3xl font-bold">{book.bookName}</h2>

          <p className="text-lg text-gray-600">
            By: {book.author}
          </p>

          <p className="text-gray-500 font-medium">
            Category: {book.category}
          </p>

          <p className="text-gray-700 leading-relaxed">
            {book.review}
          </p>

          {/* TAGS */}
          <div className="flex flex-wrap gap-2">
            {book.tags.map((tag, i) => (
              <span
                key={i}
                className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* DETAILS */}
          <div className="border-t pt-4 text-gray-600 space-y-1">

            <p>Pages: {book.totalPages}</p>
            <p>Publisher: {book.publisher}</p>
            <p>Year: {book.yearOfPublishing}</p>

            <p className="text-yellow-500 font-bold">
              ⭐ Rating: {book.rating}
            </p>

          </div>

          {/* BUTTONS */}
          <div className="flex gap-4 pt-4">

            <button
              onClick={handleRead}
              disabled={isRead}
              className={`w-full px-6 py-2 rounded-lg text-white ${
                isRead
                  ? "bg-green-300 cursor-not-allowed"
                  : "bg-green-500 hover:bg-green-600"
              }`}
            >
              Read
            </button>

            <button
              onClick={handleWishlist}
              disabled={isRead}
              className={`w-full px-6 py-2 rounded-lg text-white ${
                isRead
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gray-800 hover:bg-gray-900"
              }`}
            >
              Wishlist
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default BookDetails;
