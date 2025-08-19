from django.urls import path
from . import views

urlpatterns = [
    # Existing UserAccount routes
    path('api/users/', views.user_list_create),
    path('api/users/<int:pk>/', views.user_update_delete),
    # Product routes
    path('products/', views.product_list_create),
    path('products/<int:pk>/', views.product_update_delete),

    # Part routes
    path('parts/', views.part_list_create),
    path('parts/<int:pk>/', views.part_update_delete),

    # Recipe routes
    path('recipes/', views.recipe_list_create),
    path('recipes/<int:pk>/', views.recipe_update_delete),
    
     path('api/verify-login/', views.verify_login, name='verify-login'),
     
     path('api/logs/', views.get_logs),

]
