'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { getArticle, deleteArticle, toggleArticleRead, toggleArticlePin } from '../../../utils/api';
import { ArrowLeft, Edit, Trash2, Pin, PinOff, ExternalLink, CheckCircle, Circle } from 'lucide-react';
import toast from 'react-hot-toast';
import ReactMarkdown from 'react-markdown';

const tagColors = ['#58a6ff','#c9a84c','#3fb950','#bc8cff','#ff7b72','#79c0ff','#d2a8ff'];
const getTagColor = (name) => tagColors[name.charCodeAt(0) % tagColors.length];

export default function ArticleDetail() {
  const router = useRouter();
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getArticle(id).then(r => { setItem(r.data); setLoading(false); }).catch(() => router.push('/articles'));
  }, [id]);

  const handleDelete = async () => {
    if (!confirm('Delete this article?')) return;
    await deleteArticle(id);
    toast.success('Article deleted');
    router.push('/articles');
  };

  const handleRead = async () => {
    const res = await toggleArticleRead(id);
    setItem(i => ({ ...i, is_read: res.data.is_read }));
    toast.success(res.data.is_read ? 'Marked as read' : 'Marked as unread');
  };

  const handlePin = async () => {
    const res = await toggleArticlePin(id);
    setItem(i => ({ ...i, is_pinned: res.data.is_pinned }));
    toast.success(res.data.is_pinned ? 'Pinned!' : 'Unpinned');
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-96">
      <div className="w-8 h-8 border-2 border-border-dark border-t-gold rounded-full animate-spin" style={{ borderTopColor: '#c9a84c' }} />
    </div>
  );

  return (
    <div className="animate-enter max-w-3xl">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/articles" className="p-2 rounded-lg border border-border-dark hover:bg-navy-light transition-colors" style={{ color: '#6e7681' }}>
          <ArrowLeft size={16} />
        </Link>
        <div className="flex-1" />
        <button onClick={handleRead} className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-dark hover:bg-navy-light transition-colors text-sm"
          style={{ color: item.is_read ? '#3fb950' : '#6e7681', fontFamily: 'var(--font-dm-sans)' }}>
          {item.is_read ? <CheckCircle size={14} /> : <Circle size={14} />}
          {item.is_read ? 'Read' : 'Mark Read'}
        </button>
        <button onClick={handlePin} className="p-2 rounded-lg border border-border-dark hover:bg-navy-light transition-colors"
          style={{ color: item.is_pinned ? '#c9a84c' : '#6e7681' }}>
          {item.is_pinned ? <Pin size={16} /> : <PinOff size={16} />}
        </button>
        <Link href={`/articles/${id}/edit`} className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-dark hover:bg-navy-light transition-colors text-sm"
          style={{ color: '#8b949e', fontFamily: 'var(--font-dm-sans)' }}>
          <Edit size={14} /> Edit
        </Link>
        <button onClick={handleDelete} className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-dark hover:bg-navy-light transition-colors text-sm"
          style={{ color: '#f85149', fontFamily: 'var(--font-dm-sans)' }}>
          <Trash2 size={14} /> Delete
        </button>
      </div>

      <div className="mb-8">
        <div className="gold-line mb-4" />
        <h1 className="font-serif text-4xl font-bold mb-3 leading-tight" style={{ color: '#e6d9c7' }}>{item.title}</h1>
        <div className="flex flex-wrap items-center gap-3 mb-4">
          {item.author && <span style={{ color: '#8b949e', fontFamily: 'var(--font-dm-sans)' }}>by {item.author}</span>}
          {item.publication && (
            <span className="text-sm px-2 py-0.5 rounded" style={{ background: '#21262d', color: '#6e7681', fontFamily: 'var(--font-dm-sans)' }}>
              {item.publication}
            </span>
          )}
          {item.source_url && (
            <a href={item.source_url} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm hover:underline transition-colors"
              style={{ color: '#c9a84c', textUnderlineOffset: '3px', fontFamily: 'var(--font-dm-sans)' }}>
              <ExternalLink size={12} /> Read original
            </a>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {item.tags.map(tag => (
            <span key={tag.id} className="text-xs px-2.5 py-1 rounded-full"
              style={{ background: `${getTagColor(tag.name)}18`, color: getTagColor(tag.name), border: `1px solid ${getTagColor(tag.name)}30`, fontFamily: 'var(--font-dm-sans)' }}>
              {tag.name}
            </span>
          ))}
        </div>
      </div>

      {item.summary && (
        <div className="mb-6 p-4 rounded-xl border border-border-dark bg-navy-light">
          <p className="text-xs font-medium mb-2 uppercase tracking-widest" style={{ color: '#6e7681', fontFamily: 'var(--font-dm-sans)' }}>Summary</p>
          <p style={{ color: '#e6d9c7', fontFamily: 'var(--font-dm-sans)', lineHeight: '1.7' }}>{item.summary}</p>
        </div>
      )}

      {item.notes ? (
        <div className="p-6 rounded-xl border border-border-dark bg-navy-light">
          <p className="text-xs font-medium mb-4 uppercase tracking-widest" style={{ color: '#6e7681', fontFamily: 'var(--font-dm-sans)' }}>Notes</p>
          <div className="markdown-body">
            <ReactMarkdown>{item.notes}</ReactMarkdown>
          </div>
        </div>
      ) : (
        <div className="p-8 rounded-xl border border-dashed border-border-dark text-center">
          <p style={{ color: '#6e7681', fontFamily: 'var(--font-dm-sans)' }}>No notes yet.</p>
          <Link href={`/articles/${id}/edit`} className="text-sm mt-2 inline-block hover:underline" style={{ color: '#c9a84c', textUnderlineOffset: '3px' }}>
            Add notes →
          </Link>
        </div>
      )}
    </div>
  );
}
