import React, { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

const PasswordField = ({
  label,
  placeholder,
  value,
  onChange,
  name,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="mb-5">
      <label className="block mb-2 font-medium">
        {label}
      </label>

      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full border rounded-xl px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-violet-500"
        />

        <button
          type="button"
          className="absolute right-4 top-4"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <FiEyeOff /> : <FiEye />}
        </button>
      </div>
    </div>
  );
};

export default PasswordField;