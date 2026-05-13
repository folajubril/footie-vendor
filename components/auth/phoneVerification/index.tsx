import React, { useRef, useState, useEffect, Suspense } from "react";
import Link from "next/link";
import Button from "@/components/General/Button";
import Logo from "@/components/SVG/logo";
import { useSearchParams, useRouter } from 'next/navigation';
import { useVerifyOtp } from "@/hooks/auth/useVerifyOtp";

function NumberInput({
    length,
    value,
    onChange,
    hasError,
}: {
    length: number;
    value: string;
    onChange: (val: string) => void;
    hasError?: boolean;
}) {
    const inputs = useRef<Array<HTMLInputElement | null>>([]);
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
        const val = e.target.value.replace(/\D/g, "");
        const valueArray = value.padEnd(length, " ").split("");
        valueArray[idx] = val[0] || "";
        const newValue = valueArray.join("").trimEnd();
        onChange(newValue);
        if (val && idx < length - 1) {
            inputs.current[idx + 1]?.focus();
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, idx: number) => {
        if (e.key === "Backspace" && !value[idx] && idx > 0) {
            inputs.current[idx - 1]?.focus();
        }
    };

    return (
        <div className="flex gap-2 justify-center mb-4 p-2 rounded">
            {Array.from({ length }).map((_, idx) => (
                <input
                    key={idx}
                    ref={el => { inputs.current[idx] = el; }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={value[idx] || ""}
                    onChange={e => handleChange(e, idx)}
                    onKeyDown={e => handleKeyDown(e, idx)}
                    className={`w-12 h-12 rounded-[10px] border bg-white ${hasError
                        ? "border-red-500"
                        : "border-[#E2E4E9]"
                        } text-center text-[#0A0D14] text-xl font-semibold focus:outline-none transition-all focus:shadow-[0px_0px_0px_2px_#FFFFFF,0px_0px_0px_4px_#E4E5E7]`}
                />
            ))}
        </div>
    );
}

function PhoneVerificationContent() {
    const [code, setCode] = useState("");
    const [hasError, setHasError] = useState(false);
    const [timer, setTimer] = useState(120);
    const searchParams = useSearchParams();
    const router = useRouter();
    const email = searchParams.get('email');
    const { mutate, isLoading, isError, error } = useVerifyOtp();

    useEffect(() => {
        if (timer > 0) {
            const t = setTimeout(() => setTimer(timer - 1), 1000);
            return () => clearTimeout(t);
        }
    }, [timer]);

    const handleContinue = () => {
        if (code.length !== 6) {
            setHasError(true);
            return;
        }

        if (email) {
            mutate({ email, otp: code });
        } else {
            console.error('No email found in params');
        }
    };

    const handleResend = () => {
        setTimer(120);
        setHasError(false);
        setCode("");
        // trigger resend code
    };

    return (
        <div className="flex flex-col items-center justify-center bg-gray-100 relative">
            <button
                className="self-start text-gray-500 mb-2 flex hover:text-gray-700 cursor-pointer"
                onClick={() => window.history.back()}
                aria-label="Go back"
            >
                <svg width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M15 18l-6-6 6-6" />
                </svg>
                Go Back
            </button>
            <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md flex gap-5 flex-col items-center">
                <div>
                    <Logo width="95.6px" height="24px" />
                </div>
                <div className="flex flex-col">
                    <h2 className="text-[20px] font-medium text-center">Verify your email</h2>
                    <p className="text-[#525866] text-center font-normal mt-2">
                        Enter the 6 digit code sent to <span className="font-semibold">{email || 'your email'}</span>
                    </p>
                </div>

                <NumberInput
                    length={6}
                    value={code}
                    onChange={val => {
                        setCode(val);
                        setHasError(false);
                    }}
                    hasError={hasError || isError}
                />
                {(hasError || isError) && (
                    <p className="text-red-500 text-sm mt-2">
                        {isError ? ((error as any)?.response?.data?.error || 'Verification failed') : "Please enter the 6 digit code."}
                    </p>
                )}

                <Button
                    className=" w-full py-3 rounded-lg text-white font-semibold cursor-pointer"
                    variant="primary"
                    onClick={handleContinue}
                    disabled={isLoading}
                >
                    {isLoading ? 'Verifying...' : 'Continue'}
                </Button>
                <div className=" text-center">
                    <span className="text-[#525866] text-[14px]">I have an account? </span>
                    <Link href="/" className="text-[#365903] text-[14px] font-semibold hover:underline">
                        Login
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default function PhoneVerification() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PhoneVerificationContent />
        </Suspense>
    );
}