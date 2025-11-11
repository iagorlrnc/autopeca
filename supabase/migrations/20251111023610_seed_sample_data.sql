/*
  # Seed Sample Data for AutoPeças Store

  1. Sample Data
    - Categories (Motor, Freios, Suspensão, etc.)
    - Brands (Bosch, Cofap, Nakata, etc.)
    - Vehicle Brands (Volkswagen, Fiat, Chevrolet, etc.)
    - Vehicle Models
    - Sample Products with images and specifications
*/

INSERT INTO categories (name, slug, icon) VALUES
  ('Motor', 'motor', 'wrench'),
  ('Freios', 'freios', 'disc'),
  ('Suspensão', 'suspensao', 'spring'),
  ('Elétrica', 'eletrica', 'zap'),
  ('Iluminação', 'iluminacao', 'lightbulb'),
  ('Pneus', 'pneus', 'circle'),
  ('Acessórios', 'acessorios', 'package')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO brands (name) VALUES
  ('Bosch'),
  ('Cofap'),
  ('Nakata'),
  ('NGK'),
  ('Continental'),
  ('TRW'),
  ('Mann Filter'),
  ('Mahle')
ON CONFLICT DO NOTHING;

INSERT INTO vehicle_brands (name) VALUES
  ('Volkswagen'),
  ('Fiat'),
  ('Chevrolet'),
  ('Ford'),
  ('Honda'),
  ('Toyota'),
  ('Hyundai'),
  ('Renault')
ON CONFLICT DO NOTHING;

INSERT INTO vehicle_models (brand_id, name, year_start, year_end)
SELECT 
  vb.id,
  model.name,
  model.year_start,
  model.year_end
FROM vehicle_brands vb
CROSS JOIN LATERAL (
  VALUES 
    ('Gol', 2008, 2023),
    ('Polo', 2010, 2024),
    ('Voyage', 2012, 2023)
) AS model(name, year_start, year_end)
WHERE vb.name = 'Volkswagen'
ON CONFLICT DO NOTHING;

INSERT INTO vehicle_models (brand_id, name, year_start, year_end)
SELECT 
  vb.id,
  model.name,
  model.year_start,
  model.year_end
FROM vehicle_brands vb
CROSS JOIN LATERAL (
  VALUES 
    ('Uno', 2010, 2023),
    ('Palio', 2012, 2021),
    ('Strada', 2013, 2024)
) AS model(name, year_start, year_end)
WHERE vb.name = 'Fiat'
ON CONFLICT DO NOTHING;

INSERT INTO products (name, slug, code, description, category_id, brand_id, price, original_price, stock, is_original, images, featured)
SELECT 
  'Filtro de Óleo Bosch 0986452041',
  'filtro-oleo-bosch-0986452041',
  'BOSCH-0986452041',
  'Filtro de óleo de alta qualidade para diversos veículos. Garante maior proteção ao motor e durabilidade. Compatível com Gol, Polo, Voyage e outros.',
  c.id,
  b.id,
  45.90,
  59.90,
  150,
  true,
  '["https://images.pexels.com/photos/4480464/pexels-photo-4480464.jpeg"]'::jsonb,
  true
FROM categories c, brands b
WHERE c.slug = 'motor' AND b.name = 'Bosch'
ON CONFLICT (code) DO NOTHING;

INSERT INTO products (name, slug, code, description, category_id, brand_id, price, stock, is_original, images, featured)
SELECT 
  'Pastilha de Freio Dianteira Cofap',
  'pastilha-freio-dianteira-cofap',
  'COFAP-PF-8501',
  'Pastilha de freio de alto desempenho. Proporciona frenagem segura e confortável. Desenvolvida com materiais de primeira qualidade.',
  c.id,
  b.id,
  89.90,
  80,
  false,
  '["https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg"]'::jsonb,
  true
FROM categories c, brands b
WHERE c.slug = 'freios' AND b.name = 'Cofap'
ON CONFLICT (code) DO NOTHING;

INSERT INTO products (name, slug, code, description, category_id, brand_id, price, original_price, stock, is_original, images, featured)
SELECT 
  'Amortecedor Dianteiro Nakata',
  'amortecedor-dianteiro-nakata',
  'NAKATA-AM-3401',
  'Amortecedor a gás de alta performance. Proporciona conforto e estabilidade. Testado e aprovado para uso em estradas brasileiras.',
  c.id,
  b.id,
  189.90,
  229.90,
  45,
  true,
  '["https://images.pexels.com/photos/3964704/pexels-photo-3964704.jpeg"]'::jsonb,
  true
FROM categories c, brands b
WHERE c.slug = 'suspensao' AND b.name = 'Nakata'
ON CONFLICT (code) DO NOTHING;

INSERT INTO products (name, slug, code, description, category_id, brand_id, price, stock, is_original, images, featured)
SELECT 
  'Velas de Ignição NGK Laser Platinum',
  'velas-ignicao-ngk-platinum',
  'NGK-LZFR6AP11',
  'Velas de ignição com eletrodo de platina. Maior durabilidade e melhor desempenho do motor. Kit com 4 unidades.',
  c.id,
  b.id,
  159.90,
  60,
  true,
  '["https://images.pexels.com/photos/3807386/pexels-photo-3807386.jpeg"]'::jsonb,
  true
FROM categories c, brands b
WHERE c.slug = 'eletrica' AND b.name = 'NGK'
ON CONFLICT (code) DO NOTHING;

INSERT INTO products (name, slug, code, description, category_id, brand_id, price, stock, is_original, images)
SELECT 
  'Farol Principal Lado Esquerdo',
  'farol-principal-esquerdo',
  'FAR-ESQ-VW-001',
  'Farol original para Volkswagen Gol G5/G6. Excelente qualidade de iluminação e encaixe perfeito.',
  c.id,
  b.id,
  279.90,
  25,
  true,
  '["https://images.pexels.com/photos/3807386/pexels-photo-3807386.jpeg"]'::jsonb
FROM categories c, brands b
WHERE c.slug = 'iluminacao' AND b.name = 'TRW'
ON CONFLICT (code) DO NOTHING;

INSERT INTO products (name, slug, code, description, category_id, brand_id, price, original_price, stock, is_original, images, featured)
SELECT 
  'Pneu Aro 15 Continental 185/65R15',
  'pneu-continental-185-65-r15',
  'CONT-185-65-R15',
  'Pneu de alto desempenho com tecnologia alemã. Excelente aderência em pista molhada e seca. Baixo nível de ruído.',
  c.id,
  b.id,
  389.90,
  449.90,
  100,
  true,
  '["https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg"]'::jsonb,
  true
FROM categories c, brands b
WHERE c.slug = 'pneus' AND b.name = 'Continental'
ON CONFLICT (code) DO NOTHING;

INSERT INTO products (name, slug, code, description, category_id, brand_id, price, stock, is_original, images)
SELECT 
  'Filtro de Ar Condicionado Mann Filter',
  'filtro-ar-condicionado-mann',
  'MANN-CUK2440',
  'Filtro de cabine com carvão ativado. Remove impurezas e odores. Proporciona ar mais limpo no interior do veículo.',
  c.id,
  b.id,
  52.90,
  90,
  true,
  '["https://images.pexels.com/photos/4480464/pexels-photo-4480464.jpeg"]'::jsonb
FROM categories c, brands b
WHERE c.slug = 'motor' AND b.name = 'Mann Filter'
ON CONFLICT (code) DO NOTHING;

INSERT INTO products (name, slug, code, description, category_id, brand_id, price, stock, is_original, images)
SELECT 
  'Junta do Cabeçote Mahle',
  'junta-cabecote-mahle',
  'MAHLE-JC-1001',
  'Junta de cabeçote de alta resistência. Fabricada com materiais especiais para suportar altas temperaturas e pressões.',
  c.id,
  b.id,
  145.90,
  35,
  true,
  '["https://images.pexels.com/photos/4480464/pexels-photo-4480464.jpeg"]'::jsonb
FROM categories c, brands b
WHERE c.slug = 'motor' AND b.name = 'Mahle'
ON CONFLICT (code) DO NOTHING;