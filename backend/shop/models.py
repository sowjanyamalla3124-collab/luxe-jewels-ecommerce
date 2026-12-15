import secrets

from django.db import models


def new_id():
    return 'c' + secrets.token_hex(12)


class Category(models.Model):
    id = models.TextField(primary_key=True, default=new_id)
    name = models.TextField(unique=True)
    slug = models.TextField(unique=True)
    description = models.TextField(null=True, blank=True)
    image = models.TextField(null=True, blank=True)
    createdAt = models.DateTimeField(db_column='createdAt', auto_now_add=True)

    class Meta:
        managed = False
        db_table = 'Category'
        ordering = ['name']
        verbose_name_plural = 'Categories'

    def __str__(self):
        return self.name


class Product(models.Model):
    id = models.TextField(primary_key=True, default=new_id)
    name = models.TextField()
    slug = models.TextField(unique=True)
    sku = models.TextField(unique=True)
    description = models.TextField(null=True, blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    discountPrice = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True, db_column='discountPrice')
    stock = models.IntegerField(default=0)
    category = models.ForeignKey(Category, db_column='categoryId', related_name='products', on_delete=models.DO_NOTHING)
    isActive = models.BooleanField(default=True, db_column='isActive')
    createdAt = models.DateTimeField(db_column='createdAt', auto_now_add=True)
    updatedAt = models.DateTimeField(db_column='updatedAt', auto_now=True)

    class Meta:
        managed = False
        db_table = 'Product'
        ordering = ['name']

    def __str__(self):
        return self.name


class Customer(models.Model):
    id = models.TextField(primary_key=True)
    email = models.TextField(unique=True)
    name = models.TextField(null=True, blank=True)
    phone = models.TextField(null=True, blank=True)
    role = models.TextField()
    createdAt = models.DateTimeField(db_column='createdAt')

    class Meta:
        managed = False
        db_table = 'User'
        verbose_name = 'Customer'
        verbose_name_plural = 'Customers'
        ordering = ['-createdAt']

    def __str__(self):
        return self.email


class Order(models.Model):
    id = models.TextField(primary_key=True)
    user = models.ForeignKey(Customer, db_column='userId', related_name='orders', on_delete=models.DO_NOTHING)
    status = models.TextField()
    total = models.DecimalField(max_digits=10, decimal_places=2)
    paymentId = models.TextField(null=True, blank=True, db_column='paymentId')
    paymentStatus = models.TextField(null=True, blank=True, db_column='paymentStatus')
    createdAt = models.DateTimeField(db_column='createdAt')

    class Meta:
        managed = False
        db_table = 'Order'
        ordering = ['-createdAt']

    def __str__(self):
        return f'{self.id} · {self.status}'


class OrderItem(models.Model):
    id = models.TextField(primary_key=True)
    order = models.ForeignKey(Order, db_column='orderId', related_name='items', on_delete=models.DO_NOTHING)
    product = models.ForeignKey(Product, db_column='productId', on_delete=models.DO_NOTHING)
    quantity = models.IntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)

    class Meta:
        managed = False
        db_table = 'OrderItem'

    def __str__(self):
        return f'{self.product} × {self.quantity}'
