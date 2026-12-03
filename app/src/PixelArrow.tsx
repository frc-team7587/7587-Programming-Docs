export default function PixelArrow({ direction }: { direction: 'left' | 'right' | 'external' | 'down' }) {
  return <span className={`pixel-arrow pixel-arrow-${direction}`} aria-hidden="true" />;
}
