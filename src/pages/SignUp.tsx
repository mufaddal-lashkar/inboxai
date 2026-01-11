import { SignUp } from "@clerk/clerk-react";

export default function SignUpPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-background">
            <div className="glow-primary rounded-xl p-1">
                <SignUp />
            </div>
        </div>
    );
}
