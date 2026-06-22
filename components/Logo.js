export default function ToothLogo({ className = "h-8 w-8" }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 4C12 4 9 7 9 11C9 14 10 16 10 19C10 22 11 26 13 27C14.5 27.8 15.5 26 16 24C16.5 26 17.5 27.8 19 27C21 26 22 22 22 19C22 16 23 14 23 11C23 7 20 4 16 4Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M13 12L15 14L19 10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
