import AuthGuard from "@/components/AuthGuard";
import Navbar from "@/components/Navbar";

export default function AppLayout({ children }) {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-[#E5E7EB] px-4 py-6 md:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <Navbar />
          {children}
        </div>
      </div>
    </AuthGuard>
  );
}
