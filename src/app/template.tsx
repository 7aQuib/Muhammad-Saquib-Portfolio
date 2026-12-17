"use client";

export default function Template({ children }: { children: React.ReactNode }) {
  // Avoid hiding initial above-the-fold HTML at opacity: 0 on initial paint
  return (
    <div className="flex-1 flex flex-col relative z-10 w-full h-full">
      {children}
    </div>
  );
}
