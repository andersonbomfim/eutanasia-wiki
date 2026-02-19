import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="bg-dark-bg border-t border-dark-border py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-white mb-4">Sobre</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-white transition">{t('nav.home')}</Link></li>
              <li><Link to="/families" className="hover:text-white transition">{t('nav.families')}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-white mb-4">Conteúdo</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/characters" className="hover:text-white transition">{t('nav.characters')}</Link></li>
              <li><Link to="/books" className="hover:text-white transition">{t('nav.books')}</Link></li>
              <li><Link to="/aura" className="hover:text-white transition">{t('nav.aura', 'Aura')}</Link></li>
              <li><Link to="/sisa" className="hover:text-white transition">{t('nav.sisa', 'S.I.S.A.')}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-white mb-4">Arquivo</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/timeline" className="hover:text-white transition">{t('nav.timeline')}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-white mb-4">Eutanásia Wiki</h3>
            <p className="text-gray-400 text-sm">
              Enciclopédia oficial da saga Eutanásia de A. S. Bonfim
            </p>
          </div>
        </div>
        <div className="border-t border-dark-border pt-8 text-center text-gray-600 text-sm">
          © 2025 Eutanásia Wiki. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}