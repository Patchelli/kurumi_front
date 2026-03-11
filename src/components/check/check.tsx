

import { Controller } from "react-hook-form";
import { memo } from "react";
import type { CheckPropsType } from "./check.types";

const Check = ({
  control,
  errors,
  name,
  disabled,
  change,
  value,
  id,
}: CheckPropsType) => {
  const renderInput = (value: any, onChange: (...event: any) => void) => {
    return (
      <label className="relative flex items-center cursor-pointer select-none mb-2">
        <input
          type="checkbox"
          className="peer absolute h-[20px] w-[20px] opacity-10 cursor-pointer"
          checked={!!value}
          onChange={(e) => onChange(e.target.checked)}
          disabled={disabled}
        />
        <span
          id={`${id}-checkbox`}
          className={`
          h-[20px] w-[20px] flex-shrink-0 rounded border border-neutral-300 bg-white
          ${disabled ? "bg-gray-300 cursor-not-allowed" : "hover:border-red"}
          ${value ? "border-red bg-red" : ""}
          relative
        `}
        >
          {value && (
            <span
              className={`
            absolute left-[5px] bottom-[3px] w-2 h-4 border-solid border-purple-600
            border-r-[3px] border-b-[3px] rotate-45
            opacity-70 peer-checked:opacity-100
            transition-opacity duration-150
          `}
            />
          )}
        </span>
      </label>
    );
  };

  return (
    <div id={id ?? "checkComponent"}>
      {!!control && !!name && (
        <Controller
          name={name}
          control={control}
          render={({ field: { onChange, value } }) => (
            <>
              {renderInput(value, onChange)}
              {errors[name] && (
                <span className="w-full p-0 text-red text-sm">
                  {errors[name]?.message}
                </span>
              )}
            </>
          )}
        />
      )}

      {!!change && renderInput(value, change)}
    </div>
  );
};

export default memo(Check);
