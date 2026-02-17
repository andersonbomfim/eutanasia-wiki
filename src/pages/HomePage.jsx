import { Link } from 'react-router-dom';
import { families } from '../data/families';
import { books } from '../data/books';
import { useI18n } from '../i18n/I18nContext';

export default function HomePage() {
  const { t } = useI18n();
  const featuredFamilies = families.slice(0, 8);
  const featuredBooks = books.slice(0, 6);

  return (
    <div>
      {/* HERO */}
      <section
        className="relative h-[90vh] bg-cover bg-center"
        style={{ backgroundImage: 'url(/assets/images/background.png)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-dark-bg" />

        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 w-full">
            <div className="max-w-3xl">
              <p className="text-gray-400 tracking-[0.25em] text-xs md:text-sm mb-6">
                {t('home.strap')}
              </p>

              <h1 className="text-5xl md:text-7xl font-black text-gray-100 tracking-tight leading-[0.95]">
                EUTANÁSIA
              </h1>

              <p className="text-gray-300 mt-6 text-lg md:text-xl leading-relaxed max-w-2xl">
                {t('home.lead')}
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  to="/families"
                  className="group inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/10 bg-black/25 backdrop-blur-sm text-gray-100 hover:bg-black/40 hover:border-white/20 transition duration-200 ease-snappy"
                >
                  {t('home.ctaFamilies')}
                  <span className="transition-transform duration-200 ease-snappy group-hover:translate-x-1">→</span>
                </Link>

                <Link
                  to="/books"
                  className="group inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/10 bg-transparent text-gray-200 hover:bg-white/5 hover:border-white/20 transition duration-200 ease-snappy"
                >
                  {t('home.ctaBooks')}
                  <span className="transition-transform duration-200 ease-snappy group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAMÍLIAS */}
      <section className="py-20 bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-gray-100 tracking-tight">
                {t('home.familiesTitle')}
              </h2>
              <p className="text-gray-400 mt-6 text-lg leading-relaxed max-w-xl">
                {t('home.familiesCopy')}
              </p>

              <div className="mt-10">
                <Link
                  to="/families"
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-xl border border-white/10 bg-white/5 text-gray-100 hover:bg-white/10 hover:border-white/20 transition duration-200 ease-snappy"
                >
                  {t('home.familiesOpen')} <span>→</span>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {featuredFamilies.map((f) => (
                <Link
                  key={f.id}
                  to={`/families/${f.id}`}
                  className="e-card p-4 flex items-center justify-center bg-[#070A0F]"
                  aria-label={`Abrir família ${f.name}`}
                >
                  <img
                    src={f.coat}
                    alt={f.name}
                    className="w-full h-full object-contain grayscale-hover"
                    loading="lazy"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LIVROS */}
      <section className="py-20 bg-dark-card">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-gray-100 tracking-tight">
                {t('home.sagaTitle')}
              </h2>
              <p className="text-gray-400 mt-4 text-lg max-w-2xl">
                {t('home.sagaCopy')}
              </p>
            </div>

            <Link
              to="/books"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-xl border border-white/10 bg-white/5 text-gray-100 hover:bg-white/10 hover:border-white/20 transition duration-200 ease-snappy"
            >
              {t('home.sagaOpen')} <span>→</span>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {featuredBooks.map((b) => (
              <Link key={b.id} to={`/books/${b.id}`} className="block group">
                <div className="e-card">
                  <div className="aspect-[2/3] bg-[#070A0F] overflow-hidden">
                    <img
                      src={b.cover}
                      alt={b.title}
                      className="w-full h-full object-cover transition-transform duration-200 ease-snappy group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-gray-100 line-clamp-2 group-hover:text-white transition">
                      {b.title}
                    </p>
                    <p className="text-[11px] text-gray-500 mt-1">{b.year}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ATALHOS */}
      <section className="py-20 bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <Link to="/characters" className="block group">
              <div className="e-card h-80 flex items-end p-10 bg-[#070A0F]">
                <div>
                  <h3 className="text-3xl md:text-4xl font-black text-gray-100 group-hover:text-white transition">
                    {t('home.charactersTitle')}
                  </h3>
                  <p className="text-gray-400 mt-3 max-w-md">
                    {t('home.charactersCopy')}
                  </p>
                  <p className="mt-6 text-gray-300 group-hover:text-gray-100 transition">
                    {t('home.openFiles')} <span className="inline-block transition-transform duration-200 ease-snappy group-hover:translate-x-1">→</span>
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/timeline" className="block group">
              <div className="e-card h-80 flex items-end p-10 bg-[#070A0F]">
                <div>
                  <h3 className="text-3xl md:text-4xl font-black text-gray-100 group-hover:text-white transition">
                    {t('home.timelineTitle')}
                  </h3>
                  <p className="text-gray-400 mt-3 max-w-md">
                    {t('home.timelineCopy')}
                  </p>
                  <p className="mt-6 text-gray-300 group-hover:text-gray-100 transition">
                    {t('home.viewEvents')} <span className="inline-block transition-transform duration-200 ease-snappy group-hover:translate-x-1">→</span>
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
