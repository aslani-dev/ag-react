import clsx from "clsx";
import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: ReactNode;
}

function Card({ className, children, ...rest }: CardProps) {
  const classes = clsx(
    "bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col shadow-md",
    "transition-all duration-300 ease-in-out hover:shadow-lg hover:border-gray-300",

    className
  );

  return (
    <div className={classes} dir="rtl" {...rest}>
      {children}
    </div>
  );
}

interface CardSectionProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: ReactNode;
}

function CardHeader({ className, children, ...rest }: CardSectionProps) {
  const classes = clsx(
    "p-6 border-b border-gray-200 text-2xl font-bold",
    className
  );

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}

function CardTitle({
  className,
  children,
  ...rest
}: Omit<CardSectionProps, "className"> & { className?: string }) {
  const classes = clsx(
    "font-semibold text-gray-800  text-center !mb-8",
    className
  );

  return (
    <h3 className={classes} {...rest}>
      {children}
    </h3>
  );
}

function CardContent({ className, children, ...rest }: CardSectionProps) {
  const classes = clsx("px-6 py-5 text-gray-700 leading-relaxed", className);

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}

function CardFooter({ className, children, ...rest }: CardSectionProps) {
  const classes = clsx(
    "px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end items-center gap-3",
    className
  );

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}

// Attach subcomponents
Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Content = CardContent;
Card.Footer = CardFooter;

export default Card;
