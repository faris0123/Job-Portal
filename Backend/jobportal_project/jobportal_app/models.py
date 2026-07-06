from django.db import models
from django.contrib.auth.models import AbstractUser

# Create your models here.
class  User(AbstractUser):
    ROLE_CHOICES = [
        ('Seeker','Seeker'),
        ('Employer','Employer')
    ]

    role = models.CharField(max_length=8,choices=ROLE_CHOICES,default='Seeker')

class Seeker_Profile(models.Model):
    user = models.OneToOneField(User,on_delete=models.CASCADE)
    bio = models.TextField()
    skills = models.TextField()
    resume = models.FileField(blank=True,null=True)
    location = models.CharField(max_length=100)

    def __str__(self):
        return self.user.username
    
class Company(models.Model):
    name = models.CharField(max_length=100)
    logo = models.ImageField(blank=True,null=True)
    description = models.TextField()
    website = models.URLField()
    industry = models.CharField(max_length=150)
    size = models.CharField(max_length=100)

    def __str__(self):
        return self.name
    
class EmployerProfile(models.Model):
    user = models.OneToOneField(User,on_delete=models.CASCADE)
    company = models.ForeignKey(Company,on_delete=models.CASCADE)

class Category(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name
    
class Job(models.Model):

    JOB_CHOICES = [
        ('part-time','Part-time'),
        ('full-time','Full-time'),
        ('remote','Remote'),
        ('contract','Contract')
    ]

    EXPERIENCE_CHOICE = [
        ('entry','Entry'),
        ('mid','Mid'),
        ('senior','Senior')
    ]

    title = models.CharField(max_length=150)
    company = models.ForeignKey(Company,on_delete=models.CASCADE)
    category = models.ForeignKey(Category,on_delete=models.CASCADE)
    job_type = models.CharField(choices=JOB_CHOICES,max_length=150)
    experience_level = models.CharField(choices=EXPERIENCE_CHOICE,max_length=11)
    salary_min = models.IntegerField()
    salary_max = models.IntegerField()
    location = models.CharField(max_length=150)
    description = models.TextField()
    requirements = models.TextField()
    posted_date = models.DateTimeField(auto_now_add = True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.title


class SavedJob(models.Model):
    seeker = models.ForeignKey(User,on_delete=models.CASCADE)
    job = models.ForeignKey(Job,on_delete=models.CASCADE)


class Application(models.Model):

    STATUS_CHOICES = [
        ('in_review','in_review'),
        ('interview','interview'),
        ('rejected','rejected'),
        ('hired','hired')
    ]

    seeker = models.ForeignKey(User,on_delete=models.CASCADE)
    job = models.ForeignKey(Job,on_delete=models.CASCADE)
    status = models.CharField(choices=STATUS_CHOICES,max_length=11)
    applied_date = models.DateTimeField(auto_now_add=True)


class Jobalert(models.Model):
    seeker = models.ForeignKey(User,on_delete=models.CASCADE)
    keyword = models.CharField(max_length=100)
    category = models.ForeignKey(Category,on_delete=models.CASCADE)
    location = models.CharField(max_length=150)

    def __str__(self):
        return self.keyword
    
