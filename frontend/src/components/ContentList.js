'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Search, Plus, Pin, Tag, Grid, List, SlidersHorizontal } from 'lucide-react';

export default function ContentList({
  items, type, title, onSearch, onTagFilter, onStatusFilter,
  tags, statusOptions, loading, searchQuery, selectedTag, selectedStatus,
}) {
  const [view, setView] = useState('grid');

  const tagColors = ['#58a6ff','#c9a84c','#3fb950','#bc8cff','#ff7b72','#79c0ff','#d2a8ff'];
  const getTagColor = (name) => tagColors[name.charCodeAt(0) % tagColors.length];

  return (
    <div>
      {/* Header */}
      <div className="flex items-start justify-between mb-8 animate-enter">
        <div>
          <div className="gold-line mb-3" />
          <h1 className="font-serif text-4xl font-bold" style={{ color: '#e6d9c7' }}>{title}</h1>
          <p className="text-sm mt-1" style={{ color: '#6e7681', fontFamily: 'var(--font-dm-sans)' }}>
            {items.length} item{items.length !== 1 ? 's' : ''}
          </p>
        </div>
        <Link
          href={`/${type}s/new`}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 hover:brightness-110"
          style={{
            background: 'linear-gradient(135deg, #c9a84c, #8f6d46)',
            color: '#0d1117',
            fontFamily: 'var(--font-dm-sans)',
          }}
        >
          <Plus size={16} />
          New {type}
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6 animate-enter animate-enter-delay-1">
        {/* Search */}
        <div className="relative flex-1 min-w-48">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#6e7681' }} />
          <input
            type="text"
            placeholder={`Search ${type}s...`}
            value={searchQuery}
            onChange={e => onSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm border border-border-dark bg-navy-light outline-none transition-colors"
            style={{
              color: '#e6d9c7',
              fontFamily: 'var(--font-dm-sans)',
              caretColor: '#c9a84c',
            }}
            onFocus={e => e.target.style.borderColor = '#c9a84c'}
            onBlur={e => e.target.style.borderColor = '#30363d'}
          />
        </div>

        {/* Tag filter */}
        {tags?.length > 0 && (
          <select
            value={selectedTag}
            onChange={e => onTagFilter(e.target.value)}
            className="px-3 py-2.5 rounded-lg text-sm border border-border-dark bg-navy-light outline-none"
            style={{ color: selectedTag ? '#c9a84c' : '#6e7681', fontFamily: 'var(--font-dm-sans)' }}
          >
            <option value="">All Tags</option>
            {tags.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
          </select>
        )}

        {/* Status filter */}
        {statusOptions && (
          <select
            value={selectedStatus}
            onChange={e => onStatusFilter(e.target.value)}
            className="px-3 py-2.5 rounded-lg text-sm border border-border-dark bg-navy-light outline-none"
            style={{ color: selectedStatus ? '#c9a84c' : '#6e7681', fontFamily: 'var(--font-dm-sans)' }}
          >
            <option value="">All Status</option>
            {statusOptions.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        )}

        {/* View toggle */}
        <div className="flex gap-1 p-1 rounded-lg border border-border-dark bg-navy-light">
          {[
            { v: 'grid', icon: Grid },
            { v: 'list', icon: List },
          ].map(({ v, icon: Icon }) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className="p-1.5 rounded transition-colors"
              style={{ background: view === v ? '#30363d' : 'transparent', color: view === v ? '#c9a84c' : '#6e7681' }}
            >
              <Icon size={15} />
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-2 border-border-dark border-t-gold rounded-full animate-spin"
            style={{ borderTopColor: '#c9a84c' }} />
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{ background: '#21262d', border: '1px dashed #30363d' }}>
            <Plus size={24} style={{ color: '#6e7681' }} />
          </div>
          <p className="font-serif text-xl" style={{ color: '#e6d9c7' }}>Nothing here yet</p>
          <p className="text-sm mt-1 mb-4" style={{ color: '#6e7681', fontFamily: 'var(--font-dm-sans)' }}>
            Start building your collection
          </p>
          <Link href={`/${type}s/new`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium"
            style={{ background: '#c9a84c20', color: '#c9a84c', border: '1px solid #c9a84c30', fontFamily: 'var(--font-dm-sans)' }}>
            <Plus size={14} />
            Add {type}
          </Link>
        </div>
      ) : (
        <div className={view === 'grid'
          ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4'
          : 'flex flex-col gap-3'
        }>
          {items.map((item, i) => (
            <ItemCard key={item.id} item={item} type={type} view={view}
              delay={i * 0.04} getTagColor={getTagColor} />
          ))}
        </div>
      )}
    </div>
  );
}

function ItemCard({ item, type, view, delay, getTagColor }) {
  const statusColors = {
    want_to_read: '#6e7681', reading: '#c9a84c', completed: '#3fb950', abandoned: '#f85149',
  };

  const excerpt = (item.content || item.notes || item.summary || '').slice(0, 120);

  return (
    <Link
      href={`/${type}s/${item.id}`}
      className="card-hover block p-4 rounded-xl border border-border-dark bg-navy-light animate-enter cursor-pointer"
      style={{ animationDelay: `${delay}s`, opacity: 0 }}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-serif text-base font-semibold leading-snug flex-1"
          style={{ color: '#e6d9c7' }}>
          {item.title}
        </h3>
        <div className="flex items-center gap-1.5 shrink-0">
          {item.is_pinned && <Pin size={13} style={{ color: '#c9a84c' }} />}
          {item.is_read === false && (
            <span className="w-2 h-2 rounded-full" style={{ background: '#3fb950' }} />
          )}
        </div>
      </div>

      {item.author && (
        <p className="text-xs mb-2" style={{ color: '#8b949e', fontFamily: 'var(--font-dm-sans)' }}>
          {item.author}
        </p>
      )}

      {excerpt && (
        <p className="text-sm leading-relaxed line-clamp-2 mb-3" style={{ color: '#6e7681', fontFamily: 'var(--font-dm-sans)' }}>
          {excerpt}
        </p>
      )}

      <div className="flex items-center justify-between mt-auto pt-2 border-t border-border-dark">
        <div className="flex flex-wrap gap-1">
          {(item.tags || []).slice(0, 3).map(tag => (
            <span key={tag.id} className="text-xs px-2 py-0.5 rounded-full"
              style={{
                background: `${getTagColor(tag.name)}18`,
                color: getTagColor(tag.name),
                fontFamily: 'var(--font-dm-sans)',
              }}>
              {tag.name}
            </span>
          ))}
        </div>
        {item.status && (
          <span className="text-xs px-2 py-0.5 rounded-full"
            style={{
              background: `${statusColors[item.status]}18`,
              color: statusColors[item.status],
              fontFamily: 'var(--font-dm-sans)',
            }}>
            {item.status_display}
          </span>
        )}
        {item.rating && (
          <span className="text-xs" style={{ color: '#c9a84c' }}>
            {'★'.repeat(item.rating)}{'☆'.repeat(5 - item.rating)}
          </span>
        )}
      </div>
    </Link>
  );
}
