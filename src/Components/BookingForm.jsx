import React, { useState } from "react";

const BookingForm = () => {
  const [origin, setOrigin] = useState("Dhaka");
  const [destination, setDestination] = useState("Cox’s Bazar");
  const [fromDate, setFromDate] = useState("2025-09-01");
  const [toDate, setToDate] = useState("2025-09-12");

  return (
    <div className="w-[470px] text-left bg-white p-5 rounded-[5px] shadow-md space-y-4">
      {/* Origin */}
      <div>
        <label className="text-gray-500 text-sm">Origin</label>
        <input
          type="text"
          value={origin}
          onChange={(e) => setOrigin(e.target.value)}
          className="input-field"
        />
      </div>

      {/* Destination */}
      <div>
        <label className="text-gray-500 text-sm">Destination</label>
        <input
          type="text"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="input-field"
        />
      </div>

      {/* From */}
      <div className="flex justify-between gap-3">
        <div className="w-1/2">
          <label className="text-gray-500 text-sm">From</label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="input-field"
          />
        </div>

        {/* To */}
        <div className="w-1/2">
          <label className="text-gray-500 text-sm">To</label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="input-field"
          />
        </div>
      </div>

      {/* Button */}
      <button className="btn btn-primary text-black shadow-none w-full">
        Start Booking
      </button>
    </div>
  );
};

export default BookingForm;
