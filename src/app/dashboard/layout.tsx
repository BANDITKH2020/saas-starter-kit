import { Sidebar } from "@/components/layout/sidebar";
import { UserNav } from "@/components/layout/user-nav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen overflow-hidden">
      {/* Sidebar - Desktop hidden on mobile */}
      <aside className="hidden w-64 flex-col md:flex">
        <Sidebar />
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-6 lg:h-[60px]">
            <div className="w-full flex-1">
                {/* Search Box placeholder */}
                <form>
                  <div className="relative">
                    <input 
                      className="w-full md:w-[300px] rounded-md border border-slate-200 px-4 py-1.5 text-sm outline-none focus:ring-2 focus:ring-slate-950" 
                      placeholder="Search..." 
                    />
                  </div>
                </form>
            </div>
            {/* User Profile Dropdown */}
            <UserNav /> 
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
            {children}
        </main>
      </div>
    </div>
  );
}