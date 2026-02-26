import React from "react";
import s from "./style.module.css";
import clsx from "clsx";

type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

interface HeadingProps {
    as?: HeadingLevel;
    size?: "xl" | "lg" | "md" | "sm";
    variant?: "default" | "gradient" | "muted";
    align?: "left" | "center" | "right";
    children: React.ReactNode;
    className?: string;
}

function Heading(
    {
        as: Tag = "h2",
        size = "md",
        variant = "default",
        align = "left",
        children,
        className = "",
    }: HeadingProps) {
    return (
        <Tag className={clsx(
            s.Heading,
            s[`Heading--${size}`],
            s[`Heading--${variant}`],
            s[`Heading--${align}`],
            className
        )}
        >
            {children}
        </Tag>
    );
};

export {Heading}