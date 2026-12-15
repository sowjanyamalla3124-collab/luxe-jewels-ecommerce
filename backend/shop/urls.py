from django.urls import path

from . import views

urlpatterns = [
    path('products/', views.products, name='products'),
    path('products/featured/', views.featured, name='featured'),
    path('products/<str:key>/', views.product_detail, name='product-detail'),
    path('products/<str:key>/related/', views.related, name='related'),
    path('categories/', views.categories, name='categories'),
]
