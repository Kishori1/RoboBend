from django.db import models

class UserAccount(models.Model):
    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    email = models.EmailField(unique=True)
    role = models.CharField(max_length=50)
    username = models.CharField(max_length=50, unique=True)
    password = models.CharField(max_length=100)
    phone = models.CharField(max_length=20)
    age = models.IntegerField()
    status = models.CharField(max_length=20)


class Product(models.Model):
    product_id = models.CharField(max_length=100, unique=True)
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True, null=True)
    date_created = models.DateField()

    def __str__(self):
        return self.name


class Part(models.Model):
    part_id = models.CharField(max_length=100, unique=True)
    part_name = models.CharField(max_length=255)
    product_name = models.CharField(max_length=255, null=True, blank=True)  # Allow NULL temporarily
    date_created = models.DateField()

    def __str__(self):
        return self.part_name


class Recipe(models.Model):
    recipe_id = models.CharField(max_length=100, unique=True)
    recipe_name = models.CharField(max_length=255)
    part_name = models.CharField(max_length=255, null=True, blank=True)  # Allow NULL temporarily
    thickness = models.CharField(max_length=100)
    date_created = models.DateField()

    def __str__(self):
        return self.recipe_name





class UserActionLog(models.Model):
    ACTION_CHOICES = [
        ('created', 'Created'),
        ('updated', 'Updated'),
        ('deleted', 'Deleted'),
    ]

    action = models.CharField(max_length=10, choices=ACTION_CHOICES)
    description = models.TextField()
    date_created = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.action.upper()} - {self.description[:40]}"