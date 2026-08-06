import React from "react";

const SelectField = ({
  label,
  name,
  value,
  onChange,
  options = [],
  required = true,
}) => {
  return (
    <div className="flex flex-col">
      <label className="text-base font-medium mb-1 text-gray-700">
        {label}
      </label>

      <select
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
      >
        <option value="">Select {label}</option>

        {options.map((option, index) => (
          <option key={index} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectField;