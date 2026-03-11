'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen, FileText, Newspaper, LayoutDashboard,
  Tag, Search, Plus, Library
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { href: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/notebooks', icon: FileText, label: 'Notebooks' },
  { href: '/books', icon: BookOpen, label: 'Books' },
  { href: '/articles', icon: Newspaper, label: 'Articles' },
  { href: '/tags', icon: Tag, label: 'Tags' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 flex flex-col border-r border-border-dark bg-navy z-40">
      {/* Logo */}
      <div className="p-6 border-b border-border-dark">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #c9a84c, #8f6d46)' }}>
            <Library size={16} className="text-deep-navy" />
          </div>
          <div>
            <span className="font-serif text-xl font-bold text-gold-gradient tracking-wide">
              Arcana
            </span>
            <p className="text-xs text-text-secondary" style={{ color: '#6e7681', fontFamily: 'var(--font-dm-sans)' }}>
              Knowledge Base
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150
                ${isActive
                  ? 'text-gold bg-navy-light border border-border-dark'
                  : 'text-text-secondary hover:text-text-primary hover:bg-navy-light'
                }`}
              style={{
                color: isActive ? '#c9a84c' : '#8b949e',
                fontFamily: 'var(--font-dm-sans)',
              }}
            >
              <Icon size={16} strokeWidth={isActive ? 2 : 1.5} />
              {label}
              {isActive && (
                <span className="ml-auto w-1 h-4 rounded-full" style={{ background: '#c9a84c' }} />
              )}
            </Link>
          );
        })}

        {/* Quick add section */}
        <div className="pt-4 mt-4 border-t border-border-dark">
          <p className="px-3 mb-2 text-xs font-medium uppercase tracking-widest"
            style={{ color: '#6e7681', fontFamily: 'var(--font-dm-sans)' }}>
            Quick Add
          </p>
          {[
            { href: '/notebooks/new', label: 'New Notebook' },
            { href: '/books/new', label: 'New Book' },
            { href: '/articles/new', label: 'New Article' },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors duration-150"
              style={{ color: '#6e7681', fontFamily: 'var(--font-dm-sans)' }}
              onMouseEnter={e => e.currentTarget.style.color = '#c9a84c'}
              onMouseLeave={e => e.currentTarget.style.color = '#6e7681'}
            >
              <Plus size={14} />
              {label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border-dark">
        <p className="text-xs text-center" style={{ color: '#6e7681', fontFamily: 'var(--font-dm-sans)' }}>
          Personal Library
        </p>
      </div>
    </aside>
  );
}
