// Shows the image if a path is given, otherwise a grey placeholder block.
function Img({ src, alt = '', className = '' }: { src?: string; alt?: string; className?: string }) {
  return src ? (
    <img src={src} alt={alt} className={className} />
  ) : (
    <div className={`ph ${className}`} role="img" aria-label="Image placeholder" />
  )
}
export default Img
