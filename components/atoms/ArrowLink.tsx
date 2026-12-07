import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export function ArrowLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      className="arrow-link"
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
      <span className="arrow-circle">
        {external ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
      </span>
    </a>
  );
}
