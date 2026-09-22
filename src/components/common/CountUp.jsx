import { useCountUp } from '../../hooks/useCountUp';

export default function CountUp({
  target,
  duration = 1.5,
  suffix = '',
  prefix = '',
  className = '',
}) {
  const { ref, value } = useCountUp(target, duration);

  return (
    <span ref={ref} className={className} aria-live="polite">
      {prefix}{value.toLocaleString()}{suffix}
    </span>
  );
}
