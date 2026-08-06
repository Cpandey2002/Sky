import React from "react";

const DateField = ({
  label,
  name,
  value,
  onChange,
  required = true,
}) => {
  return (
    <div className="flex flex-col">
      <label className="text-base  font-medium mb-1 text-gray-700">
        {label}
      </label>

      <input
        type="date"
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
      />
      
    </div>
  );
};

export default DateField;