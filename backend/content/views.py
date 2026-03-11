from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Q
from .models import Tag, Notebook, Book, Article
from .serializers import TagSerializer, NotebookSerializer, BookSerializer, ArticleSerializer


class TagViewSet(viewsets.ModelViewSet):
    queryset = Tag.objects.all()
    serializer_class = TagSerializer


class NotebookViewSet(viewsets.ModelViewSet):
    queryset = Notebook.objects.prefetch_related('tags').all()
    serializer_class = NotebookSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'content', 'summary']
    ordering_fields = ['title', 'created', 'updated']

    def get_queryset(self):
        qs = super().get_queryset()
        tag = self.request.query_params.get('tag')
        pinned = self.request.query_params.get('pinned')
        if tag:
            qs = qs.filter(tags__name=tag)
        if pinned == 'true':
            qs = qs.filter(is_pinned=True)
        return qs

    @action(detail=True, methods=['patch'])
    def toggle_pin(self, request, pk=None):
        obj = self.get_object()
        obj.is_pinned = not obj.is_pinned
        obj.save()
        return Response({'is_pinned': obj.is_pinned})


class BookViewSet(viewsets.ModelViewSet):
    queryset = Book.objects.prefetch_related('tags').all()
    serializer_class = BookSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'author', 'notes', 'summary']
    ordering_fields = ['title', 'author', 'created', 'updated', 'rating']

    def get_queryset(self):
        qs = super().get_queryset()
        tag = self.request.query_params.get('tag')
        status_filter = self.request.query_params.get('status')
        pinned = self.request.query_params.get('pinned')
        if tag:
            qs = qs.filter(tags__name=tag)
        if status_filter:
            qs = qs.filter(status=status_filter)
        if pinned == 'true':
            qs = qs.filter(is_pinned=True)
        return qs

    @action(detail=True, methods=['patch'])
    def toggle_pin(self, request, pk=None):
        obj = self.get_object()
        obj.is_pinned = not obj.is_pinned
        obj.save()
        return Response({'is_pinned': obj.is_pinned})


class ArticleViewSet(viewsets.ModelViewSet):
    queryset = Article.objects.prefetch_related('tags').all()
    serializer_class = ArticleSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'author', 'publication', 'summary', 'notes']
    ordering_fields = ['title', 'created', 'saved_date']

    def get_queryset(self):
        qs = super().get_queryset()
        tag = self.request.query_params.get('tag')
        is_read = self.request.query_params.get('is_read')
        pinned = self.request.query_params.get('pinned')
        if tag:
            qs = qs.filter(tags__name=tag)
        if is_read is not None:
            qs = qs.filter(is_read=is_read == 'true')
        if pinned == 'true':
            qs = qs.filter(is_pinned=True)
        return qs

    @action(detail=True, methods=['patch'])
    def toggle_read(self, request, pk=None):
        obj = self.get_object()
        obj.is_read = not obj.is_read
        obj.save()
        return Response({'is_read': obj.is_read})

    @action(detail=True, methods=['patch'])
    def toggle_pin(self, request, pk=None):
        obj = self.get_object()
        obj.is_pinned = not obj.is_pinned
        obj.save()
        return Response({'is_pinned': obj.is_pinned})


from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET'])
def stats(request):
    return Response({
        'notebooks': Notebook.objects.count(),
        'books': Book.objects.count(),
        'articles': Article.objects.count(),
        'tags': Tag.objects.count(),
        'recent_notebooks': NotebookSerializer(
            Notebook.objects.order_by('-updated')[:5], many=True
        ).data,
        'recent_books': BookSerializer(
            Book.objects.order_by('-updated')[:5], many=True
        ).data,
        'recent_articles': ArticleSerializer(
            Article.objects.order_by('-created')[:5], many=True
        ).data,
    })


@api_view(['GET'])
def search_all(request):
    q = request.query_params.get('q', '')
    if not q:
        return Response({'notebooks': [], 'books': [], 'articles': []})
    
    notebooks = Notebook.objects.filter(
        Q(title__icontains=q) | Q(content__icontains=q) | Q(summary__icontains=q)
    )[:10]
    books = Book.objects.filter(
        Q(title__icontains=q) | Q(author__icontains=q) | Q(notes__icontains=q)
    )[:10]
    articles = Article.objects.filter(
        Q(title__icontains=q) | Q(summary__icontains=q) | Q(notes__icontains=q)
    )[:10]

    return Response({
        'notebooks': NotebookSerializer(notebooks, many=True).data,
        'books': BookSerializer(books, many=True).data,
        'articles': ArticleSerializer(articles, many=True).data,
    })
