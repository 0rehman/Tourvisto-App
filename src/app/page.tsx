import AuthCard from "@/components/auth-card";
import AuthWrapper from "@/components/auth-wrapper";

export default function UserLogin() {
  return <AuthWrapper>
    <AuthCard heading="Start Your Travel Journey" description="Sign in with Google to explore AI-generated itineraries, trending destinations, and much more" />
  </AuthWrapper>;
}