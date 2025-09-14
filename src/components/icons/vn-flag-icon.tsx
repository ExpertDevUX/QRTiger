import { SVGProps } from "react";

export function VnFlagIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" {...props}>
      <rect fill="#da251d" width="900" height="600" />
      <path
        fill="#ff0"
        d="m450 115.6-103.5 318.2 270.8-196.7H179.2l270.8 196.7z"
      />
    </svg>
  );
}
