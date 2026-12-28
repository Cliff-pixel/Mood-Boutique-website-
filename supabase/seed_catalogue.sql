-- ============================================================================
-- MOOD BOUTIQUE — Seed the 16 Attached Catalogue Items into Supabase
-- Run this in Supabase Dashboard -> SQL Editor AFTER running supabase/schema.sql.
-- ============================================================================

INSERT INTO public.products (slug, name, description, price_kes, category, sizes, colors, stock_qty, is_published, is_featured, is_new_arrival, is_best_seller, popularity_score)
VALUES
  ('galaxy-nebula-graphic-tee', 'Galaxy Nebula Graphic Tee', 'All-over cosmic blue and deep violet nebula print crew-neck tee cut in a soft breathable cotton jersey.', 1800, 'Shirts', ARRAY['S','M','L','XL'], ARRAY['Cosmic Blue'], 14, true, true, true, false, 86),
  ('arsenal-red-home-football-jersey', 'Arsenal Red Home Football Jersey', 'Iconic red and white short-sleeve home football jersey with geometric chevron jacquard knit and athletic finish.', 2500, 'Shirts', ARRAY['S','M','L','XL'], ARRAY['Red / White'], 12, true, true, false, true, 95),
  ('catching-flights-miami-tee', 'Catching Flights Miami Tee', 'Crisp optic-white cotton crew-neck tee featuring a retro pastel sunset palm graphic reading Catching Flights Not Feelings.', 1600, 'Shirts', ARRAY['S','M','L','XL'], ARRAY['Optic White'], 16, true, true, true, false, 81),
  ('crisp-white-linen-button-down-shirt', 'Crisp White Linen Button-Down Shirt', 'Breathable optic-white woven linen short-sleeve shirt tailored with a structured button-down collar and subtle chest embroidery.', 2400, 'Shirts', ARRAY['S','M','L','XL'], ARRAY['Optic White'], 13, true, true, true, true, 90),
  ('quilted-faux-fur-collar-bomber', 'Quilted Faux-Fur Collar Bomber', 'Structured deep-teal grid-quilted bomber jacket finished with a plush faux-fur collar and zippered welt pockets.', 4800, 'Jackets', ARRAY['S','M','L','XL'], ARRAY['Deep Teal'], 9, true, true, true, true, 93),
  ('tiger-camo-hooded-utility-jacket', 'Tiger Camo Hooded Utility Jacket', 'Insulated tiger-stripe camo shell jacket paired with matte black raglan sleeves and adjustable hood.', 5200, 'Jackets', ARRAY['M','L','XL'], ARRAY['Camo / Black'], 7, true, true, false, false, 84),
  ('distressed-washed-denim-jacket', 'Distressed Washed Denim Jacket', 'Classic mid-wash blue cotton denim trucker jacket with authentic distressed rips and twin chest flap pockets.', 4200, 'Jackets', ARRAY['S','M','L','XL'], ARRAY['Mid-Wash Blue'], 11, true, true, false, true, 91),
  ('multi-pocket-washed-cargo-trousers', 'Multi-Pocket Washed Cargo Trousers', 'Washed charcoal-black heavyweight twill utility trousers featuring snap-flap thigh, knee, and ankle cargo pockets.', 3600, 'Trousers', ARRAY['30','32','34','36'], ARRAY['Washed Black'], 10, true, true, true, true, 96),
  ('olive-twill-zip-pocket-cargo-trousers', 'Olive Twill Zip-Pocket Cargo Trousers', 'Garment-dyed olive green cotton twill cargo trousers with articulated knees and an angled zip thigh pocket.', 3800, 'Trousers', ARRAY['30','32','34','36'], ARRAY['Olive Green'], 11, true, true, true, true, 94),
  ('two-tone-panelled-carpenter-jeans', 'Two-Tone Panelled Carpenter Jeans', 'Straight-leg rigid cotton denim contrasting pale ice-blue upper and cuff panels against mid-wash knee sections.', 3900, 'Trousers', ARRAY['30','32','34','36'], ARRAY['Ice Blue / Mid-Wash'], 9, true, true, true, false, 87),
  ('earth-tone-patchwork-wide-leg-jeans', 'Earth-Tone Patchwork Wide-Leg Jeans', 'Relaxed wide-leg twill denim cut in alternating espresso brown, warm taupe, and ecru panels with raw frayed seams.', 4100, 'Trousers', ARRAY['30','32','34','36'], ARRAY['Espresso / Ecru'], 8, true, true, true, false, 85),
  ('acid-wash-seam-straight-jeans', 'Acid-Wash Seam Straight Jeans', 'Heavyweight vintage acid-wash denim featuring curved moto-inspired contrast topstitched seams down the front legs.', 3700, 'Trousers', ARRAY['30','32','34','36'], ARRAY['Acid Wash Blue'], 10, true, true, true, false, 88),
  ('tactical-suede-combat-boot', 'Tactical Suede Combat Boot', 'High-ankle black suede and ballistic canvas lace-up combat boot with padded grey collar and lugged rubber sole.', 6500, 'Shoes', ARRAY['40','41','42','43','44'], ARRAY['Black / Navy'], 8, true, true, true, false, 89),
  ('cognac-brogue-chelsea-boot', 'Cognac Brogue Chelsea Boot', 'Hand-finished cognac leather wingtip Chelsea boot with classic brogue perforations and contrast navy elastic side gusset.', 6200, 'Shoes', ARRAY['40','41','42','43','44'], ARRAY['Cognac Leather'], 6, true, true, false, true, 92),
  ('cloud-grey-suede-high-top-sneaker', 'Cloud Grey Suede High-Top Sneaker', 'Court-inspired high-top sneaker blending pebbled white leather with brushed light-grey suede overlays and tonal cupsole.', 5800, 'Shoes', ARRAY['40','41','42','43','44'], ARRAY['White / Cloud Grey'], 9, true, true, true, true, 97),
  ('camel-suede-high-top-skate-sneaker', 'Camel Suede High-Top Skate Sneaker', 'Classic padded-collar skate high-top in soft camel-tan suede with crisp white side stripe and vulcanized sole.', 4600, 'Shoes', ARRAY['40','41','42','43','44'], ARRAY['Camel / White'], 12, true, true, true, true, 93)
ON CONFLICT (slug) DO NOTHING;

-- Attach the matching product image paths (update URLs to your Supabase Storage public URLs if re-uploading).
INSERT INTO public.product_images (product_id, storage_path, url, alt, is_primary, sort_order)
SELECT p.id, v.storage_path, v.url, v.alt, true, 0
FROM (
  VALUES
    ('galaxy-nebula-graphic-tee', 'Galaxy_Print_T-Shirt_19560be6.jpg', '/assets/aistudio/Galaxy_Print_T-Shirt_19560be6.jpg', 'Galaxy Nebula Graphic Tee'),
    ('arsenal-red-home-football-jersey', 'Arsenal_Emirates_Red_Jersey_834f362f.jpg', '/assets/aistudio/Arsenal_Emirates_Red_Jersey_834f362f.jpg', 'Arsenal Red Home Football Jersey'),
    ('catching-flights-miami-tee', 'Catching_Flights_Graphic_T-Shirt_1c0d094d.jpg', '/assets/aistudio/Catching_Flights_Graphic_T-Shirt_1c0d094d.jpg', 'Catching Flights Miami Tee'),
    ('crisp-white-linen-button-down-shirt', 'White_Short-Sleeve_Button-Down_Shirt_426c5779.jpg', '/assets/aistudio/White_Short-Sleeve_Button-Down_Shirt_426c5779.jpg', 'Crisp White Linen Button-Down Shirt'),
    ('quilted-faux-fur-collar-bomber', 'Gemini_Generated_Image_0b67ca9ec725bd9c_2__2aada804.jpeg', '/assets/aistudio/Gemini_Generated_Image_0b67ca9ec725bd9c_2__2aada804.jpeg', 'Quilted Faux-Fur Collar Bomber'),
    ('tiger-camo-hooded-utility-jacket', 'Gemini_Generated_Image_0b67ca9ec725bd9c_3__277357f6.jpeg', '/assets/aistudio/Gemini_Generated_Image_0b67ca9ec725bd9c_3__277357f6.jpeg', 'Tiger Camo Hooded Utility Jacket'),
    ('distressed-washed-denim-jacket', 'Distressed_Blue_Denim_Jacket_da037f43.jpg', '/assets/aistudio/Distressed_Blue_Denim_Jacket_da037f43.jpg', 'Distressed Washed Denim Jacket'),
    ('multi-pocket-washed-cargo-trousers', 'Gemini_Generated_Image_0b67ca9ec725bd9c_1__2e417437.jpeg', '/assets/aistudio/Gemini_Generated_Image_0b67ca9ec725bd9c_1__2e417437.jpeg', 'Multi-Pocket Washed Cargo Trousers'),
    ('olive-twill-zip-pocket-cargo-trousers', 'Olive_Green_Cargo_Trousers_387c2d4b.jpg', '/assets/aistudio/Olive_Green_Cargo_Trousers_387c2d4b.jpg', 'Olive Twill Zip-Pocket Cargo Trousers'),
    ('two-tone-panelled-carpenter-jeans', 'Gemini_Generated_Image_68a3c8e410f8ffe1_2__b9caae8d.jpeg', '/assets/aistudio/Gemini_Generated_Image_68a3c8e410f8ffe1_2__b9caae8d.jpeg', 'Two-Tone Panelled Carpenter Jeans'),
    ('earth-tone-patchwork-wide-leg-jeans', 'Gemini_Generated_Image_68a3c8e410f8ffe1_3__31ae7f2c.jpeg', '/assets/aistudio/Gemini_Generated_Image_68a3c8e410f8ffe1_3__31ae7f2c.jpeg', 'Earth-Tone Patchwork Wide-Leg Jeans'),
    ('acid-wash-seam-straight-jeans', 'Gemini_Generated_Image_68a3c8e410f8ffe1_1__9d799b49.jpeg', '/assets/aistudio/Gemini_Generated_Image_68a3c8e410f8ffe1_1__9d799b49.jpeg', 'Acid-Wash Seam Straight Jeans'),
    ('tactical-suede-combat-boot', 'Black_Lace-Up_Combat_Boot_fa5786e6.jpg', '/assets/aistudio/Black_Lace-Up_Combat_Boot_fa5786e6.jpg', 'Tactical Suede Combat Boot'),
    ('cognac-brogue-chelsea-boot', 'Gemini_Generated_Image_0b67ca9ec725bd9c_32867f4f.jpeg', '/assets/aistudio/Gemini_Generated_Image_0b67ca9ec725bd9c_32867f4f.jpeg', 'Cognac Brogue Chelsea Boot'),
    ('cloud-grey-suede-high-top-sneaker', 'White_and_Grey_High-Top_Sneaker_70a5ee9c.jpg', '/assets/aistudio/White_and_Grey_High-Top_Sneaker_70a5ee9c.jpg', 'Cloud Grey Suede High-Top Sneaker'),
    ('camel-suede-high-top-skate-sneaker', 'Gemini_Generated_Image_68a3c8e410f8ffe1_af63dbf5.jpeg', '/assets/aistudio/Gemini_Generated_Image_68a3c8e410f8ffe1_af63dbf5.jpeg', 'Camel Suede High-Top Skate Sneaker')
) AS v(slug, storage_path, url, alt)
JOIN public.products p ON p.slug = v.slug
WHERE NOT EXISTS (
  SELECT 1 FROM public.product_images pi WHERE pi.product_id = p.id
);
