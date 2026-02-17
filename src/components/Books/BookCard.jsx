import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className="block group">
      <div className="e-card">
        <div className="aspect-[2/3] bg-[#070A0F] overflow-hidden">
          <img
            src={book.cover}
            alt={book.title}
            className="w-full h-full object-cover transition-transform duration-200 ease-snappy group-hover:scale-[1.04]"
            loading="lazy"
          />
        </div>
        <div className="p-4">
          <h3 className="text-sm font-semibold text-gray-100 group-hover:text-white line-clamp-2 transition">
            {book.title}
          </h3>
          <p className="text-gray-500 text-xs mt-1">{book.year}</p>
        </div>
      </div>
    </Link>
  );
}
