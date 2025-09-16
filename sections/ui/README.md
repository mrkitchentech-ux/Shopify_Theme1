# UI Components for Shopify Liquid

This directory contains Shopify Liquid components converted from React UI components. These components provide a consistent design system for your Shopify theme.

## Usage

To use these components in your Shopify theme, include the CSS file in your theme and render the components using Liquid's `render` tag.

### Include CSS

Add this to your `theme.liquid` layout file:

```liquid
{{ 'ui-components.css' | asset_url | stylesheet_tag }}
```

### Component Examples

#### Button Component

```liquid
{% render 'button', variant: 'default', size: 'default', text: 'Click me', class: 'custom-class' %}
```

**Parameters:**
- `variant`: 'default', 'destructive', 'outline', 'secondary', 'ghost', 'link', 'hero', 'cta', 'outline-white'
- `size`: 'sm', 'default', 'lg', 'xl', 'icon'
- `text`: Button text
- `class`: Additional CSS classes
- `href`: Link URL (makes it a link instead of button)
- `disabled`: true/false

#### Card Component

```liquid
{% render 'card', title: 'Card Title', description: 'Card Description', content: 'Card Content', class: 'custom-class' %}
```

**Parameters:**
- `title`: Card title
- `description`: Card description
- `content`: Card content
- `footer`: Card footer content
- `class`: Additional CSS classes

#### Badge Component

```liquid
{% render 'badge', variant: 'default', text: 'Badge Text', class: 'custom-class' %}
```

**Parameters:**
- `variant`: 'default', 'secondary', 'destructive', 'outline'
- `text`: Badge text
- `class`: Additional CSS classes

#### Input Component

```liquid
{% render 'input', type: 'text', placeholder: 'Enter text', name: 'input-name', class: 'custom-class' %}
```

**Parameters:**
- `type`: Input type (text, email, password, etc.)
- `placeholder`: Placeholder text
- `name`: Input name
- `value`: Input value
- `class`: Additional CSS classes
- `required`: true/false
- `disabled`: true/false

#### Checkbox Component

```liquid
{% render 'checkbox', name: 'checkbox-name', label: 'Checkbox Label', checked: false, class: 'custom-class' %}
```

**Parameters:**
- `name`: Checkbox name
- `label`: Checkbox label
- `checked`: true/false
- `class`: Additional CSS classes
- `disabled`: true/false

#### Select Component

```liquid
{% render 'select', name: 'select-name', options: 'Option 1:value1,Option 2:value2', placeholder: 'Select option', class: 'custom-class' %}
```

**Parameters:**
- `name`: Select name
- `options`: Comma-separated options in format 'Text:Value'
- `placeholder`: Placeholder text
- `class`: Additional CSS classes
- `disabled`: true/false

#### Textarea Component

```liquid
{% render 'textarea', name: 'textarea-name', placeholder: 'Enter text', rows: 4, class: 'custom-class' %}
```

**Parameters:**
- `name`: Textarea name
- `placeholder`: Placeholder text
- `rows`: Number of rows
- `class`: Additional CSS classes
- `required`: true/false
- `disabled`: true/false

#### Accordion Component

```liquid
{% render 'accordion', items: 'Title 1||Content 1|||Title 2||Content 2', class: 'custom-class' %}
```

**Parameters:**
- `items`: Pipe-separated items in format 'Title||Content|||Title||Content'
- `class`: Additional CSS classes

#### Tabs Component

```liquid
{% render 'tabs', tabs: 'Tab 1||Content 1|||Tab 2||Content 2', class: 'custom-class' %}
```

**Parameters:**
- `tabs`: Pipe-separated tabs in format 'Title||Content|||Title||Content'
- `class`: Additional CSS classes

#### Alert Component

```liquid
{% render 'alert', variant: 'default', title: 'Alert Title', description: 'Alert Description', class: 'custom-class' %}
```

**Parameters:**
- `variant`: 'default', 'destructive'
- `title`: Alert title
- `description`: Alert description
- `class`: Additional CSS classes

#### Progress Component

```liquid
{% render 'progress', value: 50, max: 100, class: 'custom-class' %}
```

**Parameters:**
- `value`: Current value
- `max`: Maximum value
- `class`: Additional CSS classes

#### Avatar Component

```liquid
{% render 'avatar', src: 'image.jpg', alt: 'User Avatar', fallback: 'JD', size: 'default', class: 'custom-class' %}
```

**Parameters:**
- `src`: Image URL
- `alt`: Alt text
- `fallback`: Fallback text
- `size`: 'sm', 'default', 'lg', 'xl'
- `class`: Additional CSS classes

#### Breadcrumb Component

```liquid
{% render 'breadcrumb', items: 'Home:/,Products:/products,Current Page', separator: '>', class: 'custom-class' %}
```

**Parameters:**
- `items`: Comma-separated items in format 'Text:URL' (last item has no URL)
- `separator`: Separator character
- `class`: Additional CSS classes

#### Switch Component

```liquid
{% render 'switch', name: 'switch-name', checked: false, disabled: false, class: 'custom-class' %}
```

**Parameters:**
- `name`: Switch name
- `checked`: true/false
- `disabled`: true/false
- `class`: Additional CSS classes

#### Slider Component

```liquid
{% render 'slider', name: 'slider-name', min: 0, max: 100, value: 50, step: 1, class: 'custom-class' %}
```

**Parameters:**
- `name`: Slider name
- `min`: Minimum value
- `max`: Maximum value
- `value`: Current value
- `step`: Step value
- `class`: Additional CSS classes
- `disabled`: true/false

#### Pagination Component

```liquid
{% render 'pagination', current_page: 1, total_pages: 10, base_url: '/products', class: 'custom-class' %}
```

**Parameters:**
- `current_page`: Current page number
- `total_pages`: Total number of pages
- `base_url`: Base URL for pagination links
- `class`: Additional CSS classes

#### Tooltip Component

```liquid
{% render 'tooltip', text: 'Tooltip text', trigger: 'Hover me', side: 'top', class: 'custom-class' %}
```

**Parameters:**
- `text`: Tooltip text
- `trigger`: Trigger element text
- `side`: 'top', 'bottom', 'left', 'right'
- `class`: Additional CSS classes

## Styling

All components use CSS custom properties and can be customized by overriding the CSS variables or adding custom classes. The components are fully responsive and include hover states, focus states, and transitions.

## Browser Support

These components support all modern browsers and include fallbacks for older browsers where necessary.

## Accessibility

All components include proper ARIA attributes and keyboard navigation support for accessibility compliance.
