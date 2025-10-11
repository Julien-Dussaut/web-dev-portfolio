interface ProgressProps {
  width: number;
}
export default function ProgressBar({ width }: ProgressProps) {
  return (
    <div
      style={{ width: `${width}%` }}
      className="sticky top-0 left-0 z-50 h-1 bg-gradient-to-r from-blue-500 to-blue-900 transition-all duration-200 ease-out"
    />
  );
}
