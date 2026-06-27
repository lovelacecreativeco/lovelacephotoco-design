import React from 'react';

/**
 * Lovelace Photo Co. — Instax Strip
 * A drag-to-scroll row of instant-camera photos: white frames with the thick
 * Instax bottom lip, slight alternating tilt, overlapping, Mr Dafoe captions.
 * Recreates the "instant photos" Swiper section from the brand's prior site.
 */
export function InstaxStrip({ photos = [], onDark = false, style, ...rest }) {
  const scroller = React.useRef(null);
  const drag = React.useRef({ down: false, startX: 0, scroll: 0, moved: false });

  const onDown = (e) => {
    const el = scroller.current;
    drag.current = { down: true, startX: e.pageX, scroll: el.scrollLeft, moved: false };
  };
  const onMove = (e) => {
    if (!drag.current.down) return;
    const el = scroller.current;
    const dx = e.pageX - drag.current.startX;
    if (Math.abs(dx) > 3) drag.current.moved = true;
    el.scrollLeft = drag.current.scroll - dx;
  };
  const onUp = () => { drag.current.down = false; };

  const tilts = [-3.5, 2.5, -1.5, 3, -2.5, 1.5, -3];

  return (
    <div
      ref={scroller}
      onMouseDown={onDown}
      onMouseMove={onMove}
      onMouseUp={onUp}
      onMouseLeave={onUp}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0',
        overflowX: 'auto',
        padding: '40px 10vw',
        cursor: drag.current.down ? 'grabbing' : 'grab',
        scrollbarWidth: 'none',
        ...style,
      }}
      {...rest}
    >
      {photos.map((p, i) => (
        <figure
          key={i}
          style={{
            flex: 'none',
            margin: i === 0 ? 0 : '0 0 0 -26px',
            transform: `rotate(${tilts[i % tilts.length]}deg)`,
            transformOrigin: 'center bottom',
            transition: 'transform 0.3s ease, z-index 0s',
            background: 'var(--base)',
            padding: '12px 12px 0',
            boxShadow: '0 10px 28px rgba(44,35,30,0.22)',
            zIndex: 1,
            userSelect: 'none',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'rotate(0deg) translateY(-10px) scale(1.04)';
            e.currentTarget.style.zIndex = 5;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = `rotate(${tilts[i % tilts.length]}deg)`;
            e.currentTarget.style.zIndex = 1;
          }}
        >
          <div
            style={{
              width: '186px',
              height: '186px',
              background: p.image
                ? `url(${p.image}) center/cover no-repeat`
                : 'linear-gradient(135deg, var(--secondary-light), var(--primary-light))',
              pointerEvents: 'none',
            }}
            draggable={false}
          />
          <figcaption
            style={{
              fontFamily: 'var(--font-secondary)',
              fontSize: '22px',
              color: 'var(--shade-800)',
              textAlign: 'center',
              lineHeight: 1.1,
              padding: '12px 4px 18px',
              minHeight: '34px',
            }}
          >
            {p.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
