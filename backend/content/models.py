from django.db import models


class Tag(models.Model):
    name = models.CharField(max_length=50, unique=True)
    color = models.CharField(max_length=7, default='#6B7280')  # hex color

    def __str__(self):
        return self.name

    class Meta:
        ordering = ['name']


READING_STATUS = [
    ('want_to_read', 'Want to Read'),
    ('reading', 'Currently Reading'),
    ('completed', 'Completed'),
    ('abandoned', 'Abandoned'),
]

CONTENT_TYPE = [
    ('notebook', 'Notebook'),
    ('book', 'Book'),
    ('article', 'Article'),
]


class Notebook(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField(blank=True)
    summary = models.CharField(max_length=500, blank=True)
    tags = models.ManyToManyField(Tag, blank=True, related_name='notebooks')
    is_pinned = models.BooleanField(default=False)
    created = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title

    class Meta:
        ordering = ['-updated']


class Book(models.Model):
    title = models.CharField(max_length=200)
    author = models.CharField(max_length=100)
    isbn = models.CharField(max_length=20, blank=True)
    notes = models.TextField(blank=True)
    summary = models.CharField(max_length=500, blank=True)
    status = models.CharField(max_length=20, choices=READING_STATUS, default='want_to_read')
    rating = models.IntegerField(null=True, blank=True)  # 1-5
    tags = models.ManyToManyField(Tag, blank=True, related_name='books')
    cover_url = models.URLField(blank=True)
    is_pinned = models.BooleanField(default=False)
    created = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.title} by {self.author}"

    class Meta:
        ordering = ['-updated']


class Article(models.Model):
    title = models.CharField(max_length=300)
    source_url = models.URLField(blank=True)
    author = models.CharField(max_length=100, blank=True)
    publication = models.CharField(max_length=100, blank=True)
    summary = models.TextField(blank=True)
    notes = models.TextField(blank=True)
    tags = models.ManyToManyField(Tag, blank=True, related_name='articles')
    is_read = models.BooleanField(default=False)
    is_pinned = models.BooleanField(default=False)
    saved_date = models.DateField(auto_now_add=True)
    created = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title

    class Meta:
        ordering = ['-created']
