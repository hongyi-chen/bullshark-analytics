import { CSSProperties, PropsWithChildren } from "react";

const visuallyHiddenStyles: CSSProperties = {
  position: "absolute",
  width: "1px",
  height: "1px",
  padding: "0",
  margin: "-1px",
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: "0",
};

interface VisuallyHiddenProps extends PropsWithChildren {
  as?: "span" | "div" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "label";
}

export default function VisuallyHidden({
  children,
  as: Component = "span",
}: VisuallyHiddenProps) {
  return <Component style={visuallyHiddenStyles}>{children}</Component>;
}
