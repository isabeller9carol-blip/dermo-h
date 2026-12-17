import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../config/siteConfig';
import { BrandMark } from './BrandMark';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-lavanda-borda/80 bg-branco-frio/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zona 1: Marca (elemento único em uma linha) */}
        <a
          href="#inicio"
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center rounded-md py-1 whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-85"
        >
          <BrandMark tone="dark" />
        </a>

        {/* Zona 2: Links de navegação (desktop) */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-semibold text-tinta-suave whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-azul after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-azul after:transition-transform after:duration-150 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Ação principal (desktop) / Botão de menu (mobile) */}
        <div className="flex items-center shrink-0">
          <a
            href="#ficha"
            className="hidden items-center justify-center rounded-full bg-lima px-5 py-2.5 text-sm font-semibold text-tinta whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-lima-hover active:scale-[0.98] lg:inline-flex"
          >
            Quero minha consultoria
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-lavanda-borda bg-white text-tinta transition-colors duration-150 hover:border-roxo hover:text-roxo lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" strokeWidth={1.75} /> : <Menu className="h-5 w-5" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* Menu móvel */}
      <div
        id="menu-mobile"
        hidden={!menuOpen}
        className="border-t border-lavanda-borda bg-white lg:hidden"
      >
        <nav
          aria-label="Navegação móvel"
          className="mx-auto flex max-w-[1160px] flex-col gap-1 px-5 py-4 sm:px-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl px-3 text-[15px] font-semibold text-tinta transition-colors duration-150 hover:bg-branco-frio hover:text-roxo"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#ficha"
            onClick={() => setMenuOpen(false)}
            className="mt-3 inline-flex min-h-[46px] items-center justify-center rounded-full bg-lima px-6 py-3 text-[15px] font-semibold text-tinta transition-colors duration-150 hover:bg-lima-hover"
          >
            Quero minha consultoria
          </a>
        </nav>
      </div>
    </header>
  );
}
