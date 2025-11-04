import AuthCard from "@/components/auth-card";
import AuthWrapper from "@/components/auth-wrapper";
import { Sidebar } from "@/components/ui/sidebar";

export default function AdminLogin() {
  return <AuthWrapper>
    <AuthCard
      description="Sign in with Google to manage destinations, itineraries, and user activity with ease"
    />
  </AuthWrapper>;
}