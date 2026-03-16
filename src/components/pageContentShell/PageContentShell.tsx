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
    <div className={`w-full px-0 pt-2 sm:pt-3 ${className}`.trim()}>
      <div className={`flex w-full max-w-full flex-col gap-4 ${contentClassName}`.trim()}>
        {children}
      </div>
    </div>
  );
}
