export type GoogleLogoProps = {
  className?: string;
};

export default function GoogleLogo({ className = "h-6 w-6" }: GoogleLogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M21.6 12.23c0-.71-.06-1.24-.2-1.8h-9.18v3.27h5.39a4.7 4.7 0 0 1-2 3.03l-.02.11 2.9 2.24.2.02c1.83-1.69 2.91-4.18 2.91-6.87Z"
      />
      <path
        fill="#34A853"
        d="M12.22 21.78c2.62 0 4.82-.86 6.43-2.68l-3.06-2.37c-.82.55-1.92.94-3.37.94a5.85 5.85 0 0 1-5.54-4.04l-.11.01-3.01 2.33-.04.1a9.7 9.7 0 0 0 8.7 5.71Z"
      />
      <path
        fill="#FBBC05"
        d="M6.68 13.63a6 6 0 0 1-.32-1.92c0-.67.12-1.31.31-1.92v-.12L3.62 7.3l-.1.05a9.75 9.75 0 0 0 0 8.72l3.16-2.44Z"
      />
      <path
        fill="#EA4335"
        d="M12.22 5.75c1.82 0 3.04.79 3.74 1.44l2.76-2.69a9.29 9.29 0 0 0-6.5-2.53 9.7 9.7 0 0 0-8.7 5.38l3.15 2.44a5.88 5.88 0 0 1 5.55-4.04Z"
      />
    </svg>
  );
}
