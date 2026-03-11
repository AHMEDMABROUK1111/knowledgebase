'use client';
import { useEffect, useState, useCallback } from 'react';
import { getArticles, getTags } from '../../utils/api';
import ContentList from '../../components/ContentList';

const STATUS_OPTIONS = [
  { value: 'false', label: 'Unread' },
  { value: 'true', label: 'Read' },
];

export default function ArticlesPage() {
  const [items, setItems] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  const fetchData = useCallback(async () => {
    setLoading(true);
    const params = {};
    if (search) params.search = search;
    if (selectedTag) params.tag = selectedTag;
    if (selectedStatus !== '') params.is_read = selectedStatus;
    const [res, tagRes] = await Promise.all([getArticles(params), getTags()]);
    setItems(res.data.results || res.data);
    setTags(tagRes.data.results || tagRes.data);
    setLoading(false);
  }, [search, selectedTag, selectedStatus]);

  useEffect(() => { fetchData(); }, [fetchData]);

  return (
    <ContentList
      items={items}
      type="article"
      title="Articles"
      tags={tags}
      loading={loading}
      searchQuery={search}
      selectedTag={selectedTag}
      selectedStatus={selectedStatus}
      statusOptions={STATUS_OPTIONS}
      onSearch={setSearch}
      onTagFilter={setSelectedTag}
      onStatusFilter={setSelectedStatus}
    />
  );
}
