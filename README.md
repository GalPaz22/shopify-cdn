# Semantix AI Search

🚀 **Zero-HTML AI Search for Any Website**

Just add one script tag - no HTML, CSS, or JavaScript knowledge required!

## Quick Start

```html
<script src="https://cdn.jsdelivr.net/gh/yourusername/semantix-search@v1/dist/search.min.js" 
        data-api-key="your-api-key" 
        data-db="your-database">
</script>
```

That's it! Your website now has:
- ✅ AI-powered search bar in header
- ✅ Smart autocomplete suggestions
- ✅ Beautiful search results page
- ✅ Mobile-responsive design
- ✅ Analytics tracking

## Live Demo
[View Demo](https://yourusername.github.io/semantix-search/examples/demo.html)

## Installation Options

### Option 1: Latest Version (Auto-updates)
```html
<script src="https://cdn.jsdelivr.net/gh/yourusername/semantix-search/dist/search.min.js"></script>
```

### Option 2: Specific Version (Recommended)
```html
<script src="https://cdn.jsdelivr.net/gh/yourusername/semantix-search@v1.0.0/dist/search.min.js"></script>
```

## Configuration

All configuration via script tag attributes:

```html
<script src="https://cdn.jsdelivr.net/gh/yourusername/semantix-search@v1/dist/search.min.js" 
        data-api-key="your-key"
        data-db="your-database"
        data-currency="USD"
        data-placeholder1="Search products..."
        data-placeholder2="Find deals..."
        data-placeholder3="Discover items..."
        data-autocomplete="true"
        data-analytics="true">
</script>
```

## Platform Examples

### Shopify
```liquid
<script src="https://cdn.jsdelivr.net/gh/yourusername/semantix-search@v1/dist/search.min.js" 
        data-api-key="{{ shop.metafields.semantix.api_key }}"
        data-db="{{ shop.permanent_domain | replace: '.myshopify.com', '' }}"
        data-currency="{{ shop.currency }}">
</script>
```

### WordPress/WooCommerce
```html
<script src="https://cdn.jsdelivr.net/gh/yourusername/semantix-search@v1/dist/search.min.js" 
        data-api-key="your-api-key"
        data-db="your-store"
        data-currency="USD">
</script>
```

## Features

- 🔍 **Zero HTML Required** - Just one script tag
- 🎨 **Auto-styling** - Works with any theme
- 📱 **Mobile Responsive** - Perfect on all devices
- 🌐 **RTL Support** - Hebrew and Arabic ready
- ⚡ **Fast Loading** - Optimized and cached
- 📊 **Analytics Ready** - Google Analytics integration
- 🔄 **Auto-updates** - Always get the latest features

## Browser Support
- Chrome/Edge 60+
- Firefox 55+
- Safari 12+
- Mobile browsers
- IE 11

## License
MIT License - Free for commercial use 