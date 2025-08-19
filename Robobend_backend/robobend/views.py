from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import UserAccount
from .serializers import UserAccountSerializer
from .serializers import ProductSerializer, PartSerializer, RecipeSerializer
from .models import Product, Part, Recipe
from .models import UserActionLog



@api_view(['POST'])
def verify_login(request):
    username = request.data.get('username')
    password = request.data.get('password')
    role = request.data.get('role')

    print(f"Received login attempt: username={username}, password={password}, role={role}")

    try:
        user = UserAccount.objects.get(username__iexact=username, role__iexact=role)

        if user.password != password:
            return Response({'error': 'Invalid password'}, status=status.HTTP_401_UNAUTHORIZED)

        if user.status.lower() != 'active':
            return Response({'status': user.status, 'error': 'User is inactive'}, status=status.HTTP_403_FORBIDDEN)

        return Response({'message': 'Login successful', 'status': user.status}, status=status.HTTP_200_OK)

    except UserAccount.DoesNotExist:
        return Response({'error': 'Invalid username or role'}, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['GET', 'POST'])
def user_list_create(request):
    if request.method == 'GET':
        users = UserAccount.objects.all()
        serializer = UserAccountSerializer(users, many=True)
        return Response(serializer.data)
    elif request.method == 'POST':
        serializer = UserAccountSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            log_action('created', f"User '{user.username}' was created.")
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT', 'DELETE'])
def user_update_delete(request, pk):
    try:
        user = UserAccount.objects.get(pk=pk)
    except UserAccount.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    if request.method == 'PUT':
        serializer = UserAccountSerializer(user, data=request.data)
        if serializer.is_valid():
            updated_user = serializer.save()
            log_action('updated', f"User '{updated_user.username}' was updated.")
            return Response(UserAccountSerializer(updated_user).data)  # Return fresh serialized user
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'DELETE':
        username = user.username
        user.delete()
        log_action('deleted', f"User '{username}' was deleted.")
        return Response(status=status.HTTP_204_NO_CONTENT)

    
    
    
# Products
@api_view(['GET', 'POST'])
def product_list_create(request):
    if request.method == 'GET':
        products = Product.objects.all()
        serializer = ProductSerializer(products, many=True)
        return Response(serializer.data)
    elif request.method == 'POST':
        serializer = ProductSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['PUT', 'DELETE'])
def product_update_delete(request, pk):
    try:
        product = Product.objects.get(pk=pk)
    except Product.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    if request.method == 'PUT':
        serializer = ProductSerializer(product, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    elif request.method == 'DELETE':
        product.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


# Parts
@api_view(['GET', 'POST'])
def part_list_create(request):
    if request.method == 'GET':
        parts = Part.objects.all()
        serializer = PartSerializer(parts, many=True)
        return Response(serializer.data)
    elif request.method == 'POST':
        serializer = PartSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT', 'DELETE'])
def part_update_delete(request, pk):
    try:
        part = Part.objects.get(pk=pk)
    except Part.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    if request.method == 'PUT':
        serializer = PartSerializer(part, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    elif request.method == 'DELETE':
        part.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


# Recipes
@api_view(['GET', 'POST'])
def recipe_list_create(request):
    if request.method == 'GET':
        recipes = Recipe.objects.all()
        serializer = RecipeSerializer(recipes, many=True)
        return Response(serializer.data)
    elif request.method == 'POST':
        serializer = RecipeSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT', 'DELETE'])
def recipe_update_delete(request, pk):
    try:
        recipe = Recipe.objects.get(pk=pk)
    except Recipe.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    if request.method == 'PUT':
        serializer = RecipeSerializer(recipe, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    elif request.method == 'DELETE':
        recipe.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)





def log_action(action, description):
    UserActionLog.objects.create(action=action, description=description)
    
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import UserActionLog
from .serializers import UserActionLogSerializer

@api_view(['GET'])
def get_logs(request):
    logs = UserActionLog.objects.all().order_by('-date_created')
    serializer = UserActionLogSerializer(logs, many=True)
    return Response(serializer.data)
    
    