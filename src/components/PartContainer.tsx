import type { ReactNode, CSSProperties } from "react";
import type { BackgroundType } from "../types/general";
import { backgroundNext } from "../tools/backgroundNext";

type Props = {
  backgroundType?: BackgroundType["backgroundType"];
  children: ReactNode;
} & CSSProperties;

const PartContainer = ({
  backgroundType = "primary",
  children,
  ...css
}: Props) => {
  return (
    <div style={{ padding: "40px", ...css, ...backgroundNext(backgroundType) }}>
      {children}
    </div>
  );
};

export default PartContainer;
