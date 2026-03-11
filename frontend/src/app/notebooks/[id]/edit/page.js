'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { getNotebook, updateNotebook } from '../../../../utils/api';
import ContentForm from '../../../../components/ContentForm';
import toast from 'react-hot-toast';

export default function EditNotebook() {
  const router = useRouter();
  const { id } = useParams();
  const [initial, setInitial] = useState(null);

  useEffect(() => {
    getNotebook(id).then(r => {
      const d = r.data;
      setInitial({ ...d, tag_ids: d.tags.map(t => t.id) });
    });
  }, [id]);

  const handleSubmit = async (form) => {
    await updateNotebook(id, form);
    toast.success('Notebook updated!');
    router.push(`/notebooks/${id}`);
  };

  if (!initial) return (
    <div className="flex justify-center items-center min-h-96">
      <div className="w-8 h-8 border-2 border-border-dark border-t-gold rounded-full animate-spin" style={{ borderTopColor: '#c9a84c' }} />
    </div>
  );

  return <ContentForm type="notebook" title="Edit Notebook" initial={initial} onSubmit={handleSubmit} />;
}
