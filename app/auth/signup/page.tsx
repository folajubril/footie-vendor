import SignUpForm from '@/components/auth/SignUpForm';
import Logo from '@/components/SVG/logo';

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center pt-12 px-4">
      <SignUpForm />
    </div>
  );
}