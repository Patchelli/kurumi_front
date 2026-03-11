// FormInputs.tsx
interface FormInputsProps {
  children: React.ReactNode;
  className?: string;
}

const FormInputs: React.FC<FormInputsProps> = ({ children, className }) => {
  return (
    <div className={(className = "w-full pl-0 md:pl-4 pt-5")}>{children}</div>
  );
};

export default FormInputs;
