import { Controller } from "react-hook-form";
import type { InputTypes } from "./input.types";
import { useInputType } from "./hooks/useInputType";
import { getErrorMessage } from "./utils/errorHandler";
import { renderIconRight } from "./utils/iconRenderer";
import { InputLabel } from "./ui/InputLabel";
import { InputIcon } from "./ui/InputIcon";
import { TextField } from "./ui/TextField";
import { TextArea } from "./ui/TextArea";
import { CheckboxField } from "./ui/CheckboxField";
import { CheckboxCircleField } from "./ui/CheckboxCircleField";
import { ErrorMessage } from "./ui/ErrorMessage";
import React, { memo, useCallback, useId } from "react";

const Input = memo(
   ({
      control,
      name,
      label,
      errors,
      disabled,
      placeholder,
      type,
      maxLength = 255,
      mandatory,
      iconLeft,
      iconRight,
      iconRightSecondary,
      onBlur,
      mask,
      onChange: onChangeProps,
      id: idProp,
      textarea,
      checkbox,
      checkboxCircle,
      className,
      title,
   }: InputTypes) => {
      const { inputType, togglePasswordVisibility } = useInputType(type);
      const reactId = useId();
      const id = idProp || reactId;
      const error = getErrorMessage(name, errors);
      const errorId = error ? `${id}-error` : undefined;

      const renderInputField = useCallback(
         (field: any) => {
            const commonProps = {
               ...field,
               id,
               disabled,
               onBlur,
               onChangeProps,
               "aria-invalid": !!error,
               "aria-describedby": errorId,
            };

            if (checkbox) {
               return (
                  <CheckboxField
                     {...commonProps}
                     label={label}
                     mandatory={mandatory}
                  />
               );
            }

            if (checkboxCircle) {
               return (
                  <CheckboxCircleField
                     {...commonProps}
                     label={label}
                     mandatory={mandatory}
                  />
               );
            }

            if (textarea) {
               return (
                  <TextArea
                     {...commonProps}
                     placeholder={placeholder}
                     maxLength={maxLength}
                     mask={mask}
                     iconLeft={iconLeft}
                     iconRight={iconRight}
                     iconRightSecondary={iconRightSecondary}
                  />
               );
            }

            return (
               <TextField
                  {...commonProps}
                  type={inputType}
                  placeholder={placeholder}
                  maxLength={maxLength}
                  mask={mask}
                  iconLeft={iconLeft}
                  iconRight={iconRight}
                  iconRightSecondary={iconRightSecondary}
               />
            );
         },
         [
            id,
            disabled,
            onBlur,
            onChangeProps,
            error,
            errorId,
            checkbox,
            label,
            mandatory,
            checkboxCircle,
            textarea,
            placeholder,
            maxLength,
            mask,
            iconLeft,
            iconRight,
            iconRightSecondary,
            inputType,
         ]
      );

      const renderIcons = useCallback(
         () => (
            <>
               {iconLeft && (
                  <InputIcon
                     icon={iconLeft}
                     position="left"
                     hasLabel={!!label}
                  />
               )}
               {iconRight && (
                  <InputIcon
                     icon={
                        renderIconRight(
                           inputType,
                           iconRight,
                           iconRightSecondary
                        ) || iconRight
                     }
                     position="right"
                     hasLabel={!!label}
                  />
               )}
               {iconRightSecondary && (
                  <InputIcon
                     icon={iconRightSecondary}
                     position="rightSecondary"
                     hasLabel={!!label}
                     onClick={togglePasswordVisibility}
                  />
               )}
            </>
         ),
         [
            iconLeft,
            label,
            iconRight,
            inputType,
            iconRightSecondary,
            togglePasswordVisibility,
         ]
      );

      // For checkboxes, the label is rendered inside the field component.
      const shouldRenderLabel = !checkbox && !checkboxCircle;

      return (
         <div
            className={`w-full flex flex-col justify-start items-start gap-2 relative ${className}`}
         >
            {shouldRenderLabel && (
               <InputLabel
                  label={label}
                  mandatory={mandatory}
                  title={title}
                  htmlFor={id}
               />
            )}

            <Controller
               name={name}
               control={control}
               render={({ field }) => (
                  <div className="w-full relative">
                     {!checkbox && !checkboxCircle && renderIcons()}
                     {renderInputField(field)}
                     <ErrorMessage error={error} id={errorId} />
                  </div>
               )}
            />
         </div>
      );
   }
);

export default Input;
