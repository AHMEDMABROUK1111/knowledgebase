from django.contrib import admin
from .models import Tag, Notebook, Book, Article


@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    list_display = ['name', 'color']
    search_fields = ['name']


@admin.register(Notebook)
class NotebookAdmin(admin.ModelAdmin):
    list_display = ['title', 'is_pinned', 'created', 'updated']
    list_filter = ['is_pinned', 'tags']
    search_fields = ['title', 'content']
    filter_horizontal = ['tags']


@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display = ['title', 'author', 'status', 'rating', 'is_pinned', 'created']
    list_filter = ['status', 'is_pinned', 'tags']
    search_fields = ['title', 'author']
    filter_horizontal = ['tags']


@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ['title', 'author', 'publication', 'is_read', 'is_pinned', 'saved_date']
    list_filter = ['is_read', 'is_pinned', 'tags']
    search_fields = ['title', 'author', 'publication']
    filter_horizontal = ['tags']
