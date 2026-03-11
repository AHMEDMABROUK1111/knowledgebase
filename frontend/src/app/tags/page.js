'use client';
import { useEffect, useState } from 'react';
import { getTags, createTag, deleteTag } from '../../utils/api';
import { Plus, Trash2, Tag } from 'lucide-react';
import toast from 'react-hot-toast';

const PRESET_COLORS = ['#58a6ff','#c9a84c','#3fb950','#bc8cff','#ff7b72','#79c0ff','#d2a8ff','#ffa657','#39d353'];

export default function TagsPage() {
  const [tags, setTags] = useState([]);
  const [name, setName] = useState('');
  const [color, setColor] = useState('#c9a84c');
  const [loading, setLoading] = useState(true);

  const fetchTags = async () => {
    const res = await getTags();
    setTags(res.data.results || res.data);
    setLoading(false);
  };

  useEffect(() => { fetchTags(); }, []);

  const handleCreate = async () => {
    if (!name.trim()) { toast.error('Tag name required'); return; }
    await createTag({ name: name.trim(), color });
    setName('');
    toast.success('Tag created!');
    fetchTags();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete tag? It will be removed from all items.')) return;
    await deleteTag(id);
    toast.success('Tag deleted');
    fetchTags();
  };

  return (
    <div className="animate-enter max-w-2xl">
      <div className="mb-8">
        <div className="gold-line mb-3" />
        <h1 className="font-serif text-4xl font-bold mb-2" style={{ color: '#e6d9c7' }}>Tags</h1>
        <p className="text-sm" style={{ color: '#6e7681', fontFamily: 'var(--font-dm-sans)' }}>
          Organize your content with tags
        </p>
      </div>

      {/* Create form */}
      <div className="p-5 rounded-xl border border-border-dark bg-navy-light mb-8">
        <p className="text-sm font-medium mb-3" style={{ color: '#8b949e', fontFamily: 'var(--font-dm-sans)' }}>Create New Tag</p>
        <div className="flex gap-3">
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleCreate()}
            placeholder="Tag name..."
            className="flex-1 px-3 py-2.5 rounded-lg border border-border-dark bg-deep-navy text-sm outline-none"
            style={{ color: '#e6d9c7', fontFamily: 'var(--font-dm-sans)', caretColor: '#c9a84c' }}
            onFocus={e => e.target.style.borderColor = '#c9a84c'}
            onBlur={e => e.target.style.borderColor = '#30363d'}
          />
          <button
            onClick={handleCreate}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium hover:brightness-110 transition-all"
            style={{ background: 'linear-gradient(135deg, #c9a84c, #8f6d46)', color: '#0d1117', fontFamily: 'var(--font-dm-sans)' }}
          >
            <Plus size={15} />
            Create
          </button>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {PRESET_COLORS.map(c => (
            <button key={c} onClick={() => setColor(c)}
              className="w-6 h-6 rounded-full transition-transform hover:scale-110"
              style={{ background: c, outline: color === c ? `2px solid ${c}` : 'none', outlineOffset: '2px' }}
            />
          ))}
        </div>
      </div>

      {/* Tags list */}
      {loading ? (
        <div className="flex justify-center py-8">
          <div className="w-8 h-8 border-2 border-border-dark border-t-gold rounded-full animate-spin" style={{ borderTopColor: '#c9a84c' }} />
        </div>
      ) : tags.length === 0 ? (
        <div className="text-center py-16">
          <Tag size={32} style={{ color: '#30363d', margin: '0 auto 12px' }} />
          <p style={{ color: '#6e7681', fontFamily: 'var(--font-dm-sans)' }}>No tags yet. Create your first one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {tags.map((tag, i) => (
            <div key={tag.id} className="flex items-center justify-between p-3 rounded-xl border border-border-dark bg-navy-light animate-enter"
              style={{ animationDelay: `${i * 0.04}s`, opacity: 0 }}>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ background: tag.color }} />
                <span className="text-sm font-medium" style={{ color: '#e6d9c7', fontFamily: 'var(--font-dm-sans)' }}>{tag.name}</span>
              </div>
              <button onClick={() => handleDelete(tag.id)} className="p-1 rounded hover:bg-deep-navy transition-colors"
                style={{ color: '#6e7681' }}
                onMouseEnter={e => e.currentTarget.style.color = '#f85149'}
                onMouseLeave={e => e.currentTarget.style.color = '#6e7681'}>
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
