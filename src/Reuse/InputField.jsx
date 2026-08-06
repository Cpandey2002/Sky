import React from "react";

const InputField = ({
  label,
  name,
  value,
  onChange,
  placeholder = "",
  required = true,
  type = "text",
  readOnly = false,
  Icon,
  // required = true,
}) => {
  return (
    <div className="flex flex-col">
      <label className="text-base font-medium mb-1 text-gray-700">
        {label}
      </label>

      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Icon />
          </div>
        )}

        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          readOnly={readOnly}
          className={`w-full px-3 py-2 text-base border border-gray-300 rounded-lg 
          focus:ring-2 focus:ring-red-500 focus:outline-none
          ${Icon ? "pl-10" : "pl-3"}`}
        />
      </div>
    </div>
  );
};

export default InputField;