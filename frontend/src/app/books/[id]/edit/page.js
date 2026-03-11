'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { getBook, updateBook } from '../../../../utils/api';
import ContentForm from '../../../../components/ContentForm';
import toast from 'react-hot-toast';

export default function EditBook() {
  const router = useRouter();
  const { id } = useParams();
  const [initial, setInitial] = useState(null);

  useEffect(() => {
    getBook(id).then(r => {
      const d = r.data;
      setInitial({ ...d, tag_ids: d.tags.map(t => t.id), rating: d.rating || '' });
    });
  }, [id]);

  const handleSubmit = async (form) => {
    await updateBook(id, { ...form, rating: form.rating || null });
    toast.success('Book updated!');
    router.push(`/books/${id}`);
  };

  if (!initial) return (
    <div className="flex justify-center items-center min-h-96">
      <div className="w-8 h-8 border-2 border-border-dark border-t-gold rounded-full animate-spin" style={{ borderTopColor: '#c9a84c' }} />
    </div>
  );

  return <ContentForm type="book" title="Edit Book" initial={initial} onSubmit={handleSubmit} />;
}
