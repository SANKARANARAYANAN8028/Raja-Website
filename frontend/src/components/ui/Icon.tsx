const paths: Record<string, string> = {
  spark: "M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z",
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-4a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0-4a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  search: "M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm10 2-4.3-4.3",
  link: "M10 13a5 5 0 0 0 7.5.1l1.4-1.4a5 5 0 0 0-7.1-7.1L10.5 6M14 11a5 5 0 0 0-7.5-.1L5.1 12.3a5 5 0 0 0 7.1 7.1L13.5 18",
  cpu: "M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3M7 7h10v10H7z",
  camera: "M4 8h3l2-2h6l2 2h3v12H4z M12 18a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",
  share: "M4 12v8h16v-8 M12 16V4 M8 8l4-4 4 4",
  megaphone: "M4 10v4l10 4V6L4 10z M14 8.5 20 6v12l-6-2.5 M7.5 14.5 8 20h3l.4-4",
  chart: "M4 20h16 M7 16v-5 M12 16V8 M17 16v-8",
  image: "M4 5h16v14H4z M4 16l5-5 4 4 2-2 5 5",
  pen: "M12 20h9 M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z",
  layout: "M4 4h16v16H4z M4 10h16 M10 10v10",
  chip: "M6 6h12v12H6z M9 2v4 M15 2v4 M9 18v4 M15 18v4 M2 9h4 M2 15h4 M18 9h4 M18 15h4",
  mic: "M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z M5 11a7 7 0 0 0 14 0 M12 18v3",
  network: "M12 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M5 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M12 8v3 M7.2 16.2 10.5 12 M16.8 16.2 13.5 12",
  message: "M4 5h16v12H7l-3 3z",
  light: "M9 18h6 M10 22h4 M12 2a7 7 0 0 1 4 12c-.8.7-1 1.4-1 2H9c0-.6-.2-1.3-1-2A7 7 0 0 1 12 2z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2",
  refresh: "M21 12a9 9 0 1 1-2.6-6.3M21 4v6h-6",
};

export function Icon({ name, size = 22 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name] || paths.spark} />
    </svg>
  );
}
