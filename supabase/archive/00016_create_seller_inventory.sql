-- Migration: 00016_create_seller_inventory
-- Description: Marketplace seller ↔ product relation (one product sold by many sellers)
-- A product (designed by a brand) can be listed by multiple business_accounts (sellers)
-- Dependencies: business_accounts, products, business_accounts (sellers)

CREATE TABLE IF NOT EXISTS public.seller_inventory (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Selling entity (business_account = seller)
  seller_id           UUID REFERENCES public.business_accounts(id) ON DELETE CASCADE NOT NULL,

  -- Product being sold (from products table, designed by a brand)
  product_id          UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,

  -- Seller can set their own price (override brand base_price)
  price               DECIMAL(10,2) NOT NULL,
  sale_price          DECIMAL(10,2),                  -- Promotional price
  currency            TEXT DEFAULT 'INR',

  -- Inventory management
  stock               INTEGER DEFAULT 0,
  stock_threshold     INTEGER DEFAULT 10,             -- Alert when stock below

  -- SKU (Stock Keeping Unit) — unique per seller + product
  sku                 TEXT,

  -- Availability
  is_active           BOOLEAN DEFAULT TRUE,
  available_from      TIMESTAMPTZ,                    -- Scheduled availability
  available_until     TIMESTAMPTZ,                    -- Scheduled end

  -- Seller-specific metadata
  shipping_policy     TEXT,                           -- Link to policy document
  return_policy       TEXT,                           -- Link to return policy

  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW(),

  UNIQUE (seller_id, product_id)
);

-- Indexes for marketplace queries
CREATE INDEX IF NOT EXISTS idx_seller_inventory_seller_id
  ON public.seller_inventory(seller_id);

CREATE INDEX IF NOT EXISTS idx_seller_inventory_product_id
  ON public.seller_inventory(product_id);

CREATE INDEX IF NOT EXISTS idx_seller_inventory_is_active
  ON public.seller_inventory(is_active);

ALTER TABLE public.seller_inventory ENABLE ROW LEVEL SECURITY;

-- Sellers can manage their own inventory
CREATE POLICY "Sellers can manage their own inventory" ON public.seller_inventory
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.business_accounts ba
      WHERE ba.id = seller_id
      AND ba.owner_id = auth.uid()
    )
  );
