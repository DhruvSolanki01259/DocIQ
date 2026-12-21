
export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="flex min-h-dvh w-full items-center justify-center bg-[#f8fafc] px-4 py-8 sm:px-6">
      {children}
    </main>
  );
}
