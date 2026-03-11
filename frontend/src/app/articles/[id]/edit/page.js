'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { getArticle, updateArticle } from '../../../../utils/api';
import ContentForm from '../../../../components/ContentForm';
import toast from 'react-hot-toast';

export default function EditArticle() {
  const router = useRouter();
  const { id } = useParams();
  const [initial, setInitial] = useState(null);

  useEffect(() => {
    getArticle(id).then(r => {
      const d = r.data;
      setInitial({ ...d, tag_ids: d.tags.map(t => t.id) });
    });
  }, [id]);

  const handleSubmit = async (form) => {
    await updateArticle(id, form);
    toast.success('Article updated!');
    router.push(`/articles/${id}`);
  };

  if (!initial) return (
    <div className="flex justify-center items-center min-h-96">
      <div className="w-8 h-8 border-2 border-border-dark border-t-gold rounded-full animate-spin" style={{ borderTopColor: '#c9a84c' }} />
    </div>
  );

  return <ContentForm type="article" title="Edit Article" initial={initial} onSubmit={handleSubmit} />;
}
