import bookImg2 from '../assets/book2.png';
import bookImg3 from '../assets/book3.png';
import bookImg4 from '../assets/book4.png';
import bookImg5 from '../assets/book5.png';
import bookImg6 from '../assets/book6.png';


const books = [
  {
    bookId: 1,
    bookName: "The Silent Patient",
    author: "Alex Michaelides",
    image: bookImg2,
    review: "A gripping psychological thriller about a woman who stops speaking after a tragic incident.",
    totalPages: 325,
    rating: 4.5,
    category: "Thriller",
    tags: ["Suspense", "Psychological"],
    publisher: "Celadon Books",
    yearOfPublishing: 2019
  },
  {
    bookId: 2,
    bookName: "Atomic Habits",
    author: "James Clear",
    image: bookImg6,
    review: "Small habits that create big life changes through consistency and discipline.",
    totalPages: 320,
    rating: 4.8,
    category: "Self-Help",
    tags: ["Habits", "Productivity"],
    publisher: "Avery",
    yearOfPublishing: 2018
  },
  {
    bookId: 3,
    bookName: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    image: bookImg3,
    review: "A boy discovers he is a wizard and starts his magical journey at Hogwarts.",
    totalPages: 309,
    rating: 4.9,
    category: "Fantasy",
    tags: ["Magic", "Adventure"],
    publisher: "Bloomsbury",
    yearOfPublishing: 1997
  },
  {
    bookId: 4,
    bookName: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    image: bookImg4,
    review: "Teaches financial intelligence and how money works in real life.",
    totalPages: 336,
    rating: 4.6,
    category: "Finance",
    tags: ["Money", "Investment"],
    publisher: "Plata Publishing",
    yearOfPublishing: 1997
  },
  {
    bookId: 5,
    bookName: "The Alchemist",
    author: "Paulo Coelho",
    image: bookImg5,
    review: "A journey of following dreams and discovering life’s true meaning.",
    totalPages: 208,
    rating: 4.7,
    category: "Philosophy",
    tags: ["Inspiration", "Journey"],
    publisher: "HarperOne",
    yearOfPublishing: 1988
  },
  {
    bookId: 6,
    bookName: "It Ends With Us",
    author: "Colleen Hoover",
    image: bookImg2,
    review: "A powerful story about love, pain, and difficult emotional choices.",
    totalPages: 384,
    rating: 4.4,
    category: "Romance",
    tags: ["Love", "Drama"],
    publisher: "Atria Books",
    yearOfPublishing: 2016
  }
];

export default books;
