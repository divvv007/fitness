from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse

def home(request):
    return JsonResponse({"message": "🏋️‍♀️ Fitness Tracker API is running successfully!"})

urlpatterns = [
    path('', home),  # ✅ Homepage route
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
]
