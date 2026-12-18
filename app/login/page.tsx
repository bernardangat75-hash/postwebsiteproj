
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "../services/authService";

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

export default function LoginPage() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        try {
            setLoading(true);

            const result = await loginUser({
                email: email.trim(),
                password,
            });

            sessionStorage.setItem("isLoggedIn", "true");

            alert(result.message);

            router.replace("/");
        } catch (error) {
            alert(
                error instanceof Error
                    ? error.message
                    : "Login failed."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="min-h-screen bg-yellow-100 flex items-center justify-center p-4">
            <Card className="w-full max-w-md bg-yellow-300 shadow-lg rounded-xl">
                <CardHeader className="text-center">
                    <CardTitle className="text-3xl font-bold text-blue-700">
                        Welcome Back!
                    </CardTitle>

                    <p className="text-gray-700">
                        Login to your account
                    </p>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleLogin} className="space-y-5">
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-black">
                                Email Address
                            </Label>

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

                        <div className="space-y-2">
                            <Label htmlFor="password" className="text-black">
                                Password
                            </Label>

                            <div className="relative">
                                <Input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="bg-white text-black pr-10"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600"
                                    aria-label={
                                        showPassword ? "Hide password" : "Show password"
                                    }
                                >
                                    {showPassword ? (
                                        <EyeOff size={20} />
                                    ) : (
                                        <Eye size={20} />
                                    )}
                                </button>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-500 hover:bg-blue-600 text-white"
                        >
                            {loading ? "Logging in..." : "Login"}
                        </Button>

                        <p className="text-center text-sm text-gray-700">
                            Don't have an account?{" "}
                            <a
                                href="/register"
                                className="font-semibold text-blue-700 hover:underline"
                            >
                                Register here
                            </a>
                        </p>
                    </form>
                </CardContent>
            </Card>
        </main>
    );
}
