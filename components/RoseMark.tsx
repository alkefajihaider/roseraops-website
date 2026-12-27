export default function RoseMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden className="shrink-0">
      <path d="M16 17v11" stroke="#2F6F5E" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M16 24c-4 0-7-2-8-5 4-1 7 1 8 5Z" fill="#AFC7B5" stroke="#2F6F5E" strokeWidth="0.8" />
      <circle cx="16" cy="11" r="7.5" fill="#FBEDED" stroke="#B86F6F" strokeWidth="1.1" />
      <path
        d="M16 5.5c2.4 1.6 3.8 3.4 3.8 5.5S18.4 15 16 16.5C13.6 15 12.2 13.1 12.2 11S13.6 7.1 16 5.5Z"
        fill="#D8A7A7"
      />
      <path d="M16 7.5v8" stroke="#B86F6F" strokeWidth="0.8" />
      <path d="M12.6 9.4 19.4 12.6M19.4 9.4 12.6 12.6" stroke="#B86F6F" strokeWidth="0.7" />
    </svg>
  );
}
