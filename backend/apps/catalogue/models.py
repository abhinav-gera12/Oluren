from django.db import models


class City(models.Model):
    code = models.SlugField(unique=True)
    name = models.CharField(max_length=80)
    active = models.BooleanField(default=False)

    def __str__(self) -> str:
        return self.name


class Service(models.Model):
    code = models.SlugField(unique=True)
    name = models.CharField(max_length=80)
    active = models.BooleanField(default=False)

    def __str__(self) -> str:
        return self.name
