import { Link } from "react-router-dom";
import "./Button.css";

type Props = {
  children: React.ReactNode;
  href?: string;
  to?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  type?: "button" | "submit";
};

export function Button({ children, href, to, onClick, variant = "primary", type = "button" }: Props) {
  const className = `btn ${variant === "ghost" ? "btn-ghost" : "btn-primary"}`;
  if (to) return <Link className={className} to={to}>{children}</Link>;
  if (href) return <a className={className} href={href}>{children}</a>;
  return (
    <button className={className} onClick={onClick} type={type}>
      {children}
    </button>
  );
}
