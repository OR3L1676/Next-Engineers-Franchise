import { type ReactNode } from "react";
import type { BackgroundType } from "../types/general";
import { backgroundNext } from "../tools/backgroundNext";

type Props = {
  backgroundType?: BackgroundType["backgroundType"];
  children: ReactNode;
};

const PartContainer = ({ backgroundType = "primary", children }: Props) => {
  return (
    <div style={{ ...backgroundNext(backgroundType), padding: "40px" }}>
      {children}
    </div>
  );
};

export default PartContainer;
