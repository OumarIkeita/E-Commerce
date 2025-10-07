from django.db import models

# Create your models here.
class User(models.Model):
    username = models.CharField(max_length = 255)
    email = models.EmailField()
    password = models.CharField(max_length=255)
    create_at = models.DateTimeField(auto_now_add=True)
    update_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.username
    
    class Meta:
        ordering = ['-update_at','-create_at']

