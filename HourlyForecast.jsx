import { useRef } from 'react';
import { MdOutlineArrowBackIos, MdOutlineArrowForwardIos } from "react-icons/md";
import './HourlyForecast.css';

const HourlyForecast = ({ hourlyData }) => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -350, behavior: 'smooth' });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 350, behavior: 'smooth' });
  };

  const currentHour = new Date().getHours();
  const next6Hours = hourlyData.slice(currentHour, currentHour + 6);

  return (
    <div className="relative mt-6">
      <h3 className="text-center font-semibold mb-2 text-lg">Next 6 Hours</h3>
      <div
        ref={scrollRef}
        className="flex gap-6 mx-10 py-4 overflow-x-auto scrollbar-hide"
        style={{ scrollBehavior: 'smooth' }}
      >
        {next6Hours.map((hour, index) => (
          <div
            key={index}
            className="flex flex-col items-center shadow-lg bg-gray-500 py-4 rounded px-6 min-w-[120px]"
          >
            <p className="text-lg font-semibold">{new Date(hour.time).getHours()}:00</p>
            <img src={hour.condition.icon} alt="weather icon" className="w-16 h-16 mx-auto my-2" />
            <p className="text-xl font-bold">{Math.round(hour.temp_c)}°C</p>
          </div>
        ))}
      </div>
      <button
        onClick={scrollLeft}
        className="absolute left-0 top-1/2 bg-gray-900 text-white transform -translate-y-1/2 rounded-full w-10 h-10 flex items-center justify-center"
      >
        <MdOutlineArrowBackIos className="w-5 h-5" />
      </button>
      <button
        onClick={scrollRight}
        className="absolute right-0 top-1/2 bg-gray-900 text-white transform -translate-y-1/2 rounded-full w-10 h-10 flex items-center justify-center"
      >
        <MdOutlineArrowForwardIos className="w-5 h-5" />
      </button>
    </div>
  );
};

export default HourlyForecast;
