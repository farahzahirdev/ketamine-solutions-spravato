import type { ReactNode } from "react";

/** Renders copy with a smaller superscript ® trademark mark. */
export function BrandText({
  children,
  as: Tag = "span",
  className,
}: {
  children: string;
  as?: "span" | "p" | "h1" | "h2" | "h3" | "li";
  className?: string;
}): ReactNode {
  const parts = children.split(/(®)/g);

  return (
    <Tag className={className}>
      {parts.map((part, i) =>
        part === "®" ? (
          <sup key={i} className="tm-mark">
            ®
          </sup>
        ) : (
          part
        ),
      )}
    </Tag>
  );
}
