import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addUserTrip } from "../../redux/userSlice";
import {
  FiX,
  FiCalendar,
  FiDollarSign,
  FiMapPin,
  FiCompass,
  FiActivity,
  FiTrash,
  FiPlus,
} from "react-icons/fi";
import { FaPlaneDeparture } from "react-icons/fa";

const UserFormTrip = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();

  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    title: "",
    destination: "",
    startDate: "",
    endDate: "",
    budget: "",
    activity: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const [activities, setActivities] = useState([]);

  const handleAddActivity = () => {
    if (formData.activity.trim() !== "") {
      setActivities((prev) => [...prev, formData.activity.trim()]);
      setFormData((prev) => ({ ...prev, activity: "" })); // clear input
    }
  };

  const handleDeleteActivity = (index) => {
    setActivities((prev) => prev.filter((_, i) => i !== index));
  };

  function handleSubmit(e) {
    e.preventDefault();
    if (
      !formData.title ||
      !formData.destination ||
      !formData.startDate ||
      !formData.endDate ||
      !formData.budget
    ) {
      return alert("Please fill all fields");
    }

    const newTrip = {
      title: formData.title,
      destination: formData.destination,
      startDate: formData.startDate,
      endDate: formData.endDate,
      budget: formData.budget,
      activities,
      createdAt: new Date().toISOString(),
    };
    dispatch(addUserTrip(newTrip));

    // reset form
    setFormData({
      title: "",
      destination: "",
      startDate: "",
      endDate: "",
      budget: "",
      activity: "",
    });
    setActivities([])
    onClose()
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/70 backdrop-blur-sm">
      <div className="w-full max-h-[6000px] max-w-xl bg-[#05131a] border border-[#13A4EC] rounded-xl p-8 shadow-[0_3px_12px_rgba(19,164,236,0.6)] relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute cursor-pointer top-3 right-3 text-gray-400 hover:text-white"
        >
          <FiX size={20} />
        </button>

        {/* Heading */}
        <div className="overflow-y-auto">
          <div className="flex flex-col items-center mb-8">
            <FaPlaneDeparture className="text-[#13A4EC] text-4xl mb-3" />
            <h1 className="text-white text-xl font-semibold tracking-wide">
              Plan Your Next Adventure
            </h1>
            <p className="text-gray-400 mt-1 text-sm text-center">
              Every journey begins with a click.
            </p>
          </div>

          {/* Form */}
          <form className="space-y-5 p-1" onSubmit={handleSubmit}>
            {/* Trip Title */}
            <div className="relative">
              <FiCompass className="absolute top-3 left-3 text-gray-400" />
              <input
                type="text"
                placeholder="Trip Title"
                required
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-10 py-3 rounded-lg bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#13A4EC] focus:bg-white/15 transition"
              />
            </div>

            {/* Destination */}
            <div className="relative">
              <FiMapPin className="absolute top-3 left-3 text-gray-400" />
              <input
                type="text"
                placeholder="Destination"
                required
                name="destination"
                onChange={handleChange}
                value={formData.destination}
                className="w-full px-10 py-3 rounded-lg bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#13A4EC] focus:bg-white/15 transition"
              />
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-2">
              {/* Start Date */}
              <div className="relative">
                <label className="text-gray-400 text-xs mb-1 block">
                  Start Date
                </label>
                <FiCalendar className="absolute top-10 left-3 text-gray-400" />
                <input
                  type="date"
                  required
                  name="startDate"
                  onChange={handleChange}
                  value={formData.startDate}
                  className="w-full px-10 py-3 rounded-lg bg-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#13A4EC] focus:bg-white/15 transition"
                />
              </div>
              {/* End Date */}
              <div className="relative">
                <label className="text-gray-400 text-xs mb-1 block">
                  End Date
                </label>
                <FiCalendar className="absolute top-10 left-3 text-gray-400" />
                <input
                  type="date"
                  required
                  name="endDate"
                  onChange={handleChange}
                  value={formData.endDate}
                  className="w-full px-10 py-3 rounded-lg bg-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#13A4EC] focus:bg-white/15 transition"
                />
              </div>
            </div>

            {/* Budget */}
            <div className="relative">
              <FiDollarSign className="absolute top-3 left-3 text-gray-400" />
              <input
                type="number"
                placeholder="Estimated Budget"
                required
                name="budget"
                onChange={handleChange}
                value={formData.budget}
                className="w-full px-10 py-3 rounded-lg bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#13A4EC] focus:bg-white/15 transition"
              />
            </div>

            {/* Activities */}
            <div className="relative">
              <FiActivity className="absolute top-3 left-3 text-gray-400" />
              <input
                type="text"
                placeholder="Add Activity"
                name="activity"
                value={formData.activity}
                onChange={handleChange}
                className="w-full px-10 py-3 rounded-lg bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#13A4EC] focus:bg-white/15 transition"
              />
              <span
                onClick={handleAddActivity}
                className="absolute top-3 right-3 bg-[#13A4EC] p-1 rounded-sm cursor-pointer hover:bg-[#1378ec]"
              >
                <FiPlus className="cursor-pointer" />
              </span>

              {/* List of activities */}
              <div className="mt-5 space-y-2">
                {activities.map((act, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between border border-[#13A4EC] text-white px-3 py-2 rounded-lg"
                  >
                    <span>{act}</span>
                    <div className="cursor-pointer bg-red-500 text-white p-1 rounded-sm">
                      <FiTrash onClick={() => handleDeleteActivity(index)} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Save Button */}
            <button
              type="submit"
              className="w-full bg-[#13A4EC] hover:shadow-[0_3px_12px_rgba(19,164,236,0.7)] text-white py-3 cursor-pointer rounded-lg font-medium text-sm transition"
            >
              Save Trip
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UserFormTrip;
