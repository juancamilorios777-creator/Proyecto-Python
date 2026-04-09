from django.contrib import admin
from django.urls import path, include
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView    


urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
    # 1. El archivo que contiene la estructura de la API
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    
    # 2. La URL que quieres que funcione: /docs/
    path('docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),

    
]
