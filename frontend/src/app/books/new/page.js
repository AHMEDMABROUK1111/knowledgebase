'use client';
import { useRouter } from 'next/navigation';
import ContentForm from '../../../components/ContentForm';
import { createBook } from '../../../utils/api';
import toast from 'react-hot-toast';

export default function NewBook() {
  const router = useRouter();
  const handleSubmit = async (form) => {
    await createBook(form);
    toast.success('Book added!');
    router.push('/books');
  };
  return <ContentForm type="book" title="Add Book" onSubmit={handleSubmit} />;
}
