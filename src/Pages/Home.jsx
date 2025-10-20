import { FaArrowRight } from "react-icons/fa";
import { Link, useLoaderData } from "react-router";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useState } from "react";

const Home = () => {
  const data = useLoaderData();
  const [index, setIndex] = useState(0);
  const current = data[index];
  const { title, details, id } = current;

  const showCards = [];
  for (let i = 0; i < 3; i++) {
    const indexNum = (index + i) % data.length;
    showCards.push(data[indexNum]);
  }

  const handleForwardArrow = () => {
    setIndex((prev) => (prev + 1) % data.length);
  };

  const handleBackArrow = () => {
    setIndex((prev) => (prev == 0 ? data.length - 1 : prev - 1));
  };

  return (
    <div>
      <div className="text-base-100 w-11/12 mx-auto flex gap-6 items-center h-fit mt-8">
        <div className="space-y-5 text-left">
          <h1 className="text-7xl tag-font">{title}</h1>
          <p className="text-[16px] w-[400px]">
            {details.length < 200 ? details : details.slice(0, 200)}...
          </p>
          <Link 
          to={`/booking-page/${id}`}
          className="btn btn-primary text-black shadow-none btn-sm px-4 py-2">
            Booking <FaArrowRight />
          </Link>
        </div>

        <div className="flex gap-4">
          {showCards.map((card, index) => (
            <div className={`${index === 0 && "border border-primary scale-105 z-10"} w-60 h-96 relative rounded-[20px] scale-95`}>
              <img
                src={card.image}
                className="absolute h-full w-full object-cover rounded-[20px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-black/0 rounded-[20px]">
                <h1 className="text-4xl tag-font absolute bottom-7 left-5">
                  {card.title}
                </h1>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-3 mt-8">
        <button onClick={handleBackArrow} className="arrow-btn">
          <IoIosArrowBack />
        </button>
        <button onClick={handleForwardArrow} className="arrow-btn">
          <IoIosArrowForward />
        </button>
      </div>
    </div>
  );
};

export default Home;
