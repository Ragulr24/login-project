import React from "react";

const InputField = ({
  label,
  type='text',
  name,
  onChange,
  value='',
  error,
  ...props
}) => {
  return (

      <div className="flex flex-col">
        <label htmlFor={name} className="font-semibold mb-1">
          {label}
        </label>
        <input
          className="h-10 w-full border border-black p-2 m-1 rounded-md"
          id={name}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          {...props}
        />
        {error && <span className="text-red-500 text-sm mt-1">{error}</span>}
      </div>

  );
};

export default InputField;
