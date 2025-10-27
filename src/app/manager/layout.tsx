import Navigation from '@/components/layout/Navigation';

export default function ManagerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation userRole="manager" />
      <main>{children}</main>
    </div>
  );
}
