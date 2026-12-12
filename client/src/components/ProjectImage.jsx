function responsiveSources(image, format) {
  const widths = [480, 960, 1600].filter((width) => width <= image.width);
  if (!widths.length) widths.push(image.width);
  const extension = image.path.lastIndexOf('.');
  const base = image.path.slice(0, extension);
  return widths.map((width) => `${base}-${width}w.${format} ${width}w`).join(', ');
}

export default function ProjectImage({ image, loading = 'lazy', priority = false, sizes = '(max-width: 720px) 100vw, 50vw', className = '' }) {
  const fetchPriority = priority ? 'high' : undefined;
  const avifSources = import.meta.env.PROD ? responsiveSources(image, 'avif') : undefined;
  const webpSources = import.meta.env.PROD ? responsiveSources(image, 'webp') : undefined;
  return <picture>
    {avifSources && <source type="image/avif" srcSet={avifSources} sizes={sizes} />}
    {webpSources && <source type="image/webp" srcSet={webpSources} sizes={sizes} />}
    <img className={className} src={image.path} alt={image.alt} width={image.width} height={image.height} loading={loading} fetchPriority={fetchPriority} decoding="async" />
  </picture>;
}
