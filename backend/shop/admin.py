from django.contrib import admin

from .models import Category, Customer, Order, OrderItem, Product


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'createdAt')
    search_fields = ('name', 'slug')
    prepopulated_fields = {'slug': ('name',)}


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'sku', 'category', 'price', 'discountPrice', 'stock', 'isActive')
    list_filter = ('isActive', 'category')
    search_fields = ('name', 'sku', 'slug')
    list_editable = ('price', 'discountPrice', 'stock', 'isActive')
    list_select_related = ('category',)
    list_per_page = 50
    autocomplete_fields = ('category',)


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ('product', 'quantity', 'price')
    can_delete = False


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'status', 'total', 'paymentStatus', 'createdAt')
    list_filter = ('status', 'paymentStatus')
    search_fields = ('id', 'user__email', 'paymentId')
    inlines = [OrderItemInline]


@admin.register(Customer)
class CustomerAdmin(admin.ModelAdmin):
    list_display = ('email', 'name', 'phone', 'role', 'createdAt')
    list_filter = ('role',)
    search_fields = ('email', 'name', 'phone')
