import React from "react";
import { brandLogoUrl } from "../vendor/runtime.js";
const BrandLogo = ({ className: e = `` }) => (
  <div className={`flex items-center justify-center bg-[#f7f7f7] ${e}`}>
    <img
      src={brandLogoUrl}
      alt="Prime Solar"
      className="w-full max-w-[280px] h-auto object-contain"
    />
  </div>
);
export { BrandLogo };
