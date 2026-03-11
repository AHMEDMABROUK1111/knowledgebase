'use client';
import { useEffect, useState, useCallback } from 'react';
import { getNotebooks, getTags } from '../../utils/api';
import ContentList from '../../components/ContentList';

export default function NotebooksPage() {
  const [items, setItems] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  const fetchData = useCallback(async () => {
    setLoading(true);
    const params = {};
    if (search) params.search = search;
    if (selectedTag) params.tag = selectedTag;
    const [res, tagRes] = await Promise.all([getNotebooks(params), getTags()]);
    setItems(res.data.results || res.data);
    setTags(tagRes.data.results || tagRes.data);
    setLoading(false);
  }, [search, selectedTag]);

  useEffect(() => { fetchData(); }, [fetchData]);

  return (
    <ContentList
      items={items}
      type="notebook"
      title="Notebooks"
      tags={tags}
      loading={loading}
      searchQuery={search}
      selectedTag={selectedTag}
      onSearch={setSearch}
      onTagFilter={setSelectedTag}
    />
  );
}
