'use client';
import { useRouter } from 'next/navigation';
import ContentForm from '../../../components/ContentForm';
import { createNotebook } from '../../../utils/api';
import toast from 'react-hot-toast';

export default function NewNotebook() {
  const router = useRouter();
  const handleSubmit = async (form) => {
    await createNotebook(form);
    toast.success('Notebook created!');
    router.push('/notebooks');
  };
  return <ContentForm type="notebook" title="New Notebook" onSubmit={handleSubmit} />;
}
