Full-row clickable radio used in the contact form's package selector (pre-selected via `?package=` from the pricing page). Selected = terracotta border + blush fill.

```jsx
<PackageOption value="full-day" title="The Full Day" price="$5,400"
  description="10 hours · two shooters · full gallery"
  selected={pkg === 'full-day'} onSelect={setPkg} />
```
