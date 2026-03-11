

import { Controller } from "react-hook-form";
import type { CheckboxTypes } from "./checkbox.types";

const Checkbox = ({
  control,
  name,
  label,
  errors,
  disabled,
  mandatory,
  value: checkboxValue,
  onChange: onChangeProps,
  id,
}: CheckboxTypes) => {
  const handleErrorName = () => {
    const fieldName = name;
    const [object, property] = fieldName.split(".");
    if (!!property) return errors[object]?.[property];
    return errors[object];
  };

  return (
    <div
      id={id}
      className="w-full flex flex-col justify-start items-start gap-2 relative"
    >
      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, value } }) => (
          <div className="w-full">
            <div className="flex">
              <input
                type="radio"
                className="w-4 h-4 accent-purple-500"
                checked={value === checkboxValue}
                onChange={() => {
                  onChange(checkboxValue);
                  onChangeProps?.(checkboxValue);
                }}
                style={{
                  cursor: "pointer",
                  width: "20px",
                  height: "20px",
                  accentColor: "#6C2673",
                }}
                disabled={disabled}
                id={`${id}-base`}
              />
              {label && (
                <label className="text-[0.785rem] text-[#262626] ml-2 mb-2 font-normal">
                  {label}
                  <strong className="text-red-500">
                    {mandatory ? "*" : ""}
                  </strong>
                </label>
              )}
            </div>
            {handleErrorName() && (
              <span className="w-full p-0 text-red-500" id={`${id}-error`}>
                {handleErrorName().message}
              </span>
            )}
          </div>
        )}
      />
    </div>
  );
};

export default Checkbox;
