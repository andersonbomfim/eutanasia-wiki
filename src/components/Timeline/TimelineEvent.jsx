import { Link } from 'react-router-dom';

export default function TimelineEvent({ event }) {
  return (
    <Link
      to={`/timeline/${event.id}`}
      className="flex items-start gap-6 mb-6 group cursor-pointer transition-transform duration-200 ease-snappy hover:translate-x-1"
    >
      <div className="flex-shrink-0 w-20 text-right">
        <span className="text-lg font-black text-gray-100 group-hover:text-white transition">
          {event.year}
        </span>
      </div>

      <div className="flex-shrink-0 w-3 h-3 rounded-full mt-1.5 bg-gray-100/70 group-hover:bg-gray-100 transition"></div>

      <div className="flex-1">
        <p className="text-gray-300 group-hover:text-gray-100 transition">
          {event.event}
        </p>
      </div>
    </Link>
  );
}
