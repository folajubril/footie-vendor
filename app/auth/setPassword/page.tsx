'use client';

import PasswordSetup from '@/components/auth/passwordSetup';
import Logo from '@/components/SVG/logo';

export default function SetPasswordPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center pt-12 px-4">
      <PasswordSetup />
      <div className="mt-40">
        <Logo />
      </div>
    </div>
  );
}