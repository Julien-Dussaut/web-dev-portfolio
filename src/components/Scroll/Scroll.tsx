import { CircleArrowDown } from 'lucide-react';

export default function Scroll() {
  return (
    <div className="text-cyan-300 fixed bottom-16 right-5 transform translate-x-1/2 lg:right-1/2 lg:translate-x-1/2 animate-bounce duration-700">
      <CircleArrowDown size={40} />
    </div>
  );
}
