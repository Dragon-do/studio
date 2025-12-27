import type { LucideProps } from "lucide-react";

export const Icons = {
  logo: (props: LucideProps) => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M16 8C16 4.68629 13.3137 2 10 2C6.68629 2 4 4.68629 4 8V16C4 19.3137 6.68629 22 10 22C13.3137 22 16 19.3137 16 16"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 16C8 19.3137 10.6863 22 14 22C17.3137 22 20 19.3137 20 16V8C20 4.68629 17.3137 2 14 2C10.6863 2 8 4.68629 8 8"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};
