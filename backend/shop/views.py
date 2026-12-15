from django.db.models import Count, Q
from django.http import JsonResponse
from django.views.decorators.http import require_GET

from .models import Category, Product


def money(value):
    return None if value is None else str(value)


def product_json(product):
    category = product.category
    return {
        'id': product.id,
        'name': product.name,
        'slug': product.slug,
        'sku': product.sku,
        'description': product.description or '',
        'price': money(product.price),
        'discountPrice': money(product.discountPrice),
        'stock': product.stock,
        'category': {
            'name': category.name if category else '',
            'slug': category.slug if category else '',
        },
    }


def category_json(category):
    return {
        'id': category.id,
        'name': category.name,
        'slug': category.slug,
        'count': category.count,
    }


def active_products():
    return Product.objects.filter(isActive=True).select_related('category')


@require_GET
def products(request):
    ids = [item for item in request.GET.get('ids', '').split(',') if item]
    if ids:
        rows = active_products().filter(id__in=ids[:40])
        return JsonResponse({'products': [product_json(row) for row in rows]})

    queryset = active_products()
    category = request.GET.get('category') or ''
    query = (request.GET.get('q') or '').strip()
    sort = request.GET.get('sort') or 'name'
    page_size = min(max(int(request.GET.get('page_size') or request.GET.get('limit') or 24), 1), 48)
    page = max(int(request.GET.get('page') or 1), 1)

    if category:
        queryset = queryset.filter(category__slug=category)
    if query:
        queryset = queryset.filter(
            Q(name__icontains=query) | Q(sku__icontains=query) | Q(category__name__icontains=query)
        )

    if sort == 'price-asc':
        queryset = queryset.order_by('price', 'name')
    elif sort == 'price-desc':
        queryset = queryset.order_by('-price', 'name')
    else:
        queryset = queryset.order_by('name')

    total = queryset.count()
    pages = max(1, (total + page_size - 1) // page_size)
    start = (page - 1) * page_size
    rows = queryset[start:start + page_size]
    return JsonResponse({
        'products': [product_json(row) for row in rows],
        'total': total,
        'page': page,
        'pageSize': page_size,
        'pages': pages,
    })


@require_GET
def product_detail(request, key):
    product = active_products().filter(Q(id=key) | Q(slug=key)).first()
    if product is None:
        return JsonResponse({'product': None}, status=404)
    return JsonResponse({'product': product_json(product)})


@require_GET
def related(request, key):
    product = active_products().filter(Q(id=key) | Q(slug=key)).first()
    if product is None or product.category_id is None:
        return JsonResponse({'products': []})
    take = min(max(int(request.GET.get('take') or 4), 1), 12)
    rows = active_products().filter(category_id=product.category_id).exclude(id=product.id).order_by('name')[:take]
    return JsonResponse({'products': [product_json(row) for row in rows]})


@require_GET
def featured(request):
    take = min(max(int(request.GET.get('take') or 8), 1), 12)
    categories = (
        Category.objects.annotate(count=Count('products', filter=Q(products__isActive=True)))
        .filter(count__gt=0)
        .order_by('-count', 'name')[:take]
    )
    rows = []
    for category in categories:
        product = active_products().filter(category=category).order_by('name').first()
        if product:
            rows.append(product_json(product))
    return JsonResponse({'products': rows})


@require_GET
def categories(request):
    take = request.GET.get('take')
    queryset = (
        Category.objects.annotate(count=Count('products', filter=Q(products__isActive=True)))
        .filter(count__gt=0)
    )
    if take:
        queryset = queryset.order_by('-count', 'name')[: max(int(take), 1)]
    else:
        queryset = queryset.order_by('name')
    return JsonResponse({'categories': [category_json(row) for row in queryset]})
