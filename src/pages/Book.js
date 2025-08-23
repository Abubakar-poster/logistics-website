import React, { useState } from "react";

const Book = () => {
  const [form, setForm] = useState({
    sender: "",
    receiver: "",
    pickup: "",
    destination: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Booking confirmed for ${form.sender}`);
  };

  return (
    <div className="p-10 max-w-lg mx-auto bg-white shadow-lg rounded-lg">
      <h2 className="text-3xl font-bold text-center mb-6 text-secondary">Book a Delivery</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="sender" placeholder="Sender Name" className="w-full border p-3 rounded-lg" onChange={handleChange} required />
        <input name="receiver" placeholder="Receiver Name" className="w-full border p-3 rounded-lg" onChange={handleChange} required />
        <input name="pickup" placeholder="Pickup Address" className="w-full border p-3 rounded-lg" onChange={handleChange} required />
        <input name="destination" placeholder="Delivery Address" className="w-full border p-3 rounded-lg" onChange={handleChange} required />
        <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg hover:bg-blue-700">
          Confirm Booking
        </button>
      </form>
    </div>
  );
};

export default Book;
