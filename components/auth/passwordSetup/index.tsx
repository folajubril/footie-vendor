import React, { useState } from "react";
import Link from "next/link";
import Button from "@/components/General/Button";
import Input from "@/components/General/Input";

export default function PasswordSetup() {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [hasError, setHasError] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const validatePassword = (pwd: string) => {
        const hasUpperCase = /[A-Z]/.test(pwd);
        const hasNumber = /\d/.test(pwd);
        const hasMinLength = pwd.length >= 8;
        const passwordsMatch = pwd === confirmPassword && confirmPassword !== "";
        
        return {
            hasUpperCase,
            hasNumber,
            hasMinLength,
            passwordsMatch,
            isValid: hasUpperCase && hasNumber && hasMinLength && passwordsMatch
        };
    };

    const validation = validatePassword(password);

    const handleContinue = () => {
        if (!validation.isValid) {
            setHasError(true);
            setErrorMessage("Password must meet all requirements");
            return;
        }
        
        if (password !== confirmPassword) {
            setHasError(true);
            setErrorMessage("Passwords do not match");
            return;
        }
        
        // handle password setup
        console.log("Password setup successful");
    };

    return (
        <div className=" flex flex-col items-center justify-center bg-gray-100 relative">
            {/* Go back button */}
        
            
            <div className="bg-white rounded-2xl shadow-lg p-[24px] w-full max-w-md flex flex-col items-center">
                <h2 className="text-[20px] font-medium mb-2 text-center text-[#0A0D14]">Set up a password</h2>
                <p className="text-[#525866] mb-6 text-center text-[14px] font-normal">
                   Please enter a strong password to help protect your account
                </p>
                
                <div className="w-full space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                        <Input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setHasError(false);
                            }}
                            className="w-[352px]"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                        <Input
                            type="password"
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(e) => {
                                setConfirmPassword(e.target.value);
                                setHasError(false);
                            }}
                            className="w-[352px]"
                        />
                        
                        {/* Password Strength Indicator */}
                        {password && (
                            <div className="w-[352px] flex gap-1 mt-2">
                                {(() => {
                                    const metRequirements = [validation.hasMinLength, validation.hasUpperCase, validation.hasNumber, validation.passwordsMatch].filter(Boolean).length;
                                    const compliance = metRequirements / 4;
                                    
                                    if (compliance === 1) {
                                        // 3 green bars - 100% compliant
                                        return (
                                            <>
                                                <div className="h-1 flex-1 bg-green-500 rounded"></div>
                                                <div className="h-1 flex-1 bg-green-500 rounded"></div>
                                                <div className="h-1 flex-1 bg-green-500 rounded"></div>
                                            </>
                                        );
                                    } else if (compliance >= 0.5) {
                                        // 2 amber bars - 50%+ compliant
                                        return (
                                            <>
                                                <div className="h-1 flex-1 bg-amber-500 rounded"></div>
                                                <div className="h-1 flex-1 bg-amber-500 rounded"></div>
                                                <div className="h-1 flex-1 bg-gray-300 rounded"></div>
                                            </>
                                        );
                                    } else {
                                        // 1 red bar - under 50% compliant
                                        return (
                                            <>
                                                <div className="h-1 flex-1 bg-red-500 rounded"></div>
                                                <div className="h-1 flex-1 bg-gray-300 rounded"></div>
                                                <div className="h-1 flex-1 bg-gray-300 rounded"></div>
                                            </>
                                        );
                                    }
                                })()
                                }
                            </div>
                        )}
                    </div>
                </div>

                {/* Password Requirements */}
                {password && (
                    <div className="w-full mt-4 space-y-2">
                        {(() => {
                            const metRequirements = [validation.hasMinLength, validation.hasUpperCase, validation.hasNumber, validation.passwordsMatch].filter(Boolean).length;
                            const compliance = metRequirements / 4;
                            
                            if (compliance === 1) {
                                return (
                                    <>
                                        <p className="text-sm font-medium text-green-600">Strong password. Your password is secure.</p>
                                    </>
                                );
                            } else {
                                return (
                                    <>
                                        <p className="text-sm font-medium text-gray-700">Weak password. Must contain at least:</p>
                                        <div className="space-y-1">
                                            <div className={`flex items-center text-sm ${validation.hasMinLength ? 'text-green-600' : 'text-gray-500'}`}>
                                                <span className="mr-2">{validation.hasMinLength ? '✓' : '○'}</span>
                                                At least 8 characters
                                            </div>
                                            <div className={`flex items-center text-sm ${validation.hasUpperCase ? 'text-green-600' : 'text-gray-500'}`}>
                                                <span className="mr-2">{validation.hasUpperCase ? '✓' : '○'}</span>
                                                One uppercase letter
                                            </div>
                                            <div className={`flex items-center text-sm ${validation.hasNumber ? 'text-green-600' : 'text-gray-500'}`}>
                                                <span className="mr-2">{validation.hasNumber ? '✓' : '○'}</span>
                                                One number
                                            </div>
                                            <div className={`flex items-center text-sm ${validation.passwordsMatch ? 'text-green-600' : 'text-gray-500'}`}>
                                                <span className="mr-2">{validation.passwordsMatch ? '✓' : '○'}</span>
                                                Passwords match
                                            </div>
                                        </div>
                                    </>
                                );
                            }
                        })()
                        }
                    </div>
                )}

                {hasError && (
                    <p className="text-red-500 text-sm mt-4">{errorMessage}</p>
                )}

                <Button
                    className="mt-6 w-full py-3 rounded-lg text-white font-semibold"
                    variant="primary"
                    onClick={handleContinue}
                >
                    Continue
                </Button>
                
                <div className="mt-6 text-center">
                    <span className="text-[#525866] text-[14px]">I have an account? </span>
                    <Link href="/" className="text-[#365903] text-[14px] font-semibold hover:underline">
                        Login
                    </Link>
                </div>
            </div>
        </div>
    );
}