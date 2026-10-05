import { SignIn } from "@clerk/nextjs";
import TopLeftLogo from "@/components/layout/TopLeftLogo";

export function generateStaticParams() {
  return [{ "sign-in": [] }];
}

export default function SignInPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#08080A] py-12 px-4 relative">
      <div className="absolute top-6 left-6">
        <TopLeftLogo />
      </div>
      <SignIn fallbackRedirectUrl="/instatry/dashboard" />
    </div>
  );
}