import React from "react";

const TextArea = ({
  label,
  name,
  value,
  onChange,
  placeholder = "",
  rows = 3,
  required = true,
}) => {
  return (
    <div className="flex flex-col">
      <label className="text-base font-medium mb-1 text-gray-700">
        {label}
      </label>

      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        required={required}
        className="w-85 h-10 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
      />
    </div>
  );
};

export default TextArea;