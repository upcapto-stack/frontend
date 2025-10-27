import Navigation from '@/components/layout/Navigation';

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation userRole="super-admin" />
      <main>{children}</main>
    </div>
  );
}
