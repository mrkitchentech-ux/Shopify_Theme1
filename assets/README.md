# Assets Folder

This folder contains all the CSS, JavaScript, and image assets for the Shopify theme.

## Files Included

### CSS Files
- `theme.css` - Main theme styles including layout, typography, and section-specific styles
- `ui-components.css` - UI component library styles (buttons, cards, forms, etc.)

### JavaScript Files
- `theme.js` - Main theme functionality including cart, search, product, and navigation features

### Image Assets
Add your image assets here. Recommended structure:
- `hero-banner-*.jpg` - Hero banner images
- `product-*.jpg` - Product images
- `logo.png` - Store logo
- `favicon.ico` - Site favicon

## Usage in Liquid Templates

All assets are referenced using Shopify's `asset_url` filter:

```liquid
<!-- CSS -->
<link rel="stylesheet" href="{{ 'theme.css' | asset_url }}">

<!-- JavaScript -->
<script src="{{ 'theme.js' | asset_url }}" defer></script>

<!-- Images -->
<img src="{{ 'hero-banner.jpg' | asset_url }}" alt="Hero Banner">
```

## File References

The following files are referenced in the theme:

### Layout Files
- `layout/theme.liquid` references:
  - `theme.css`
  - `ui-components.css` 
  - `theme.js`

### Section Files
- `sections/hero-banner.liquid` - Uses hero banner styles from `theme.css`
- `sections/featured-collection.liquid` - Uses product grid styles from `theme.css`
- `sections/rich-text.liquid` - Uses rich text styles from `theme.css`

All CSS classes used in the Liquid templates are defined in the corresponding CSS files.
