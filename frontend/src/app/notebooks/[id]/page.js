'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { getNotebook, updateNotebook, deleteNotebook, toggleNotebookPin } from '../../../utils/api';
import { ArrowLeft, Edit, Trash2, Pin, PinOff, Clock, Tag } from 'lucide-react';
import toast from 'react-hot-toast';
import ReactMarkdown from 'react-markdown';

const tagColors = ['#58a6ff','#c9a84c','#3fb950','#bc8cff','#ff7b72','#79c0ff','#d2a8ff'];
const getTagColor = (name) => tagColors[name.charCodeAt(0) % tagColors.length];

export default function NotebookDetail() {
  const router = useRouter();
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getNotebook(id).then(r => { setItem(r.data); setLoading(false); }).catch(() => router.push('/notebooks'));
  }, [id]);

  const handleDelete = async () => {
    if (!confirm('Delete this notebook?')) return;
    await deleteNotebook(id);
    toast.success('Notebook deleted');
    router.push('/notebooks');
  };

  const handlePin = async () => {
    const res = await toggleNotebookPin(id);
    setItem(i => ({ ...i, is_pinned: res.data.is_pinned }));
    toast.success(res.data.is_pinned ? 'Pinned!' : 'Unpinned');
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-96">
      <div className="w-8 h-8 border-2 border-border-dark border-t-gold rounded-full animate-spin" style={{ borderTopColor: '#c9a84c' }} />
    </div>
  );

  const updatedAt = new Date(item.updated).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="animate-enter max-w-3xl">
      {/* Nav */}
      <div className="flex items-center gap-3 mb-8">
        <Link href="/notebooks" className="p-2 rounded-lg border border-border-dark hover:bg-navy-light transition-colors" style={{ color: '#6e7681' }}>
          <ArrowLeft size={16} />
        </Link>
        <div className="flex-1" />
        <button onClick={handlePin} className="p-2 rounded-lg border border-border-dark hover:bg-navy-light transition-colors"
          style={{ color: item.is_pinned ? '#c9a84c' : '#6e7681' }}>
          {item.is_pinned ? <Pin size={16} /> : <PinOff size={16} />}
        </button>
        <Link href={`/notebooks/${id}/edit`} className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-dark hover:bg-navy-light transition-colors text-sm"
          style={{ color: '#8b949e', fontFamily: 'var(--font-dm-sans)' }}>
          <Edit size={14} /> Edit
        </Link>
        <button onClick={handleDelete} className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-dark hover:bg-navy-light transition-colors text-sm"
          style={{ color: '#f85149', fontFamily: 'var(--font-dm-sans)' }}>
          <Trash2 size={14} /> Delete
        </button>
      </div>

      {/* Header */}
      <div className="mb-8">
        <div className="gold-line mb-4" />
        <h1 className="font-serif text-4xl font-bold leading-tight mb-3" style={{ color: '#e6d9c7' }}>{item.title}</h1>
        {item.summary && (
          <p className="text-base leading-relaxed mb-4" style={{ color: '#8b949e', fontFamily: 'var(--font-dm-sans)' }}>{item.summary}</p>
        )}
        <div className="flex items-center flex-wrap gap-3">
          <div className="flex items-center gap-1.5" style={{ color: '#6e7681' }}>
            <Clock size={13} />
            <span className="text-xs" style={{ fontFamily: 'var(--font-dm-sans)' }}>Updated {updatedAt}</span>
          </div>
          {item.tags.map(tag => (
            <span key={tag.id} className="text-xs px-2.5 py-1 rounded-full"
              style={{ background: `${getTagColor(tag.name)}18`, color: getTagColor(tag.name), border: `1px solid ${getTagColor(tag.name)}30`, fontFamily: 'var(--font-dm-sans)' }}>
              {tag.name}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      {item.content ? (
        <div className="p-6 rounded-xl border border-border-dark bg-navy-light">
          <div className="markdown-body">
            <ReactMarkdown>{item.content}</ReactMarkdown>
          </div>
        </div>
      ) : (
        <div className="p-8 rounded-xl border border-dashed border-border-dark text-center">
          <p style={{ color: '#6e7681', fontFamily: 'var(--font-dm-sans)' }}>No content yet.</p>
          <Link href={`/notebooks/${id}/edit`} className="text-sm mt-2 inline-block hover:underline" style={{ color: '#c9a84c', textUnderlineOffset: '3px' }}>
            Add content →
          </Link>
        </div>
      )}
    </div>
  );
}
