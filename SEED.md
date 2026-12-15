# Seed Excel Data into Database

Your Excel (`Export Items1234.xlsx`) has been cleaned into:

- **434 categories**
- **12,201 products**

## How to import into the database

1. Make sure your `.env` has a valid `DATABASE_URL` and you have already run:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

2. Pull the latest code (includes the seed script):
   ```bash
   git pull
   ```

3. Run the seed:
   ```bash
   npm run seed
   ```

This will:
- Upsert all categories
- Insert products in batches of 100 (skips duplicates by SKU)

## Column mapping used

| Excel Column     | Database Field   |
|------------------|------------------|
| Item name*       | name             |
| Item code        | sku              |
| Category         | category         |
| Default Mrp      | price            |
| Sale price       | discountPrice    |
| Minimum stock    | stock            |

Product names were cleaned (leading quotes/commas removed) and unique slugs were generated.

## Files added

- `prisma/seed.js` — import script
- `seed-categories.json`
- `seed-products.json`

After seeding, restart the app and browse `/products` to see the real jewellery data.
