/* @ds-bundle: {"format":3,"namespace":"LovelacePhotoCoDesign_8aad7d","components":[{"name":"DarkCard","sourcePath":"components/cards/DarkCard.jsx"},{"name":"PricingCard","sourcePath":"components/cards/PricingCard.jsx"},{"name":"VenueCard","sourcePath":"components/cards/VenueCard.jsx"},{"name":"WorkCard","sourcePath":"components/cards/WorkCard.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"ScriptAccent","sourcePath":"components/core/ScriptAccent.jsx"},{"name":"SectionHeader","sourcePath":"components/core/SectionHeader.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Quote","sourcePath":"components/feedback/Quote.jsx"},{"name":"StatBar","sourcePath":"components/feedback/StatBar.jsx"},{"name":"Field","sourcePath":"components/forms/Field.jsx"},{"name":"PackageOption","sourcePath":"components/forms/PackageOption.jsx"},{"name":"InstaxStrip","sourcePath":"components/media/InstaxStrip.jsx"}],"sourceHashes":{"components/cards/DarkCard.jsx":"4964ae672699","components/cards/PricingCard.jsx":"142c4920d927","components/cards/VenueCard.jsx":"029249402269","components/cards/WorkCard.jsx":"d14be1768ecf","components/core/Button.jsx":"b32a166ecd5c","components/core/Eyebrow.jsx":"71269738ab0f","components/core/ScriptAccent.jsx":"9c7a41bdc926","components/core/SectionHeader.jsx":"c071f5babf5e","components/core/Tag.jsx":"c9b1845472a7","components/feedback/Quote.jsx":"4330f93f8f18","components/feedback/StatBar.jsx":"992ac367f4c6","components/forms/Field.jsx":"55fbbfd57f1b","components/forms/PackageOption.jsx":"ef672f5824c9","components/media/InstaxStrip.jsx":"19062c10b8de","ui_kits/website/AboutScreen.jsx":"808a5075ae62","ui_kits/website/ContactScreen.jsx":"82752b8ecc8b","ui_kits/website/Footer.jsx":"d76636b6a864","ui_kits/website/HomeScreen.jsx":"49b7d6ee731f","ui_kits/website/Nav.jsx":"93f324b03c69","ui_kits/website/ServicesScreen.jsx":"1114b58f998f","ui_kits/website/data.js":"64ab09d14182"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.LovelacePhotoCoDesign_8aad7d = window.LovelacePhotoCoDesign_8aad7d || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/cards/DarkCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Lovelace Photo Co. — Dark Card
 * Espresso card with a 3px terracotta top accent. Cream heading, gold sub-text.
 * For feature callouts, process steps, testimonials on light sections.
 */
function DarkCard({
  step,
  title,
  body,
  style,
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: 'var(--shade-900)',
      borderTop: '3px solid var(--action)',
      borderRadius: 'var(--radius-m)',
      padding: 'var(--space-l) var(--space-m) var(--space-m)',
      ...style
    }
  }, rest), step != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: '34px',
      color: 'var(--action)',
      lineHeight: 1,
      display: 'block'
    }
  }, step), title && /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: '22px',
      fontWeight: 'var(--weight-regular)',
      color: 'var(--shade-100)',
      margin: step != null ? '12px 0 0' : 0,
      lineHeight: 1.1
    }
  }, title), body && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: 'var(--text-s)',
      fontWeight: 'var(--weight-light)',
      lineHeight: 1.7,
      color: 'rgba(250,247,242,0.7)',
      margin: '10px 0 0'
    }
  }, body), children);
}
Object.assign(__ds_scope, { DarkCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/DarkCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Lovelace Photo Co. — Button
 * Five brand variants. Tight 3px radius, Overpass, spaced caps optional.
 */
const VARIANTS = {
  primary: {
    background: 'var(--action)',
    color: 'var(--shade-100)',
    border: 'none',
    '--hover-bg': 'var(--action-hover)'
  },
  outline: {
    background: 'transparent',
    color: 'var(--action)',
    border: '1.5px solid var(--action)',
    '--hover-bg': 'var(--action-trans-10)'
  },
  ghost: {
    background: 'transparent',
    color: 'var(--shade-900)',
    border: '1px solid var(--secondary)',
    '--hover-bg': 'var(--secondary-ultra-light)'
  },
  dark: {
    background: 'var(--shade)',
    color: 'var(--shade-100)',
    border: 'none',
    '--hover-bg': 'var(--shade-800)'
  },
  inverse: {
    background: 'var(--shade-100)',
    color: 'var(--action)',
    border: 'none',
    '--hover-bg': 'var(--shade-200)'
  }
};
const SIZES = {
  s: {
    padding: '7px 16px',
    fontSize: '11px'
  },
  m: {
    padding: '10px 22px',
    fontSize: 'var(--text-s)'
  },
  l: {
    padding: '14px 30px',
    fontSize: 'var(--text-m)'
  }
};
function Button({
  variant = 'primary',
  size = 'm',
  disabled = false,
  href,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const v = VARIANTS[variant] || VARIANTS.primary;
  const s = SIZES[size] || SIZES.m;
  const css = {
    fontFamily: 'var(--font-primary)',
    fontWeight: variant === 'inverse' ? 'var(--weight-medium)' : 'var(--weight-regular)',
    letterSpacing: 'var(--btn-letter-spacing)',
    borderRadius: 'var(--radius-s)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'var(--transition)',
    display: 'inline-block',
    textAlign: 'center',
    textDecoration: 'none',
    lineHeight: 1.2,
    opacity: disabled ? 0.45 : 1,
    background: hover && !disabled ? v['--hover-bg'] : v.background,
    color: v.color,
    border: v.border,
    ...s,
    ...style
  };
  const Tag = href ? 'a' : 'button';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    disabled: href ? undefined : disabled,
    style: css,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/cards/PricingCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Lovelace Photo Co. — Pricing Card
 * Transparent package card. Featured variant gets a terracotta header band,
 * full terracotta border, and an inverse CTA. Gold ✦ checklist markers.
 */
function PricingCard({
  name,
  price,
  cadence = '',
  blurb,
  features = [],
  featured = false,
  badge = 'Most booked',
  ctaLabel = 'Select this package →',
  onSelect,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--base)',
      border: featured ? '1.5px solid var(--action)' : '0.5px solid var(--accent)',
      borderRadius: 'var(--radius-l)',
      overflow: 'hidden',
      boxShadow: featured ? 'var(--shadow-m)' : 'none',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      background: featured ? 'var(--action)' : 'transparent',
      padding: featured ? 'var(--space-m)' : 'var(--space-m) var(--space-m) 0',
      textAlign: 'center'
    }
  }, featured && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '9px',
      fontWeight: 'var(--weight-medium)',
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'rgba(250,247,242,0.85)',
      display: 'block',
      marginBottom: '8px'
    }
  }, badge), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: '24px',
      fontWeight: 'var(--weight-regular)',
      color: featured ? 'var(--shade-100)' : 'var(--action)',
      margin: 0,
      lineHeight: 1
    }
  }, name)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-m)',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 'var(--space-s)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: '40px',
      color: 'var(--shade-900)',
      lineHeight: 1
    }
  }, price), cadence && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '11px',
      color: 'var(--shade-600)',
      marginLeft: '4px'
    }
  }, cadence)), blurb && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-secondary)',
      fontSize: '18px',
      color: 'var(--secondary)',
      margin: '0 0 var(--space-s)'
    }
  }, blurb), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: '0 0 var(--space-m)',
      padding: 0,
      textAlign: 'left'
    }
  }, features.map((f, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: 'var(--text-s)',
      fontWeight: 'var(--weight-light)',
      color: 'var(--shade-800)',
      lineHeight: 1.5,
      padding: '6px 0',
      borderBottom: i < features.length - 1 ? '0.5px solid var(--accent)' : 'none',
      display: 'flex',
      gap: '10px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--secondary)',
      flex: 'none'
    }
  }, "\u2726"), f))), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: featured ? 'primary' : 'outline',
    onClick: () => onSelect && onSelect(name),
    style: {
      width: '100%'
    }
  }, ctaLabel)));
}
Object.assign(__ds_scope, { PricingCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/PricingCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Lovelace Photo Co. — Eyebrow / Kicker
 * Gold, uppercase, wide-tracked label. Optional 28px gold rule beneath.
 * Always sits ABOVE a headline.
 */
function Eyebrow({
  children,
  rule = false,
  color,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: 'var(--text-xs)',
      fontWeight: 'var(--weight-medium)',
      letterSpacing: 'var(--eyebrow-letter-spacing)',
      textTransform: 'uppercase',
      color: color || 'var(--secondary)',
      display: 'block'
    }
  }, children), rule && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      width: '28px',
      height: '2px',
      background: 'var(--secondary)',
      marginTop: '10px'
    }
  }));
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/cards/VenueCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Lovelace Photo Co. — Venue Card
 * Horizontal: square image left, content right. Gold eyebrow, Odibee title,
 * muted body. Hairline linen border.
 */
function VenueCard({
  image,
  kicker,
  title,
  body,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      gap: 'var(--space-m)',
      alignItems: 'center',
      padding: 'var(--space-s)',
      background: 'var(--base)',
      border: '0.5px solid var(--accent)',
      borderRadius: 'var(--radius-m)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '80px',
      height: '80px',
      flex: 'none',
      borderRadius: 'var(--radius-s)',
      background: image ? `url(${image}) center/cover no-repeat` : 'linear-gradient(135deg, var(--secondary-light), var(--primary-light))'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, kicker && /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, null, kicker), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: '20px',
      fontWeight: 'var(--weight-regular)',
      color: 'var(--shade-900)',
      margin: kicker ? '6px 0 0' : 0,
      lineHeight: 1.05
    }
  }, title), body && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: 'var(--text-s)',
      fontWeight: 'var(--weight-light)',
      lineHeight: 1.6,
      color: 'var(--shade-600)',
      margin: '6px 0 0'
    }
  }, body)));
}
Object.assign(__ds_scope, { VenueCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/VenueCard.jsx", error: String((e && e.message) || e) }); }

// components/core/ScriptAccent.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Lovelace Photo Co. — Script Accent
 * Mr Dafoe romantic accent line. NEVER a standalone headline — always pairs
 * with surrounding type (sub-lines, pull phrases, "captured honestly").
 */
function ScriptAccent({
  children,
  size = 'm',
  color,
  style,
  ...rest
}) {
  const SIZES = {
    s: '20px',
    m: '28px',
    l: 'clamp(32px, 5vw, 48px)'
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      fontFamily: 'var(--font-secondary)',
      fontSize: SIZES[size] || SIZES.m,
      fontWeight: 'var(--weight-regular)',
      lineHeight: 'var(--script-line-height)',
      color: color || 'var(--shade-800)',
      display: 'inline-block',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { ScriptAccent });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/ScriptAccent.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionHeader.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Lovelace Photo Co. — Section Header
 * The brand's signature section opener: eyebrow → gold rule → Odibee headline
 * → optional Mr Dafoe script sub-line.
 */
function SectionHeader({
  eyebrow,
  title,
  script,
  align = 'left',
  onDark = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      textAlign: align,
      ...style
    }
  }, rest), eyebrow && /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, {
    rule: true,
    color: onDark ? 'var(--secondary-medium)' : 'var(--secondary)',
    style: align === 'center' ? {
      display: 'inline-block'
    } : undefined
  }, eyebrow), title && /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--h2)',
      fontWeight: 'var(--weight-regular)',
      lineHeight: 'var(--heading-line-height)',
      letterSpacing: 'var(--heading-letter-spacing)',
      color: onDark ? 'var(--shade-100)' : 'var(--action)',
      margin: eyebrow ? '14px 0 0' : 0
    }
  }, title), script && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-secondary)',
      fontSize: 'clamp(20px, 3vw, 30px)',
      fontWeight: 'var(--weight-regular)',
      lineHeight: 'var(--script-line-height)',
      color: onDark ? 'var(--secondary-medium)' : 'var(--shade-800)',
      margin: '8px 0 0'
    }
  }, script));
}
Object.assign(__ds_scope, { SectionHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionHeader.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Lovelace Photo Co. — Tag / Badge
 * Pill-shaped. Dark for identity, gold for info, action for highlight, neutral default.
 */
const VARIANTS = {
  dark: {
    background: 'var(--shade)',
    color: 'var(--shade-200)',
    border: 'none'
  },
  gold: {
    background: 'var(--secondary-ultra-light)',
    color: 'var(--secondary)',
    border: '0.5px solid var(--secondary)'
  },
  action: {
    background: 'var(--action)',
    color: 'var(--shade-100)',
    border: 'none'
  },
  neutral: {
    background: 'var(--shade-200)',
    color: 'var(--shade-800)',
    border: 'none'
  }
};
function Tag({
  variant = 'neutral',
  children,
  style,
  ...rest
}) {
  const v = VARIANTS[variant] || VARIANTS.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-block',
      fontFamily: 'var(--font-primary)',
      fontSize: 'var(--text-xs)',
      fontWeight: 'var(--weight-medium)',
      letterSpacing: '0.05em',
      padding: '3px 9px',
      borderRadius: 'var(--radius-pill)',
      lineHeight: 1.5,
      ...v,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/cards/WorkCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Lovelace Photo Co. — Work / Wedding Card
 * Full-bleed image on top (staggered heights in a grid), meta below:
 * Odibee couple name + gold date/location. Optional "Featured" corner badge.
 */
function WorkCard({
  image,
  couple,
  location,
  date,
  featured = false,
  height = 280,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", _extends({
    style: {
      display: 'block',
      textDecoration: 'none',
      background: 'var(--base)',
      cursor: 'pointer',
      ...style
    },
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      borderRadius: '2px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: `${height}px`,
      background: image ? `url(${image}) center/cover no-repeat` : 'linear-gradient(135deg, var(--secondary-light), var(--primary-light))',
      transform: hover ? 'scale(1.04)' : 'scale(1)',
      transition: 'transform 0.6s ease'
    }
  }), featured && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 10,
      right: 10
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    variant: "action"
  }, "Featured"))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 2px 0'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: '20px',
      fontWeight: 'var(--weight-regular)',
      color: hover ? 'var(--action)' : 'var(--shade-900)',
      margin: 0,
      lineHeight: 1.05,
      transition: 'var(--transition)'
    }
  }, couple), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '10px',
      fontWeight: 'var(--weight-medium)',
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: 'var(--secondary)',
      margin: '6px 0 0'
    }
  }, [location, date].filter(Boolean).join('  ·  '))));
}
Object.assign(__ds_scope, { WorkCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/WorkCard.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Quote.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Lovelace Photo Co. — Quote / Testimonial
 * Mr Dafoe quote with a giant ghost quotemark behind, gold rule, and
 * spaced-caps attribution. Defaults to the dark espresso section treatment.
 */
function Quote({
  children,
  author,
  meta,
  onDark = true,
  align = 'center',
  style,
  ...rest
}) {
  const fg = onDark ? 'var(--shade-100)' : 'var(--shade-800)';
  const gold = onDark ? 'var(--secondary-medium)' : 'var(--secondary)';
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      position: 'relative',
      margin: 0,
      textAlign: align,
      padding: '0 var(--space-s)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      top: '-0.45em',
      left: align === 'center' ? '50%' : '-0.1em',
      transform: align === 'center' ? 'translateX(-50%)' : 'none',
      fontFamily: 'var(--font-display)',
      fontSize: '200px',
      lineHeight: 1,
      color: 'rgba(175,77,2,0.09)',
      pointerEvents: 'none',
      userSelect: 'none',
      zIndex: 0
    }
  }, "\u201C"), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      position: 'relative',
      zIndex: 1,
      fontFamily: 'var(--font-secondary)',
      fontSize: 'clamp(24px, 4vw, 32px)',
      lineHeight: 'var(--script-line-height)',
      color: fg,
      margin: 0,
      maxWidth: '640px',
      marginLeft: align === 'center' ? 'auto' : 0,
      marginRight: align === 'center' ? 'auto' : 0
    }
  }, children), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      width: '28px',
      height: '2px',
      background: gold,
      margin: align === 'center' ? '22px auto 0' : '22px 0 0'
    }
  }), author && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '10px',
      fontWeight: 'var(--weight-medium)',
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: gold,
      marginTop: '14px'
    }
  }, author, meta && /*#__PURE__*/React.createElement("span", {
    style: {
      color: onDark ? 'rgba(250,247,242,0.45)' : 'var(--shade-600)',
      marginLeft: '8px'
    }
  }, meta)));
}
Object.assign(__ds_scope, { Quote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Quote.jsx", error: String((e && e.message) || e) }); }

// components/feedback/StatBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Lovelace Photo Co. — Proof / Stats Bar
 * Espresso bar of terracotta Odibee numbers with gold spaced-caps labels,
 * divided by hairline gold rules.
 */
function StatBar({
  stats = [],
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: 'var(--shade-900)',
      display: 'flex',
      alignItems: 'stretch',
      borderRadius: 'var(--radius-m)',
      overflow: 'hidden',
      ...style
    }
  }, rest), stats.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      padding: 'var(--space-m) var(--space-s)',
      textAlign: 'center',
      borderRight: i < stats.length - 1 ? '0.5px solid rgba(122,94,42,0.25)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: '28px',
      color: 'var(--action)',
      lineHeight: 1
    }
  }, s.value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '9px',
      fontWeight: 'var(--weight-medium)',
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'var(--secondary-medium)',
      marginTop: '6px'
    }
  }, s.label))));
}
Object.assign(__ds_scope, { StatBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/StatBar.jsx", error: String((e && e.message) || e) }); }

// components/forms/Field.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Lovelace Photo Co. — Text Field
 * Gold uppercase label over a cream input with linen border.
 * Focus = terracotta border + soft terracotta ring.
 */
function Field({
  label,
  type = 'text',
  multiline = false,
  rows = 4,
  helper,
  id,
  style,
  inputStyle,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fieldId = id || `f-${Math.random().toString(36).slice(2, 8)}`;
  const base = {
    fontFamily: 'var(--font-primary)',
    fontSize: 'var(--text-s)',
    fontWeight: 'var(--weight-regular)',
    color: 'var(--shade-800)',
    background: 'var(--base)',
    border: focus ? '1px solid var(--action)' : '1px solid var(--accent)',
    borderRadius: 'var(--radius-s)',
    padding: '9px 12px',
    width: '100%',
    boxSizing: 'border-box',
    transition: 'var(--transition)',
    boxShadow: focus ? '0 0 0 3px var(--action-trans-10)' : 'none',
    outline: 'none',
    resize: multiline ? 'vertical' : undefined,
    ...inputStyle
  };
  const Control = multiline ? 'textarea' : 'input';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: fieldId,
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: 'var(--text-xs)',
      fontWeight: 'var(--weight-medium)',
      letterSpacing: 'var(--label-letter-spacing)',
      textTransform: 'uppercase',
      color: 'var(--secondary)',
      display: 'block',
      marginBottom: '5px'
    }
  }, label), /*#__PURE__*/React.createElement(Control, _extends({
    id: fieldId,
    type: multiline ? undefined : type,
    rows: multiline ? rows : undefined,
    style: base,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false)
  }, rest)), helper && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '10px',
      fontWeight: 'var(--weight-light)',
      color: 'var(--shade-600)',
      display: 'block',
      marginTop: '5px'
    }
  }, helper));
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Field.jsx", error: String((e && e.message) || e) }); }

// components/forms/PackageOption.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Lovelace Photo Co. — Package Option
 * Full-row clickable radio for the pricing → contact package selector.
 * Selected = terracotta border + warm blush fill.
 */
function PackageOption({
  name = 'package',
  value,
  title,
  price,
  description,
  selected = false,
  onSelect,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const active = selected || hover;
  return /*#__PURE__*/React.createElement("label", _extends({
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-s)',
      padding: 'var(--space-s) var(--space-m)',
      border: active ? '1px solid var(--action)' : '1px solid var(--accent)',
      borderRadius: 'var(--radius-s)',
      background: selected ? '#FAF1E8' : 'var(--base)',
      cursor: 'pointer',
      transition: 'var(--transition)',
      ...style
    },
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest), /*#__PURE__*/React.createElement("input", {
    type: "radio",
    name: name,
    value: value,
    checked: selected,
    onChange: () => onSelect && onSelect(value),
    style: {
      accentColor: 'var(--action)',
      width: '15px',
      height: '15px',
      flex: 'none'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: '18px',
      color: 'var(--shade-900)',
      display: 'block',
      lineHeight: 1.1
    }
  }, title), description && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '11px',
      fontWeight: 'var(--weight-light)',
      color: 'var(--shade-600)',
      display: 'block',
      marginTop: '3px'
    }
  }, description)), price && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: 'var(--text-s)',
      fontWeight: 'var(--weight-semi)',
      color: 'var(--action)',
      whiteSpace: 'nowrap'
    }
  }, price));
}
Object.assign(__ds_scope, { PackageOption });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/PackageOption.jsx", error: String((e && e.message) || e) }); }

// components/media/InstaxStrip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Lovelace Photo Co. — Instax Strip
 * A drag-to-scroll row of instant-camera photos: white frames with the thick
 * Instax bottom lip, slight alternating tilt, overlapping, Mr Dafoe captions.
 * Recreates the "instant photos" Swiper section from the brand's prior site.
 */
function InstaxStrip({
  photos = [],
  onDark = false,
  style,
  ...rest
}) {
  const scroller = React.useRef(null);
  const drag = React.useRef({
    down: false,
    startX: 0,
    scroll: 0,
    moved: false
  });
  const onDown = e => {
    const el = scroller.current;
    drag.current = {
      down: true,
      startX: e.pageX,
      scroll: el.scrollLeft,
      moved: false
    };
  };
  const onMove = e => {
    if (!drag.current.down) return;
    const el = scroller.current;
    const dx = e.pageX - drag.current.startX;
    if (Math.abs(dx) > 3) drag.current.moved = true;
    el.scrollLeft = drag.current.scroll - dx;
  };
  const onUp = () => {
    drag.current.down = false;
  };
  const tilts = [-3.5, 2.5, -1.5, 3, -2.5, 1.5, -3];
  return /*#__PURE__*/React.createElement("div", _extends({
    ref: scroller,
    onMouseDown: onDown,
    onMouseMove: onMove,
    onMouseUp: onUp,
    onMouseLeave: onUp,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '0',
      overflowX: 'auto',
      padding: '40px 10vw',
      cursor: drag.current.down ? 'grabbing' : 'grab',
      scrollbarWidth: 'none',
      ...style
    }
  }, rest), photos.map((p, i) => /*#__PURE__*/React.createElement("figure", {
    key: i,
    style: {
      flex: 'none',
      margin: i === 0 ? 0 : '0 0 0 -26px',
      transform: `rotate(${tilts[i % tilts.length]}deg)`,
      transformOrigin: 'center bottom',
      transition: 'transform 0.3s ease, z-index 0s',
      background: 'var(--base)',
      padding: '12px 12px 0',
      boxShadow: '0 10px 28px rgba(44,35,30,0.22)',
      zIndex: 1,
      userSelect: 'none'
    },
    onMouseEnter: e => {
      e.currentTarget.style.transform = 'rotate(0deg) translateY(-10px) scale(1.04)';
      e.currentTarget.style.zIndex = 5;
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = `rotate(${tilts[i % tilts.length]}deg)`;
      e.currentTarget.style.zIndex = 1;
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '186px',
      height: '186px',
      background: p.image ? `url(${p.image}) center/cover no-repeat` : 'linear-gradient(135deg, var(--secondary-light), var(--primary-light))',
      pointerEvents: 'none'
    },
    draggable: false
  }), /*#__PURE__*/React.createElement("figcaption", {
    style: {
      fontFamily: 'var(--font-secondary)',
      fontSize: '22px',
      color: 'var(--shade-800)',
      textAlign: 'center',
      lineHeight: 1.1,
      padding: '12px 4px 18px',
      minHeight: '34px'
    }
  }, p.caption))));
}
Object.assign(__ds_scope, { InstaxStrip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/InstaxStrip.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/AboutScreen.jsx
try { (() => {
/* Lovelace Photo Co. — About. Dark hero split (portrait + story), values grid, press. */
const A = window.LovelacePhotoCoDesign_8aad7d;
function AboutScreen({
  onNav
}) {
  const D = window.LPC_DATA;
  const values = [['Honest over posed', 'I will never make you say "cheese." The best frames happen between the moments you plan.'], ['Everyone, always', 'LGBTQ+ owned and affirming. Every couple, every love, photographed with the same care.'], ['Film soul, digital craft', 'Warm, grainy, cinematic — the feel of film with the reliability of a modern workflow.'], ['You own your memories', 'Full print rights, always. Your photos are yours to keep, print, and share forever.']];
  const press = ['Green Wedding Shoes', 'Junebug Weddings', 'The Knot', 'Over The Moon'];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--shade-900)',
      display: 'grid',
      gridTemplateColumns: '52% 48%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '80px 48px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(A.Eyebrow, {
    rule: true,
    color: "var(--secondary-medium)"
  }, "The photographer"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(40px,4.5vw,58px)',
      fontWeight: 400,
      lineHeight: 0.95,
      color: 'var(--base)',
      margin: '20px 0 0'
    }
  }, "HI, I'M BRIAN"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-secondary)',
      fontSize: '30px',
      color: 'var(--secondary-medium)',
      margin: '10px 0 0'
    }
  }, "nice to meet you"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '14px',
      fontWeight: 300,
      lineHeight: 1.8,
      color: 'rgba(250,247,242,0.7)',
      margin: '22px 0 0',
      maxWidth: '420px'
    }
  }, "I've been photographing weddings across Southern California for nine years. I came up shooting film, and I never lost the habit of waiting for the real moment instead of staging a fake one."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '14px',
      fontWeight: 300,
      lineHeight: 1.8,
      color: 'rgba(250,247,242,0.7)',
      margin: '14px 0 0',
      maxWidth: '420px'
    }
  }, "My job is to be invisible enough that you forget I'm there \u2014 then hand you back the day exactly as it felt."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '12px',
      marginTop: '28px'
    }
  }, /*#__PURE__*/React.createElement(A.Button, {
    variant: "primary",
    onClick: () => onNav('contact')
  }, "Work with me"), /*#__PURE__*/React.createElement(A.Button, {
    variant: "ghost",
    onClick: () => onNav('services'),
    style: {
      color: 'var(--base)',
      borderColor: 'var(--secondary-medium)'
    }
  }, "See pricing"))), /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '520px',
      background: `url(${D.img('1500648767791-00dcc994a43e', 900)}) center/cover no-repeat`
    }
  })), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--base)',
      padding: '80px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '1040px',
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(A.SectionHeader, {
    eyebrow: "What I believe",
    title: "How I show up for your day"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '20px',
      marginTop: '40px'
    }
  }, values.map(([t, b]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      background: 'var(--accent)',
      borderRadius: 'var(--radius-m)',
      padding: '28px 26px',
      borderLeft: '3px solid var(--action)'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: '22px',
      fontWeight: 400,
      color: 'var(--shade-900)',
      margin: 0
    }
  }, t), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '13px',
      fontWeight: 300,
      lineHeight: 1.7,
      color: 'var(--shade-800)',
      margin: '10px 0 0'
    }
  }, b)))))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--accent)',
      padding: '56px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '1040px',
      margin: '0 auto',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '9px',
      fontWeight: 500,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'var(--secondary)',
      margin: '0 0 22px'
    }
  }, "As featured in"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: '40px'
    }
  }, press.map(p => /*#__PURE__*/React.createElement("span", {
    key: p,
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: '22px',
      color: 'var(--shade-700)'
    }
  }, p))))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--shade-900)',
      padding: '88px 40px'
    }
  }, /*#__PURE__*/React.createElement(A.Quote, {
    author: "Maya & Theo",
    meta: "Malibu \xB7 2025"
  }, "We forgot he was even there, and then the gallery showed us a whole day we'd half-missed living it.")));
}
window.AboutScreen = AboutScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/AboutScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ContactScreen.jsx
try { (() => {
/* Lovelace Photo Co. — Contact. Left: availability + info. Right: inquiry form
   with package radios pre-selected from the Services deep-link. */
const C = window.LovelacePhotoCoDesign_8aad7d;
function ContactScreen({
  preselect
}) {
  const D = window.LPC_DATA;
  const [pkg, setPkg] = React.useState(preselect || 'full-day');
  const [sent, setSent] = React.useState(false);
  React.useEffect(() => {
    if (preselect) setPkg(preselect);
  }, [preselect]);
  const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
  const status = {
    Apr: 'open',
    May: 'open',
    Jun: 'few',
    Jul: 'open',
    Aug: 'few',
    Sep: 'booked',
    Oct: 'booked',
    Nov: 'open'
  };
  const dot = {
    open: 'var(--secondary)',
    few: 'var(--action)',
    booked: 'var(--shade-400)'
  };
  const label = {
    open: 'Open',
    few: '1–2 left',
    booked: 'Booked'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--base)'
    }
  }, /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--shade-900)',
      padding: '64px 40px 56px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(C.SectionHeader, {
    align: "center",
    onDark: true,
    eyebrow: "Say hello",
    title: "Let's check your date",
    script: "I'd love to hear your story"
  })), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '64px 40px 80px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '1040px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '0.85fr 1.15fr',
      gap: '56px',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(C.Eyebrow, {
    rule: true
  }, "2026 availability"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '10px',
      marginTop: '20px'
    }
  }, months.map(m => /*#__PURE__*/React.createElement("div", {
    key: m,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '10px 12px',
      background: 'var(--accent)',
      borderRadius: 'var(--radius-s)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: '7px',
      height: '7px',
      borderRadius: '50%',
      background: dot[status[m]],
      flex: 'none'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: '17px',
      color: 'var(--shade-900)',
      flex: 1
    }
  }, m), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '9px',
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'var(--shade-600)'
    }
  }, label[status[m]])))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '34px',
      paddingTop: '26px',
      borderTop: '0.5px solid var(--accent)'
    }
  }, [['Studio', 'Echo Park, Los Angeles'], ['Email', 'hello@lovelacephoto.co'], ['Instagram', '@lovelacephoto']].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      marginBottom: '14px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '9px',
      fontWeight: 500,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--secondary)'
    }
  }, k), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '14px',
      color: 'var(--shade-800)',
      marginTop: '3px'
    }
  }, v))))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--base)',
      border: '0.5px solid var(--accent)',
      borderRadius: 'var(--radius-l)',
      padding: '34px',
      boxShadow: 'var(--shadow-m)'
    }
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '40px 10px'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: '30px',
      color: 'var(--action)',
      margin: 0
    }
  }, "Inquiry sent"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-secondary)',
      fontSize: '24px',
      color: 'var(--secondary)',
      margin: '6px 0 14px'
    }
  }, "talk soon"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '13px',
      fontWeight: 300,
      color: 'var(--shade-600)',
      maxWidth: '320px',
      margin: '0 auto'
    }
  }, "Brian replies to every inquiry within 48 hours \u2014 usually with too many questions about your day."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '22px'
    }
  }, /*#__PURE__*/React.createElement(C.Button, {
    variant: "outline",
    onClick: () => setSent(false)
  }, "Send another"))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '16px'
    }
  }, /*#__PURE__*/React.createElement(C.Field, {
    label: "Your names",
    placeholder: "Jordan & Sam"
  }), /*#__PURE__*/React.createElement(C.Field, {
    label: "Email",
    type: "email",
    placeholder: "you@email.com"
  }), /*#__PURE__*/React.createElement(C.Field, {
    label: "Wedding date",
    placeholder: "Approx. is fine"
  }), /*#__PURE__*/React.createElement(C.Field, {
    label: "Venue / location",
    placeholder: "Ojai, CA"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '20px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '9px',
      fontWeight: 500,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'var(--secondary)',
      marginBottom: '10px'
    }
  }, "Which package fits?"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, D.packages.map(p => /*#__PURE__*/React.createElement(C.PackageOption, {
    key: p.value,
    value: p.value,
    title: p.name,
    price: p.price,
    description: p.features[0] + ' · ' + p.features[1],
    selected: pkg === p.value,
    onSelect: setPkg
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '18px'
    }
  }, /*#__PURE__*/React.createElement(C.Field, {
    label: "Tell me about your day",
    multiline: true,
    rows: 4,
    placeholder: "How you met, the vibe you're after, anything\u2026"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '22px'
    }
  }, /*#__PURE__*/React.createElement(C.Button, {
    variant: "primary",
    onClick: () => setSent(true),
    style: {
      width: '100%'
    }
  }, "Send inquiry \u2192")))))));
}
window.ContactScreen = ContactScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ContactScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Footer.jsx
try { (() => {
/* Lovelace Photo Co. — footer. Espresso, cursive logo, muted links, gold accents. */
function Footer({
  onNav
}) {
  const cols = [{
    head: 'Explore',
    links: ['Portfolio', 'Services', 'Venues', 'Journal']
  }, {
    head: 'Studio',
    links: ['About Brian', 'Reviews', 'FAQ', 'Contact']
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--shade-900)',
      padding: '64px 40px 36px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '1120px',
      margin: '0 auto',
      display: 'flex',
      gap: '48px',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '300px'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/lovelace-logo-cream.svg",
    alt: "Lovelace Photo Co.",
    style: {
      height: '40px',
      marginBottom: '18px'
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '12px',
      fontWeight: 300,
      lineHeight: 1.7,
      color: 'rgba(250,247,242,0.55)',
      margin: 0
    }
  }, "Cinematic, candid, honest wedding photography. Los Angeles & wherever you say \"I do.\""), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-secondary)',
      fontSize: '26px',
      color: 'var(--secondary-medium)',
      margin: '16px 0 0'
    }
  }, "captured honestly")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '56px',
      flexWrap: 'wrap'
    }
  }, cols.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.head
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '9px',
      fontWeight: 500,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'var(--secondary-medium)',
      marginBottom: '14px'
    }
  }, c.head), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    }
  }, c.links.map(l => /*#__PURE__*/React.createElement("button", {
    key: l,
    onClick: () => onNav && onNav('home'),
    style: {
      background: 'none',
      border: 'none',
      padding: 0,
      textAlign: 'left',
      cursor: 'pointer',
      fontFamily: 'var(--font-primary)',
      fontSize: '12px',
      fontWeight: 300,
      color: 'rgba(250,247,242,0.72)'
    }
  }, l))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '1120px',
      margin: '40px auto 0',
      paddingTop: '20px',
      borderTop: '0.5px solid rgba(122,94,42,0.25)',
      display: 'flex',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '12px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '10px',
      color: 'rgba(250,247,242,0.4)'
    }
  }, "\xA9 2026 Lovelace Photo Co. \xB7 LGBTQ+ owned & affirming"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '10px',
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: 'rgba(250,247,242,0.4)'
    }
  }, "Instagram \xB7 Pinterest")));
}
window.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HomeScreen.jsx
try { (() => {
/* Lovelace Photo Co. — Home. Dark hero split with auto-cycling gallery,
   "captured honestly" seam, stat bar, staggered work grid, process, testimonial, CTA. */
const H = window.LovelacePhotoCoDesign_8aad7d;
function HeroGallery() {
  const D = window.LPC_DATA;
  const [i, setI] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setI(n => (n + 1) % D.gallery.length), 3200);
    return () => clearInterval(t);
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: '100%',
      minHeight: '520px',
      overflow: 'hidden'
    }
  }, D.gallery.map((id, n) => /*#__PURE__*/React.createElement("div", {
    key: id,
    style: {
      position: 'absolute',
      inset: 0,
      background: `url(${D.img(id, 1000)}) center/cover no-repeat`,
      opacity: n === i ? 1 : 0,
      transition: 'opacity 1.1s ease'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 22,
      bottom: 22,
      display: 'flex',
      gap: '7px'
    }
  }, D.gallery.map((_, n) => /*#__PURE__*/React.createElement("button", {
    key: n,
    onClick: () => setI(n),
    style: {
      width: n === i ? '22px' : '7px',
      height: '7px',
      borderRadius: '4px',
      border: 'none',
      cursor: 'pointer',
      background: n === i ? 'var(--base)' : 'rgba(250,247,242,0.5)',
      transition: 'var(--transition)'
    }
  }))));
}
function HomeScreen({
  onNav
}) {
  const D = window.LPC_DATA;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--shade-900)',
      display: 'grid',
      gridTemplateColumns: '38% 62%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '72px 48px 88px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(H.Eyebrow, {
    rule: true,
    color: "var(--secondary-medium)"
  }, "Los Angeles wedding photography"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(44px,5vw,64px)',
      fontWeight: 400,
      lineHeight: 0.93,
      color: 'var(--base)',
      margin: '20px 0 0'
    }
  }, "YOUR DAY", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      WebkitTextStroke: '1.5px var(--action)',
      color: 'transparent'
    }
  }, "DESERVES"), /*#__PURE__*/React.createElement("br", null), "HONESTY"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-secondary)',
      fontSize: '30px',
      color: 'var(--secondary-medium)',
      margin: '14px 0 0'
    }
  }, "not a shot list"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '14px',
      fontWeight: 300,
      lineHeight: 1.75,
      color: 'rgba(250,247,242,0.65)',
      margin: '22px 0 0',
      maxWidth: '360px'
    }
  }, "I'm Brian. I shoot the laugh before the kiss and the tears no one planned \u2014 the real, unrepeatable in-between of your day."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '12px',
      marginTop: '28px'
    }
  }, /*#__PURE__*/React.createElement(H.Button, {
    variant: "primary",
    onClick: () => onNav('contact')
  }, "Book a date"), /*#__PURE__*/React.createElement(H.Button, {
    variant: "ghost",
    onClick: () => onNav('home'),
    style: {
      color: 'var(--base)',
      borderColor: 'var(--secondary-medium)'
    }
  }, "View portfolio")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '8px',
      marginTop: '26px'
    }
  }, /*#__PURE__*/React.createElement(H.Tag, {
    variant: "gold"
  }, "Booking 2026"), /*#__PURE__*/React.createElement(H.Tag, {
    variant: "dark"
  }, "LGBTQ+ owned"))), /*#__PURE__*/React.createElement(HeroGallery, null)), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--accent)',
      position: 'relative',
      padding: '0 40px 48px'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-secondary)',
      fontSize: 'clamp(34px,5vw,52px)',
      color: 'var(--shade-900)',
      margin: 0,
      transform: 'translateY(-26px)',
      textAlign: 'center'
    }
  }, "captured honestly"), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '1000px',
      margin: '0 auto',
      transform: 'translateY(-8px)'
    }
  }, /*#__PURE__*/React.createElement(H.StatBar, {
    stats: D.stats
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--base)',
      padding: '80px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '1120px',
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(H.SectionHeader, {
    eyebrow: "Recent work",
    title: "Weddings, captured honestly",
    script: "every frame, a real moment"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '28px',
      marginTop: '40px',
      alignItems: 'start'
    }
  }, D.work.map(w => /*#__PURE__*/React.createElement("div", {
    key: w.couple,
    style: {
      marginTop: w.featured ? 0 : w.h % 2 ? '28px' : '0'
    }
  }, /*#__PURE__*/React.createElement(H.WorkCard, {
    image: D.img(w.id, 700),
    couple: w.couple,
    location: w.location,
    date: w.date,
    featured: w.featured,
    height: w.h
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: '44px'
    }
  }, /*#__PURE__*/React.createElement(H.Button, {
    variant: "outline",
    onClick: () => onNav('home')
  }, "See the full portfolio \u2192")))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--shade-900)',
      position: 'relative',
      marginTop: '-44px',
      zIndex: 2,
      paddingBottom: '24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: '14px',
      padding: '54px 10vw 0',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '10px',
      fontWeight: 500,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'var(--secondary-medium)'
    }
  }, "Shot on instant film"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-secondary)',
      fontSize: 'clamp(28px,3.5vw,40px)',
      color: 'var(--base)',
      lineHeight: 1
    }
  }, "moments, instantly")), H.InstaxStrip && /*#__PURE__*/React.createElement(H.InstaxStrip, {
    photos: D.instax.map(p => ({
      image: D.img(p.id, 420),
      caption: p.caption
    })),
    onDark: true
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '11px',
      fontWeight: 300,
      color: 'rgba(250,247,242,0.5)',
      textAlign: 'center',
      margin: 0,
      paddingBottom: '8px'
    }
  }, "drag the stack \u2192")), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--accent)',
      padding: '80px 40px',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: '-20px',
      top: '20px',
      fontFamily: 'var(--font-display)',
      fontSize: '150px',
      color: 'rgba(122,94,42,0.08)',
      lineHeight: 1,
      pointerEvents: 'none'
    }
  }, "HOW IT WORKS"), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '1120px',
      margin: '0 auto',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(H.SectionHeader, {
    eyebrow: "How it works",
    title: "It starts with a conversation"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '20px',
      marginTop: '40px'
    }
  }, D.process.map(p => /*#__PURE__*/React.createElement(H.DarkCard, {
    key: p.step,
    step: p.step,
    title: p.title,
    body: p.body
  }))))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--shade-900)',
      padding: '96px 40px',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("figure", {
    style: {
      position: 'absolute',
      right: '8vw',
      top: '-54px',
      transform: 'rotate(4deg)',
      background: 'var(--base)',
      padding: '10px 10px 0',
      boxShadow: '0 14px 32px rgba(0,0,0,0.35)',
      margin: 0,
      zIndex: 3,
      display: 'none'
    },
    className: "float-instax"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '128px',
      height: '128px',
      background: `url(${D.img('1511285560929-80b456fea0bc', 320)}) center/cover no-repeat`
    }
  }), /*#__PURE__*/React.createElement("figcaption", {
    style: {
      fontFamily: 'var(--font-secondary)',
      fontSize: '18px',
      color: 'var(--shade-800)',
      textAlign: 'center',
      padding: '8px 4px 12px'
    }
  }, "their words")), /*#__PURE__*/React.createElement("style", null, `@media (min-width: 880px){ .float-instax{ display:block !important; } }`), /*#__PURE__*/React.createElement(H.Quote, {
    author: "Jordan & Sam",
    meta: "Ojai \xB7 2025"
  }, "Brian felt like a friend with a camera. Every photo is a memory we forgot we made.")), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--action)',
      padding: '80px 40px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '9px',
      fontWeight: 500,
      letterSpacing: '0.18em',
      textTransform: 'uppercase',
      color: 'rgba(250,247,242,0.8)',
      margin: 0
    }
  }, "Only a few 2026 dates left"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(34px,4.5vw,52px)',
      fontWeight: 400,
      lineHeight: 0.95,
      color: 'var(--base)',
      margin: '14px 0 0'
    }
  }, "Let's tell your story"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-secondary)',
      fontSize: '28px',
      color: 'rgba(250,247,242,0.85)',
      margin: '6px 0 24px'
    }
  }, "honestly, beautifully"), /*#__PURE__*/React.createElement(H.Button, {
    variant: "inverse",
    onClick: () => onNav('contact')
  }, "Send an inquiry \u2192")));
}
window.HomeScreen = HomeScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Nav.jsx
try { (() => {
/* Lovelace Photo Co. — site navigation. Centered cursive logo, split links,
   terracotta CTA. Dark variant sits over the hero image. */
const {
  Button: NavButton
} = window.LovelacePhotoCoDesign_8aad7d;
function Nav({
  active,
  onNav,
  dark
}) {
  const links = [{
    id: 'home',
    label: 'Portfolio'
  }, {
    id: 'services',
    label: 'Services'
  }, {
    id: 'about',
    label: 'About'
  }, {
    id: 'contact',
    label: 'Venues'
  }];
  const left = links.slice(0, 2);
  const right = links.slice(2);
  const fg = dark ? 'rgba(250,247,242,0.72)' : 'var(--shade-600)';
  const logo = dark ? '../../assets/lovelace-logo-cream.svg' : '../../assets/lovelace-logo-terracotta.svg';
  const linkStyle = id => ({
    fontFamily: 'var(--font-primary)',
    fontSize: '10px',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: active === id ? 'var(--action)' : fg,
    cursor: 'pointer',
    padding: '4px 0',
    borderBottom: active === id ? '1px solid var(--action)' : '1px solid transparent',
    transition: 'var(--transition)',
    background: 'none',
    border: 'none',
    borderBottomWidth: '1px',
    borderBottomStyle: 'solid'
  });
  const Group = ({
    items,
    justify
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '26px',
      flex: 1,
      justifyContent: justify,
      alignItems: 'center'
    }
  }, items.map(l => /*#__PURE__*/React.createElement("button", {
    key: l.id,
    style: linkStyle(l.id),
    onClick: () => onNav(l.id)
  }, l.label)));
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 10,
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      padding: '18px 40px',
      background: dark ? 'rgba(44,35,30,0.82)' : 'var(--base)',
      backdropFilter: dark ? 'blur(8px)' : 'none',
      borderBottom: dark ? '0.5px solid rgba(122,94,42,0.25)' : '0.5px solid var(--accent)'
    }
  }, /*#__PURE__*/React.createElement(Group, {
    items: left,
    justify: "flex-start"
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => onNav('home'),
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      flex: 'none',
      padding: 0
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: logo,
    alt: "Lovelace Photo Co.",
    style: {
      height: '34px',
      width: 'auto',
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '26px',
      flex: 1,
      justifyContent: 'flex-end',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Group, {
    items: right,
    justify: "flex-end"
  }), /*#__PURE__*/React.createElement(NavButton, {
    variant: dark ? 'primary' : 'primary',
    size: "s",
    onClick: () => onNav('contact')
  }, "Book a date")));
}
window.Nav = Nav;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Nav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ServicesScreen.jsx
try { (() => {
/* Lovelace Photo Co. — Services / Investment. Transparent pricing, 3 packages,
   add-ons, FAQ. "Select package" deep-links to contact with the package pre-chosen. */
const S = window.LovelacePhotoCoDesign_8aad7d;
function ServicesScreen({
  onNav
}) {
  const D = window.LPC_DATA;
  const addons = [['Second shooter', '+$650'], ['Engagement session', '+$500'], ['Rehearsal dinner', '+$900'], ['Heirloom album', '+$750'], ['Drone coverage', '+$400'], ['Same-day teaser reel', '+$600']];
  const faqs = [['How far in advance should we book?', 'Most couples book 9–14 months out. Peak dates (Sept–Oct) go first.'], ['Do you travel?', 'Always. LA is home base; travel beyond 60 miles is quoted flat, never marked up.'], ['When do we get our photos?', 'A sneak peek in 48 hours, the full hand-edited gallery within 4 weeks.'], ['What\u2019s your style?', 'Candid and cinematic. I direct lightly, then step back and let the day happen.']];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--shade-900)',
      padding: '72px 40px 64px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(S.SectionHeader, {
    align: "center",
    onDark: true,
    eyebrow: "Investment",
    title: "No mystery, no games",
    script: "just honest numbers"
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '14px',
      fontWeight: 300,
      lineHeight: 1.75,
      color: 'rgba(250,247,242,0.65)',
      maxWidth: '460px',
      margin: '20px auto 0'
    }
  }, "Every package includes the full hand-edited gallery, print rights, and an online home for your photos forever.")), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--base)',
      padding: '72px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '1040px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '24px',
      alignItems: 'start'
    }
  }, D.packages.map(p => /*#__PURE__*/React.createElement(S.PricingCard, {
    key: p.value,
    name: p.name,
    price: p.price,
    cadence: p.cadence,
    blurb: p.blurb,
    features: p.features,
    featured: p.featured,
    ctaLabel: "Select this package \u2192",
    onSelect: () => onNav('contact', p.value)
  })))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--accent)',
      padding: '72px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '1040px',
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(S.SectionHeader, {
    eyebrow: "Make it yours",
    title: "Add-ons"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '14px',
      marginTop: '34px'
    }
  }, addons.map(([name, price]) => /*#__PURE__*/React.createElement("div", {
    key: name,
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      background: 'var(--base)',
      border: '0.5px solid var(--secondary-light)',
      borderRadius: 'var(--radius-s)',
      padding: '16px 18px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '13px',
      color: 'var(--shade-800)'
    }
  }, name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '13px',
      fontWeight: 600,
      color: 'var(--action)'
    }
  }, price)))))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--base)',
      padding: '72px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '760px',
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(S.SectionHeader, {
    eyebrow: "Good to know",
    title: "Questions, answered"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '34px'
    }
  }, faqs.map(([q, a], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      padding: '22px 0',
      borderBottom: '0.5px solid var(--accent)'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: '20px',
      fontWeight: 400,
      color: 'var(--shade-900)',
      margin: 0
    }
  }, q), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-primary)',
      fontSize: '14px',
      fontWeight: 300,
      lineHeight: 1.7,
      color: 'var(--shade-800)',
      margin: '8px 0 0',
      maxWidth: '560px'
    }
  }, a)))))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--action)',
      padding: '72px 40px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(32px,4vw,46px)',
      fontWeight: 400,
      color: 'var(--base)',
      margin: 0
    }
  }, "Found your package?"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-secondary)',
      fontSize: '26px',
      color: 'rgba(250,247,242,0.85)',
      margin: '6px 0 22px'
    }
  }, "let's check your date"), /*#__PURE__*/React.createElement(S.Button, {
    variant: "inverse",
    onClick: () => onNav('contact')
  }, "Start your inquiry \u2192")));
}
window.ServicesScreen = ServicesScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ServicesScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/data.js
try { (() => {
/* Lovelace Photo Co. — UI kit sample content & imagery.
   Photos are Unsplash URLs used purely as realistic placeholders for the
   recreation; swap for Brian's real galleries in production. */
window.LPC_DATA = {
  img: (id, w) => `https://images.unsplash.com/photo-${id}?w=${w || 800}&q=80&auto=format&fit=crop`,
  gallery: ['1519741497674-611481863552', '1469371670807-013ccf25f16a', '1606216794074-735e91aa2c92', '1511285560929-80b456fea0bc'],
  work: [{
    id: '1519741497674-611481863552',
    couple: 'Jordan & Sam',
    location: 'Ojai',
    date: 'Oct 2025',
    featured: true,
    h: 320
  }, {
    id: '1465495976277-4387d4b0b4c6',
    couple: 'Maya & Theo',
    location: 'Malibu',
    date: 'Sep 2025',
    h: 240
  }, {
    id: '1522673607200-164d1b6ce486',
    couple: 'Priya & Alex',
    location: 'Pasadena',
    date: 'Aug 2025',
    h: 300
  }, {
    id: '1583939003579-730e3918a45a',
    couple: 'Rhea & Nico',
    location: 'Joshua Tree',
    date: 'Jun 2025',
    h: 260
  }, {
    id: '1537633552985-df8429e8048b',
    couple: 'Lena & Cruz',
    location: 'Santa Barbara',
    date: 'May 2025',
    h: 280
  }, {
    id: '1511285560929-80b456fea0bc',
    couple: 'Quinn & Eli',
    location: 'Topanga',
    date: 'Apr 2025',
    h: 230
  }],
  venues: [{
    id: '1494774157365-9e04c6720e47',
    kicker: 'Ojai Valley',
    title: 'The Ranch at Live Oak',
    body: 'Golden-hour ceremony lawn under century oaks.'
  }, {
    id: '1465495976277-4387d4b0b4c6',
    kicker: 'Malibu Coast',
    title: 'Cielo Farms',
    body: 'Hilltop vineyard with an ocean horizon at dusk.'
  }, {
    id: '1606216794074-735e91aa2c92',
    kicker: 'Downtown LA',
    title: 'The Millwick',
    body: 'Industrial courtyard wrapped in string light.'
  }],
  packages: [{
    name: 'The Half Day',
    price: '$3,200',
    cadence: 'starting',
    blurb: 'the highlights',
    features: ['6 hours coverage', 'One photographer', '350+ edited images', 'Online gallery'],
    featured: false,
    value: 'half-day'
  }, {
    name: 'The Full Day',
    price: '$5,400',
    cadence: 'starting',
    blurb: 'the whole story',
    features: ['10 hours coverage', 'Two photographers', '600+ edited images', 'Engagement session', 'Heirloom print box'],
    featured: true,
    value: 'full-day'
  }, {
    name: 'The Weekend',
    price: '$8,900',
    cadence: 'starting',
    blurb: 'every moment',
    features: ['Rehearsal + wedding day', 'Two photographers', '1000+ edited images', 'Engagement + welcome party', 'Album + parent albums'],
    featured: false,
    value: 'weekend'
  }],
  process: [{
    step: '01',
    title: 'We meet',
    body: 'Coffee or a call — no pressure, just getting to know you and your day.'
  }, {
    step: '02',
    title: 'We plan',
    body: 'A loose timeline so the day breathes. I shoot the in-between, not a shot list.'
  }, {
    step: '03',
    title: 'We shoot',
    body: 'I disappear into the day. You forget I am there. That is when it gets honest.'
  }, {
    step: '04',
    title: 'You relive it',
    body: 'A hand-edited gallery in 4 weeks, plus an heirloom print box of the best frames.'
  }],
  instax: [{
    id: '1519741497674-611481863552',
    caption: 'first look'
  }, {
    id: '1469371670807-013ccf25f16a',
    caption: 'the vows'
  }, {
    id: '1606216794074-735e91aa2c92',
    caption: 'golden hour'
  }, {
    id: '1522673607200-164d1b6ce486',
    caption: 'last dance'
  }, {
    id: '1583939003579-730e3918a45a',
    caption: 'just married'
  }, {
    id: '1537633552985-df8429e8048b',
    caption: 'the getaway'
  }],
  stats: [{
    value: '180+',
    label: 'Weddings shot'
  }, {
    value: '9 yrs',
    label: 'Behind the lens'
  }, {
    value: 'LA',
    label: 'Based, travel ready'
  }, {
    value: '4 wks',
    label: 'Gallery delivery'
  }]
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/data.js", error: String((e && e.message) || e) }); }

__ds_ns.DarkCard = __ds_scope.DarkCard;

__ds_ns.PricingCard = __ds_scope.PricingCard;

__ds_ns.VenueCard = __ds_scope.VenueCard;

__ds_ns.WorkCard = __ds_scope.WorkCard;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.ScriptAccent = __ds_scope.ScriptAccent;

__ds_ns.SectionHeader = __ds_scope.SectionHeader;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Quote = __ds_scope.Quote;

__ds_ns.StatBar = __ds_scope.StatBar;

__ds_ns.Field = __ds_scope.Field;

__ds_ns.PackageOption = __ds_scope.PackageOption;

__ds_ns.InstaxStrip = __ds_scope.InstaxStrip;

})();
