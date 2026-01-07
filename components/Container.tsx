import type { ReactNode } from "react";

interface IContainer {
  children: ReactNode;
}

export default function Container({ children }: IContainer) {
  return (
    <div className="container mx-auto px-5 lg:px-0">{children}</div>
  );
}
