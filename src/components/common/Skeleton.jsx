export default function Skeleton({ className = '', circle = false }) {
  return (
    <div
      className={`animate-pulse bg-white/[0.04] ${
        circle ? 'rounded-full' : 'rounded-lg'
      } ${className}`}
    />
  );
}
