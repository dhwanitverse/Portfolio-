import type { ReactNode } from "react";

interface SectionShellProps {
  id?: string;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  fullWidth?: boolean;
}

export default function SectionShell({
  id,
  children,
  className = "",
  innerClassName = "",
  fullWidth = false,
}: SectionShellProps) {
  return (
    <section id={id} className={`section-shell ${className}`}>
      <div className={fullWidth ? innerClassName : `section-inner ${innerClassName}`}>
        {children}
      </div>
    </section>
  );
}
