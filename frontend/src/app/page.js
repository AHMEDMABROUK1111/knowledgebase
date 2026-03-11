'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getStats } from '../utils/api';
import { FileText, BookOpen, Newspaper, Tag, Pin, ExternalLink, Clock } from 'lucide-react';

const statusColors = {
  want_to_read: '#6e7681',
  reading: '#c9a84c',
  completed: '#3fb950',
  abandoned: '#f85149',
};

function StatCard({ label, value, icon: Icon, href, color }) {
  return (
    <Link href={href} className="card-hover block p-5 rounded-xl border border-border-dark bg-navy-light cursor-pointer animate-enter">
      <div className="flex items-center justify-between mb-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
          <Icon size={18} style={{ color }} />
        </div>
        <ExternalLink size={14} style={{ color: '#6e7681' }} />
      </div>
      <div className="text-3xl font-bold font-serif" style={{ color: '#e6d9c7' }}>{value}</div>
      <div className="text-sm mt-1" style={{ color: '#6e7681', fontFamily: 'var(--font-dm-sans)' }}>{label}</div>
    </Link>
  );
}

function RecentCard({ item, type }) {
  const href = `/${type}s/${item.id}`;
  const time = new Date(item.updated || item.created).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric',
  });

  return (
    <Link href={href} className="card-hover flex items-start gap-3 p-3 rounded-lg border border-border-dark bg-navy-light cursor-pointer">
      <div className="w-1 self-stretch rounded-full mt-1"
        style={{ background: type === 'notebook' ? '#58a6ff' : type === 'book' ? '#c9a84c' : '#3fb950' }} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate" style={{ color: '#e6d9c7', fontFamily: 'var(--font-dm-sans)' }}>
          {item.title}
        </p>
        {item.author && (
          <p className="text-xs mt-0.5 truncate" style={{ color: '#6e7681' }}>{item.author}</p>
        )}
        <div className="flex items-center gap-1 mt-1">
          <Clock size={10} style={{ color: '#6e7681' }} />
          <span className="text-xs" style={{ color: '#6e7681' }}>{time}</span>
          {item.is_pinned && <Pin size={10} style={{ color: '#c9a84c' }} className="ml-1" />}
          {item.status && (
            <span className="ml-1 text-xs px-1.5 py-0 rounded-full" style={{
              background: `${statusColors[item.status]}20`,
              color: statusColors[item.status],
              fontFamily: 'var(--font-dm-sans)',
            }}>
              {item.status_display}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStats().then(r => {
      setStats(r.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center min-h-96">
      <div className="w-8 h-8 border-2 border-border-dark border-t-gold rounded-full animate-spin"
        style={{ borderTopColor: '#c9a84c' }} />
    </div>
  );

  return (
    <div>
      {/* Header */}
      <div className="mb-10 animate-enter">
        <div className="gold-line mb-4" />
        <h1 className="font-serif text-4xl font-bold mb-2" style={{ color: '#e6d9c7' }}>
          Your Library
        </h1>
        <p className="text-base" style={{ color: '#6e7681', fontFamily: 'var(--font-dm-sans)' }}>
          Personal knowledge base — curated, annotated, remembered.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard label="Notebooks" value={stats?.notebooks ?? 0} icon={FileText} href="/notebooks" color="#58a6ff" />
        <StatCard label="Books" value={stats?.books ?? 0} icon={BookOpen} href="/books" color="#c9a84c" />
        <StatCard label="Articles" value={stats?.articles ?? 0} icon={Newspaper} href="/articles" color="#3fb950" />
        <StatCard label="Tags" value={stats?.tags ?? 0} icon={Tag} href="/tags" color="#bc8cff" />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {[
          { key: 'recent_notebooks', type: 'notebook', label: 'Recent Notebooks', color: '#58a6ff' },
          { key: 'recent_books', type: 'book', label: 'Recent Books', color: '#c9a84c' },
          { key: 'recent_articles', type: 'article', label: 'Recent Articles', color: '#3fb950' },
        ].map(({ key, type, label, color }, i) => (
          <div key={key} className="animate-enter" style={{ animationDelay: `${i * 0.08}s` }}>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-serif text-base font-semibold" style={{ color: '#e6d9c7' }}>
                {label}
              </h2>
              <Link href={`/${type}s`} className="text-xs hover:underline transition-colors"
                style={{ color, fontFamily: 'var(--font-dm-sans)', textUnderlineOffset: '3px' }}>
                View all →
              </Link>
            </div>
            <div className="space-y-2">
              {(stats?.[key] ?? []).length === 0 ? (
                <div className="p-4 rounded-lg border border-dashed border-border-dark text-center">
                  <p className="text-sm" style={{ color: '#6e7681', fontFamily: 'var(--font-dm-sans)' }}>
                    Nothing yet
                  </p>
                  <Link href={`/${type}s/new`} className="text-xs mt-1 inline-block hover:underline"
                    style={{ color, fontFamily: 'var(--font-dm-sans)', textUnderlineOffset: '3px' }}>
                    Add your first {type} →
                  </Link>
                </div>
              ) : (
                (stats?.[key] ?? []).map(item => (
                  <RecentCard key={item.id} item={item} type={type} />
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
