import type { ReactNode } from "react";

type PageContentShellProps = {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
};

export default function PageContentShell({
  children,
  className = "",
  contentClassName = "",
}: PageContentShellProps) {
  return (
    <div className={`mx-auto w-full max-w-[1280px] px-6 pt-3 xl:px-8 ${className}`.trim()}>
      <div className={`flex w-full max-w-[820px] flex-col gap-4 ${contentClassName}`.trim()}>
        {children}
      </div>
    </div>
  );
}

