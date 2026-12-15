from django.contrib import admin
from django.urls import include, path

admin.site.site_header = 'Tamilnadu Jewellers'
admin.site.site_title = 'Tamilnadu Jewellers'
admin.site.index_title = 'Catalogue'

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('shop.urls')),
]
