import { SignIn } from "@clerk/clerk-react";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="glow-primary rounded-xl p-1">
        <SignIn />
      </div>
    </div>
  );
}
