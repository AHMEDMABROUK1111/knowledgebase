'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getTags, createTag } from '../utils/api';
import { X, Plus, Save, Loader2, ArrowLeft, Tag } from 'lucide-react';
import toast from 'react-hot-toast';

const inputStyle = {
  width: '100%',
  padding: '10px 14px',
  background: '#161b22',
  border: '1px solid #30363d',
  borderRadius: '8px',
  color: '#e6d9c7',
  fontSize: '14px',
  fontFamily: 'var(--font-dm-sans)',
  outline: 'none',
  transition: 'border-color 0.15s',
};

function Input({ label, ...props }) {
  return (
    <div>
      {label && <label className="block text-sm font-medium mb-1.5" style={{ color: '#8b949e', fontFamily: 'var(--font-dm-sans)' }}>{label}</label>}
      <input
        {...props}
        style={inputStyle}
        onFocus={e => e.target.style.borderColor = '#c9a84c'}
        onBlur={e => e.target.style.borderColor = '#30363d'}
      />
    </div>
  );
}

function Textarea({ label, rows = 6, ...props }) {
  return (
    <div>
      {label && <label className="block text-sm font-medium mb-1.5" style={{ color: '#8b949e', fontFamily: 'var(--font-dm-sans)' }}>{label}</label>}
      <textarea
        {...props}
        rows={rows}
        style={{ ...inputStyle, resize: 'vertical', lineHeight: '1.7' }}
        onFocus={e => e.target.style.borderColor = '#c9a84c'}
        onBlur={e => e.target.style.borderColor = '#30363d'}
      />
    </div>
  );
}

function Select({ label, children, ...props }) {
  return (
    <div>
      {label && <label className="block text-sm font-medium mb-1.5" style={{ color: '#8b949e', fontFamily: 'var(--font-dm-sans)' }}>{label}</label>}
      <select
        {...props}
        style={inputStyle}
        onFocus={e => e.target.style.borderColor = '#c9a84c'}
        onBlur={e => e.target.style.borderColor = '#30363d'}
      >
        {children}
      </select>
    </div>
  );
}

export default function ContentForm({
  type, initial = {}, onSubmit, title
}) {
  const router = useRouter();
  const [form, setForm] = useState({
    title: '',
    content: '',
    summary: '',
    author: '',
    isbn: '',
    notes: '',
    status: 'want_to_read',
    rating: '',
    cover_url: '',
    source_url: '',
    publication: '',
    is_pinned: false,
    tag_ids: [],
    ...initial,
  });
  const [allTags, setAllTags] = useState([]);
  const [newTagName, setNewTagName] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getTags().then(r => setAllTags(r.data.results || r.data));
  }, []);

  const set = (key) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm(f => ({ ...f, [key]: val }));
  };

  const toggleTag = (id) => {
    setForm(f => ({
      ...f,
      tag_ids: f.tag_ids.includes(id)
        ? f.tag_ids.filter(t => t !== id)
        : [...f.tag_ids, id],
    }));
  };

  const addTag = async () => {
    if (!newTagName.trim()) return;
    try {
      const res = await createTag({ name: newTagName.trim(), color: '#c9a84c' });
      setAllTags(t => [...t, res.data]);
      setForm(f => ({ ...f, tag_ids: [...f.tag_ids, res.data.id] }));
      setNewTagName('');
    } catch {
      toast.error('Tag already exists or invalid');
    }
  };

  const handleSubmit = async () => {
    if (!form.title.trim()) { toast.error('Title is required'); return; }
    setSaving(true);
    try {
      await onSubmit(form);
    } catch (err) {
      toast.error('Failed to save. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const tagColors = ['#58a6ff','#c9a84c','#3fb950','#bc8cff','#ff7b72','#79c0ff','#d2a8ff'];
  const getTagColor = (name) => tagColors[name.charCodeAt(0) % tagColors.length];

  return (
    <div className="animate-enter max-w-3xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button onClick={() => router.back()} className="p-2 rounded-lg border border-border-dark hover:bg-navy-light transition-colors"
          style={{ color: '#6e7681' }}>
          <ArrowLeft size={16} />
        </button>
        <div>
          <div className="gold-line mb-2" />
          <h1 className="font-serif text-3xl font-bold" style={{ color: '#e6d9c7' }}>{title}</h1>
        </div>
      </div>

      <div className="space-y-5 p-6 rounded-xl border border-border-dark bg-navy-light">
        {/* Title - always shown */}
        <Input label="Title *" value={form.title} onChange={set('title')} placeholder={`${type} title...`} />

        {/* Notebook fields */}
        {type === 'notebook' && (
          <>
            <Input label="Summary" value={form.summary} onChange={set('summary')} placeholder="Brief description..." />
            <Textarea label="Content (Markdown supported)" rows={12} value={form.content} onChange={set('content')}
              placeholder="Start writing..." />
          </>
        )}

        {/* Book fields */}
        {type === 'book' && (
          <>
            <Input label="Author" value={form.author} onChange={set('author')} placeholder="Author name..." />
            <div className="grid grid-cols-2 gap-4">
              <Input label="ISBN" value={form.isbn} onChange={set('isbn')} placeholder="Optional..." />
              <Select label="Reading Status" value={form.status} onChange={set('status')}>
                <option value="want_to_read">Want to Read</option>
                <option value="reading">Currently Reading</option>
                <option value="completed">Completed</option>
                <option value="abandoned">Abandoned</option>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Select label="Rating (1–5)" value={form.rating} onChange={set('rating')}>
                <option value="">No rating</option>
                {[1,2,3,4,5].map(n => <option key={n} value={n}>{'★'.repeat(n)} {n}/5</option>)}
              </Select>
              <Input label="Cover URL" value={form.cover_url} onChange={set('cover_url')} placeholder="https://..." />
            </div>
            <Input label="Summary" value={form.summary} onChange={set('summary')} placeholder="Brief summary..." />
            <Textarea label="Notes (Markdown supported)" rows={10} value={form.notes} onChange={set('notes')}
              placeholder="Your notes, highlights, thoughts..." />
          </>
        )}

        {/* Article fields */}
        {type === 'article' && (
          <>
            <Input label="Source URL" value={form.source_url} onChange={set('source_url')} placeholder="https://..." />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Author" value={form.author} onChange={set('author')} placeholder="Author..." />
              <Input label="Publication" value={form.publication} onChange={set('publication')} placeholder="The Guardian..." />
            </div>
            <Textarea label="Summary" rows={4} value={form.summary} onChange={set('summary')} placeholder="What is this article about?" />
            <Textarea label="Notes (Markdown supported)" rows={8} value={form.notes} onChange={set('notes')} placeholder="Key quotes, reactions..." />
          </>
        )}

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#8b949e', fontFamily: 'var(--font-dm-sans)' }}>
            Tags
          </label>
          <div className="flex flex-wrap gap-2 mb-3">
            {allTags.map(tag => {
              const selected = form.tag_ids.includes(tag.id);
              const color = getTagColor(tag.name);
              return (
                <button key={tag.id} onClick={() => toggleTag(tag.id)}
                  className="px-3 py-1 rounded-full text-xs font-medium transition-all"
                  style={{
                    background: selected ? `${color}25` : '#21262d',
                    color: selected ? color : '#6e7681',
                    border: `1px solid ${selected ? color + '50' : '#30363d'}`,
                    fontFamily: 'var(--font-dm-sans)',
                  }}>
                  {selected ? '✓ ' : ''}{tag.name}
                </button>
              );
            })}
          </div>
          <div className="flex gap-2">
            <input
              value={newTagName}
              onChange={e => setNewTagName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addTag()}
              placeholder="Create new tag..."
              style={{ ...inputStyle, flex: 1, padding: '8px 12px', fontSize: '13px' }}
              onFocus={e => e.target.style.borderColor = '#c9a84c'}
              onBlur={e => e.target.style.borderColor = '#30363d'}
            />
            <button onClick={addTag} className="px-3 py-2 rounded-lg border border-border-dark hover:bg-navy-light transition-colors"
              style={{ color: '#c9a84c' }}>
              <Plus size={15} />
            </button>
          </div>
        </div>

        {/* Pinned */}
        <label className="flex items-center gap-3 cursor-pointer">
          <div className="relative">
            <input type="checkbox" className="sr-only" checked={form.is_pinned} onChange={set('is_pinned')} />
            <div className="w-10 h-5 rounded-full transition-colors"
              style={{ background: form.is_pinned ? '#c9a84c' : '#30363d' }}>
              <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 transition-transform"
                style={{ left: form.is_pinned ? '22px' : '2px' }} />
            </div>
          </div>
          <span className="text-sm" style={{ color: '#8b949e', fontFamily: 'var(--font-dm-sans)' }}>
            Pin to top
          </span>
        </label>

        {/* Actions */}
        <div className="flex gap-3 pt-2 border-t border-border-dark">
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all hover:brightness-110 disabled:opacity-50"
            style={{ background: 'linear-gradient(135deg, #c9a84c, #8f6d46)', color: '#0d1117', fontFamily: 'var(--font-dm-sans)' }}
          >
            {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
            {saving ? 'Saving...' : 'Save'}
          </button>
          <button onClick={() => router.back()} className="px-5 py-2.5 rounded-lg text-sm border border-border-dark hover:bg-navy-light transition-colors"
            style={{ color: '#6e7681', fontFamily: 'var(--font-dm-sans)' }}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
