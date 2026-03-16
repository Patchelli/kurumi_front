import { IHeader } from "./header.types";
import Button from "../button/button";
import { MdKeyboardArrowRight } from "react-icons/md";
import { BsHouse } from "react-icons/bs";

const Header = ({ subtitle, title, actions, pageRoad, rightExtras }: IHeader) => {
  return (
    <header className="w-full flex flex-col gap-3 pb-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <div className="flex flex-row items-center">
            <h2
              id="title"
              className="font-roboto font-bold sm:text-[1.5rem] text-[1.25rem] tracking-normal"
            >
              {title}
            </h2>
          </div>

          {subtitle && (
            <h3 className="font-roboto font-normal text-[0.875rem] leading-[100%] text-[var(--md-sys-color-on-surface-variant)]">
              {subtitle}
            </h3>
          )}
        </div>

        <div className="flex w-full flex-wrap items-center gap-2 md:w-auto md:justify-end">
          {rightExtras}
          {actions?.map((action, index) => (
            <Button key={index} {...action} />
          ))}
        </div>
      </div>

      <div className="w-full h-[1px] bg-[var(--md-sys-color-outline-variant)]"></div>

      <div className="flex flex-row flex-wrap items-center gap-2">
        {pageRoad?.map((item, index) => (
          <div
            key={index}
            className="font-roboto font-normal text-[0.875rem] leading-[100%] flex flex-row items-center gap-2 text-[var(--md-sys-color-on-surface)]"
          >
            {index === 0 && <BsHouse size={16} className="text-[var(--md-sys-color-tertiary)]" />}

            <span className="text-[var(--md-sys-color-on-surface-variant)]">{item}</span>

            {index !== pageRoad.length - 1 && <MdKeyboardArrowRight size={16} />}
          </div>
        ))}
      </div>
    </header>
  );
};

export default Header;
