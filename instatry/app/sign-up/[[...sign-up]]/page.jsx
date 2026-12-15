import { SignUp } from "@clerk/nextjs";
import TopLeftLogo from "@/components/layout/TopLeftLogo";

export function generateStaticParams() {
  return [{ "sign-up": [] }];
}

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#08080A] py-12 px-4 relative">
      <div className="absolute top-6 left-6">
        <TopLeftLogo />
      </div>
      <SignUp fallbackRedirectUrl="/instatry/assistant" />
    </div>
  );
}