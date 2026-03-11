'use client';
import { useRouter } from 'next/navigation';
import ContentForm from '../../../components/ContentForm';
import { createArticle } from '../../../utils/api';
import toast from 'react-hot-toast';

export default function NewArticle() {
  const router = useRouter();
  const handleSubmit = async (form) => {
    await createArticle(form);
    toast.success('Article saved!');
    router.push('/articles');
  };
  return <ContentForm type="article" title="Save Article" onSubmit={handleSubmit} />;
}
