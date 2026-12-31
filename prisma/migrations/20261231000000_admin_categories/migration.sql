CREATE TABLE "Category" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Category_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Category_name_key" ON "Category"("name");

INSERT INTO "Category" ("id", "name")
VALUES
    ('seed-pokemon-singles', 'Pokémon Singles'),
    ('seed-booster-packs', 'Booster Packs'),
    ('seed-booster-boxes', 'Booster Boxes'),
    ('seed-etb', 'Elite Trainer Boxes'),
    ('seed-collection-boxes', 'Collection Boxes'),
    ('seed-accessories', 'Accessories')
ON CONFLICT ("name") DO NOTHING;

INSERT INTO "Category" ("id", "name")
SELECT 'legacy-' || md5("category"), "category"
FROM (
    SELECT DISTINCT "category"
    FROM "Product"
    WHERE "category" IS NOT NULL AND btrim("category") <> ''
) legacy
ON CONFLICT ("name") DO NOTHING;
