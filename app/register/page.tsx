"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { Eye, EyeOff } from "lucide-react";

export default function RegisterPage() {
    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    function handleRegister(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (password.length < 8) {
            alert("Password must be at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        // Temporary frontend testing only.
        alert("Registration form test successful!");

        // Later, connect this to your Spring Boot backend.
        router.push("/login");
    }

    return (
        <main className="min-h-screen bg-yellow-100 flex items-center justify-center p-6">

            <Card className="w-full max-w-md bg-yellow-300 border-none shadow-xl">

                <CardHeader className="text-center space-y-2">
                    <CardTitle className="text-3xl font-bold text-blue-700">
                        Create Account
                    </CardTitle>

                    <p className="text-gray-700">
                        Join our Post App today!
                    </p>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleRegister} className="space-y-4">

                        {/* USERNAME */}
                        <div className="space-y-2">
                            <Label htmlFor="username">Username</Label>

                            <Input
                                id="username"
                                type="text"
                                placeholder="Enter your username"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="bg-white text-black"
                                required
                            />
                        </div>

                        {/* EMAIL */}
                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>

                            <Input
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="bg-white text-black"
                                required
                            />
                        </div>

                        {/* PASSWORD */}
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>

                            <div className="relative">
                                <Input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Create a password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="bg-white text-black pr-10"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600"
                                >
                                    {showPassword ? (
                                        <EyeOff size={20} />
                                    ) : (
                                        <Eye size={20} />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* CONFIRM PASSWORD */}
                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword">
                                Confirm Password
                            </Label>

                            <div className="relative">
                                <Input
                                    id="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Confirm your password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="bg-white text-black pr-10"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword(!showConfirmPassword)
                                    }
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600"
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff size={20} />
                                    ) : (
                                        <Eye size={20} />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* REGISTER BUTTON */}
                        <Button
                            type="submit"
                            className="w-full bg-blue-500 hover:bg-blue-600 text-white"
                        >
                            Create Account
                        </Button>

                        {/* LOGIN LINK */}
                        <p className="text-center text-sm text-gray-700">
                            Already have an account?{" "}
                            <Link
                                href="/login"
                                className="font-bold text-blue-700 hover:underline"
                            >
                                Login here
                            </Link>
                        </p>

                    </form>
                </CardContent>
            </Card>

        </main>
    );
}