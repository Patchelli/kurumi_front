import { getSelectContainerClasses } from "../utils/styleUtils";

interface SelectFieldProps {
   value: string;
   onClick: () => void;
   iconLeft?: boolean;
   disabled?: boolean;
   id?: string;
}

export const SelectField = ({
   value,
   onClick,
   iconLeft,
   disabled,
   id,
}: SelectFieldProps) => {
   return (
      <div
         className={getSelectContainerClasses(!!iconLeft, disabled)}
         onClick={onClick}
         id={`${id}-base`}
      >
         {value}
      </div>
   );
};
