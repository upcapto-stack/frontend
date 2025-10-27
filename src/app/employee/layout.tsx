import Navigation from '@/components/layout/Navigation';

export default function EmployeeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation userRole="employee" />
      <main>{children}</main>
    </div>
  );
}
