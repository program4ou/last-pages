import "../responsive.css";
function hexToRgba(hex, a = 1) {
  const raw = hex.replace('#', '');
  const r = parseInt(raw.substring(0, 2), 16);
  const g = parseInt(raw.substring(2, 4), 16);
  const b = parseInt(raw.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

export default function CircleShadow({
  colorFrom = '#e91cff',
  colorTo = '#a200ff',
  size = 'clamp(200px, 35vw, 600px)',
  spread = 1,
  grain = true,
  className = 'hide-circle',
  style = {},
  ariaLabel = 'decorative glow',
  
  
}) {
  const isNumeric = typeof size === 'number';
  const sizeValue = isNumeric ? `${size}px` : size; 
  const outerValue = isNumeric ? `${Math.round(size * spread)}px` : `calc(${size} * ${spread})`;

  const calcValue = (multiplier) => (isNumeric ? `${Math.round(size * multiplier)}px` : `calc(${size} * ${multiplier})`);

  const wrapperStyle = {
    width: outerValue,
    height: outerValue,
    position: 'relative',
    pointerEvents: 'none', 
    overflow: 'visible',
    ...style,
  };

  
  const commonCenter = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    pointerEvents: 'none',
   
  };

  
  const blobStyle = {
    width: sizeValue,
    height: sizeValue,
    borderRadius: '40% / 40%', 
    background: `radial-gradient(circle at 30% 30%, ${colorFrom} 0%, ${colorTo} 55%, rgba(0,0,0,0) 75%)`,
    filter: 'blur(28px)',
    zIndex: 1,
    ...commonCenter,
  };

  
  const rimStyle = {
    width: sizeValue,
    height: sizeValue,
    borderRadius: '50%',
    background: `radial-gradient(circle at 25% 25%, ${hexToRgba(colorFrom, 0.26)} 0%, ${hexToRgba(colorTo, 0.18)} 40%, rgba(0,0,0,0) 60%)`,
    filter: 'blur(8px)',
    zIndex: 0,
    mixBlendMode: 'screen',
    ...commonCenter,
  };


  const coreStyle = {
    width: calcValue(0.86),
    height: calcValue(0.86),
    borderRadius: '42% / 42%',
    background: `radial-gradient(circle at 35% 35%, ${hexToRgba('#ffffff', 0.02)} 0%, rgba(255,255,255,0) 25%)`,
    zIndex: 2,
    mixBlendMode: 'overlay',
    ...commonCenter,
  };

  
  const grainStyle = {
    width: sizeValue,
    height: sizeValue,
    borderRadius: '50%',
    backgroundImage: 'radial-gradient(rgba(0,0,0,0.02) 0.5px, rgba(0,0,0,0) 0.5px)',
    backgroundSize: '3px 3px',
    opacity: 0.45,
    filter: 'blur(1px)',
    zIndex: 3,
    mixBlendMode: 'screen',
    ...commonCenter,
  };

  
  const shadowDotBlur1 = calcValue(0.12);
  const shadowDotBlur2 = calcValue(0.18);
  const shadowDotStyle = {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: 'transparent',
    position: 'absolute',
    top: `calc(${outerValue} - 12px)`,
    left: '8px',
    boxShadow: `${hexToRgba(colorFrom, 0.55)} 0 0 ${shadowDotBlur1}, ${hexToRgba(colorTo, 0.45)} 0 0 ${shadowDotBlur2}, ${hexToRgba('#000000', 0.06)} 0 6px ${calcValue(0.02)}`,
    zIndex: 0,
    pointerEvents: 'none',
  };

  return (
    <div role="img" aria-label={ariaLabel} className={className}  style={wrapperStyle}>
      <div style={rimStyle} />
      <div style={blobStyle} />
      <div style={coreStyle} />
      {grain && <div style={grainStyle} />}
      <div style={shadowDotStyle} />
    </div>
  );
}
