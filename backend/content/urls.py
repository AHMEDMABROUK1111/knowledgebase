from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'notebooks', views.NotebookViewSet, basename='notebook')
router.register(r'books', views.BookViewSet, basename='book')
router.register(r'articles', views.ArticleViewSet, basename='article')
router.register(r'tags', views.TagViewSet, basename='tag')

urlpatterns = [
    path('', include(router.urls)),
    path('stats/', views.stats, name='stats'),
    path('search/', views.search_all, name='search'),
]
