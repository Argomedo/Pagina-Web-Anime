import { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams, NavLink, Link } from 'react-router-dom';
import { Search, Menu, Tv, Globe, LogIn, UserPlus, LogOut, User, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import './Header.css';

export default function Header() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { language, changeLanguage, t } = useLanguage();
  const { user, logout } = useAuth();

  const queryParam = searchParams.get('q') || '';
  const [localQuery, setLocalQuery] = useState(queryParam);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const langMenuRef = useRef(null);
  const userMenuRef = useRef(null);

  useEffect(() => { setLocalQuery(queryParam); }, [queryParam]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target)) setShowLangMenu(false);
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setShowUserMenu(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (localQuery.trim()) navigate(`/?q=${encodeURIComponent(localQuery.trim())}`);
    else navigate('/');
  };

  const handleLogoClick = () => setLocalQuery('');

  const languages = [
    { code: 'es', label: 'Español' },
    { code: 'en', label: 'English' },
    { code: 'fr', label: 'Français' },
    { code: 'zh', label: '中文' },
    { code: 'ja', label: '日本語' }
  ];

  return (
    <header className="header glass-panel">
      <div className="container header-content">
        {/* Logo */}
        <Link to="/" onClick={handleLogoClick} className="logo-container">
          <div className="logo-icon"><Tv size={24} color="#FFFFFF" /></div>
          <span className="logo-text">Nekorank</span>
        </Link>

        {/* Search */}
        <form className="search-form" onSubmit={handleSubmit}>
          <div className="search-input-wrapper">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder={t('common', 'searchPlaceholder')}
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </form>

        <div className="header-actions">
          {/* Nav Links */}
          <nav className="desktop-nav">
            <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive && !queryParam ? 'active' : ''}`}>
              {t('nav', 'discover')}
            </NavLink>
            <NavLink to="/top-characters" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {t('nav', 'topCharacters')}
            </NavLink>
            <NavLink to="/seasonal" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {t('nav', 'seasonal')}
            </NavLink>
          </nav>

          {/* Auth Buttons */}
          {user ? (
            <div className="user-menu-wrapper" ref={userMenuRef}>
              <button className="user-btn" onClick={() => setShowUserMenu(!showUserMenu)}>
                <div className="user-avatar">{user.username?.charAt(0).toUpperCase()}</div>
                <span className="user-name">{user.username}</span>
                <ChevronDown size={16} />
              </button>
              {showUserMenu && (
                <div className="user-dropdown glass-panel">
                  <div className="user-dropdown-header">
                    <div className="user-avatar large">{user.username?.charAt(0).toUpperCase()}</div>
                    <div>
                      <p className="dropdown-username">{user.username}</p>
                      <p className="dropdown-email">{user.email}</p>
                    </div>
                  </div>
                  <div className="user-dropdown-divider"></div>
                  <Link to="/profile" className="dropdown-item" onClick={() => setShowUserMenu(false)}>
                    <User size={16} /> {t('auth', 'profile')}
                  </Link>
                  <button className="dropdown-item danger" onClick={() => { logout(); setShowUserMenu(false); navigate('/'); }}>
                    <LogOut size={16} /> {t('auth', 'logout')}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn-auth-outline">
                <LogIn size={16} />
                {t('auth', 'login')}
              </Link>
              <Link to="/register" className="btn-auth-filled">
                <UserPlus size={16} />
                {t('auth', 'register')}
              </Link>
            </div>
          )}

          {/* Language Selector */}
          <div className="language-selector" ref={langMenuRef}>
            <button className="lang-btn" onClick={() => setShowLangMenu(!showLangMenu)} title="Change Language">
              <Globe size={20} />
              <span className="lang-code">{language.toUpperCase()}</span>
            </button>
            {showLangMenu && (
              <div className="lang-menu glass-panel">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    className={`lang-option ${language === lang.code ? 'active' : ''}`}
                    onClick={() => { changeLanguage(lang.code); setShowLangMenu(false); }}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button className="mobile-menu-btn"><Menu size={24} /></button>
        </div>
      </div>
    </header>
  );
}
