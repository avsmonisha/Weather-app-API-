import { useRef } from 'react';
import { MdOutlineArrowBackIos, MdOutlineArrowForwardIos } from "react-icons/md";

const DailyForecast = ({ dailyData }) => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -350, behavior: 'smooth' });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 350, behavior: 'smooth' });
  };

  return (
    <div className="relative mt-6">
      <h3 className="text-center font-semibold mb-2 text-lg">7-Day Forecast</h3>
      <div
        ref={scrollRef}
        className="flex gap-6 mx-10 py-4 overflow-x-auto scrollbar-hide"
        style={{ scrollBehavior: 'smooth' }}
      >
        {dailyData.map((day, index) => (
          <div
            key={index}
            className="flex flex-col items-center shadow-lg bg-gray-500 py-6 px-6 rounded min-w-[140px]"
          >
            <p className="font-semibold text-lg">
              {new Date(day.date).toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
              })}
            </p>
            <img
              src={day.day.condition.icon}
              alt={day.day.condition.text}
              className="w-20 h-20 my-3"
            />
            <p className="text-lg font-bold">
              {Math.round(day.day.maxtemp_c)}° / {Math.round(day.day.mintemp_c)}°C
            </p>
            <p className="text-sm text-gray-700 text-center mt-1">{day.day.condition.text}</p>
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

export default DailyForecast;
