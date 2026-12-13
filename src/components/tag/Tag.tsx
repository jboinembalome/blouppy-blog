import { Link } from "../link/Link";
import React from "react";

export interface TagProps {
  text?: string;
  link?: string;
  isRoundedFull?: boolean;
  className?: string;
}

export const Tag = ({ text, link, className = "" }: TagProps) => {
  const concatClassName = `chip ${link ? "transition-colors hover:border-accent" : ""} ${className}`;

  if (link)
    return (
      <Link to={link} className={concatClassName}>
        {text}
      </Link>
    );

  return <span className={concatClassName}>{text}</span>;
};
