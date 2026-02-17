import { useParams, Link } from 'react-router-dom';
import { books } from '../data/books';
import { useI18n } from '../i18n/I18nContext';

export default function BookDetailPage() {
  const { t } = useI18n();
  const { id } = useParams();
  const book = books.find(b => b.id === parseInt(id));

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-bg">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Livro não encontrado</h1>
          <Link to="/books" className="text-gray-400 hover:text-white underline">
            {t('ui.back')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 min-h-screen bg-dark-bg">
      <div className="max-w-4xl mx-auto px-4">
        <Link to="/books" className="inline-block text-gray-400 hover:text-white mb-8 transition">
          ← {t('ui.back')}
        </Link>

        <div className="bg-dark-card border border-dark-border rounded-lg overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/3 bg-black p-8">
              <img
                src={book.cover}
                alt={book.title}
                className="w-full rounded shadow-lg"
              />
            </div>

            <div className="md:w-2/3 p-12">
              <h1 className="text-3xl font-black text-white mb-4">{book.title}</h1>
              <div className="text-gray-400 mb-6">
                <p><span className="font-semibold">Ano:</span> {book.year}</p>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Informações detalhadas sobre o livro {book.title}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}