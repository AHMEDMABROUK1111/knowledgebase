from rest_framework import serializers
from .models import Tag, Notebook, Book, Article


class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = ['id', 'name', 'color']


class NotebookSerializer(serializers.ModelSerializer):
    tags = TagSerializer(many=True, read_only=True)
    tag_ids = serializers.PrimaryKeyRelatedField(
        many=True, write_only=True, queryset=Tag.objects.all(), source='tags', required=False
    )

    class Meta:
        model = Notebook
        fields = ['id', 'title', 'content', 'summary', 'tags', 'tag_ids', 'is_pinned', 'created', 'updated']


class BookSerializer(serializers.ModelSerializer):
    tags = TagSerializer(many=True, read_only=True)
    tag_ids = serializers.PrimaryKeyRelatedField(
        many=True, write_only=True, queryset=Tag.objects.all(), source='tags', required=False
    )
    status_display = serializers.CharField(source='get_status_display', read_only=True)

    class Meta:
        model = Book
        fields = [
            'id', 'title', 'author', 'isbn', 'notes', 'summary',
            'status', 'status_display', 'rating', 'tags', 'tag_ids',
            'cover_url', 'is_pinned', 'created', 'updated'
        ]


class ArticleSerializer(serializers.ModelSerializer):
    tags = TagSerializer(many=True, read_only=True)
    tag_ids = serializers.PrimaryKeyRelatedField(
        many=True, write_only=True, queryset=Tag.objects.all(), source='tags', required=False
    )

    class Meta:
        model = Article
        fields = [
            'id', 'title', 'source_url', 'author', 'publication',
            'summary', 'notes', 'tags', 'tag_ids',
            'is_read', 'is_pinned', 'saved_date', 'created', 'updated'
        ]
