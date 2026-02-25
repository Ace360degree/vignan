📚 Guide: How to Add a New Product to the Database
To ensure the front-end product pages and listings are populated correctly, you need to insert data into the core products table and its related relationship tables.

Here is the breakdown of all the fields and tables involved:

1. Core Product Information (products table)
This table holds the primary details of the product. This needs to be created first because all other tables will require the resulting id of this product (product_id).

category_id (Integer, Required) – The ID of the category this product belongs to (must exist in the categories table).
name (String, Required) – The main title of the product (e.g., "Proximity Sensor").
model (String, Required) – The model number or specific identifier.
subtitle (String, Optional) – A secondary title or supporting text that appears near the product name.
tagline (String, Optional) – A catchy one-liner for the hero section.
badge (String, Optional) – Highlights on the product page (e.g., "New", "Bestseller").
list_badge (String, Optional) – A badge specifically meant to display on product listing pages/cards.
short_description (Text, Optional) – A brief summary used for product cards in catalog/listing views.
hero_description (Text, Optional) – A detailed, longer description used in the hero section of the individual product details page.
image (String, Optional) – The file path or URL for the primary product image.
download_image (String, Optional) – A specific image used in the "Downloads" section of the product page.
status (Enum, Default: 'active') – Set to 'active' or 'inactive' to control visibility.
Once the core product is created, use its id as the product_id for the following related tables to populate specific sections on the front-end:

2. General Features (product_features table)
These are simple bullet points often displayed as a list.

product_id (Integer, Required) – ID of the parent product.
feature (Text, Required) – The feature text (e.g., "Operates in extreme temperatures").
3. Key/Highlighted Features (product_key_features table)
Used for sections that highlight major selling points with icons and descriptions (often rendered as a grid of cards).

product_id (Integer, Required).
title (String, Required) – The headline for the key feature.
description (Text, Optional) – A small paragraph elaborating on the feature.
icon (String, Optional) – The class name, identifier, or file path for the icon to display alongside it.
4. Technical Specifications (product_specs table)
Used to populate a data table of technical attributes (e.g., weight, dimensions, voltage).

product_id (Integer, Required).
label (String, Required) – The name of the specification (e.g., "Operating Voltage").
value (String, Required) – The value for that specification (e.g., "12V - 24V DC").
5. Components (product_components table)
If the product consists of various distinct parts or modules, this populates that breakdown.

product_id (Integer, Required).
title (String, Required) – Name of the component.
description (Text, Optional) – Explanation of what the component does.
image (String, Optional) – Image specifically for this component.
6. Use Cases / Applications (product_use_cases table)
Used to display real-world applications or scenarios where this product excels.

product_id (Integer, Required).
title (String, Required) – Title of the application/use case (e.g., "Marine Navigation").
description (Text, Optional) – Details about how it helps in this scenario.
image (String, Optional) – Photo representing the use case in action.
7. Downloads (product_downloads table)
Used to populate the section where users can download brochures, manuals, or spec sheets.

product_id (Integer, Required).
title (String, Required) – The display name of the document (e.g., "User Manual v2.0").
file_path (String, Required) – The relative path or URL where the downloadable file is hosted (e.g., /downloads/manuals/sensor_v2.pdf).
💡 Tips for Front-End Consistency:
Empty State Handlers: If you leave Optional fields blank, the front-end should theoretically hide that corresponding section smoothly. Only fill tables/fields that apply to the product.
File References: Ensure that any string representing an image, download_image, icon, or file_path exactly matches the paths expected by your Next.js public directory setup or external storage bucket.