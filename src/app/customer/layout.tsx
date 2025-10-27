import Navigation from '@/components/layout/Navigation';

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation userRole="customer" />
      <main>{children}</main>
    </div>
  );
}
