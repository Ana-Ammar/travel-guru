import { Link, useLoaderData, useParams } from "react-router";
import BookingForm from "../Components/BookingForm";
import { FaArrowLeft } from "react-icons/fa";

const BookingPage = () => {
  const { id } = useParams();
  const data = useLoaderData();
  const clickedData = data.find((d) => d.id == id);
  console.log(clickedData);

  return (
    <div className="flex justify-center items-center w-11/12 mx-auto mt-8">
      <div className="text-base-100 w-11/12 mx-auto flex gap-6 items-center h-fit">
        <div className="space-y-5 text-left">
          <h1 className="text-7xl tag-font">{clickedData.title}</h1>
          <p className="text-[16px] w-7/12">
            {clickedData.details.length < 500
              ? clickedData.details
              : clickedData.details.slice(0, 500)}
            ...
          </p>
        <Link 
          to="/"
          className="btn btn-primary text-black shadow-none btn-sm px-4 py-2">
            <FaArrowLeft /> Go to Home
          </Link>
        </div>
      </div>

      <div>
        <BookingForm></BookingForm>
      </div>
    </div> 
  );
};

export default BookingPage;
