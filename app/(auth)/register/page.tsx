"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import registerSchema, {
  type RegisterFormData,
} from "./register.schema";
import { usePostRegisterUser } from "@/hooks/auth/usePostRegisterUser";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [successMessage, setSuccessMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);
  const router = useRouter();

  const { registerUser, isLoading } = usePostRegisterUser();

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(data: RegisterFormData) {
    setSuccessMessage("");

    try {
      const { confirmPassword, ...restData } = data;

      const res = await registerUser(restData);

      if (res.success) {
        toast.success(res.message);
        form.reset();
        router.push("/login");
      }
    } catch (error) {
      console.error("Registration error:", error);
      // @ts-ignore
      toast.error(error.message);

      form.setError("root", {
        type: "manual",
        message: "Registration failed. Please try again.",
      });
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">
            <Link href="/">
              <Image
                height={150}
                width={150}
                src="/static/images/logo.png"
                alt="Header Logo"
                className="w-24 md:w-32 lg:w-38 mx-auto"
                priority
              />
            </Link>
          </CardTitle>
          <CardDescription className="text-center mt-2">
            Create your account
          </CardDescription>
        </CardHeader>

        <CardContent>
          {successMessage && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md">
              <p className="text-green-700 text-sm">
                {successMessage}
              </p>
            </div>
          )}

          {form.formState.errors.root && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-700 text-sm">
                {form.formState.errors.root.message}
              </p>
            </div>
          )}

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4"
            >
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Dr. John Smith"
                        {...field}
                        className="focus:ring-2 focus:ring-blue-500"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Professional Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="doctor@hospital.com"
                        {...field}
                        className="focus:ring-2 focus:ring-blue-500"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <div className="relative">
                      <FormControl>
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          {...field}
                          className="focus:ring-2 focus:ring-blue-500 pr-10"
                        />
                      </FormControl>
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                        aria-label={
                          showPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    <div className="text-xs text-gray-500 mt-1 space-y-1">
                      <p className="flex items-center">
                        <span
                          className={`inline-block w-2 h-2 rounded-full mr-2 ${field.value.length >= 8 ? "bg-green-500" : "bg-gray-300"}`}
                        ></span>
                        At least 8 characters
                      </p>
                      <p className="flex items-center">
                        <span
                          className={`inline-block w-2 h-2 rounded-full mr-2 ${/[A-Z]/.test(field.value) ? "bg-green-500" : "bg-gray-300"}`}
                        ></span>
                        One uppercase letter
                      </p>
                      <p className="flex items-center">
                        <span
                          className={`inline-block w-2 h-2 rounded-full mr-2 ${/[0-9]/.test(field.value) ? "bg-green-500" : "bg-gray-300"}`}
                        ></span>
                        One number
                      </p>
                      <p className="flex items-center">
                        <span
                          className={`inline-block w-2 h-2 rounded-full mr-2 ${/[^A-Za-z0-9]/.test(field.value) ? "bg-green-500" : "bg-gray-300"}`}
                        ></span>
                        One special character
                      </p>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirm Password</FormLabel>
                    <div className="relative">
                      <FormControl>
                        <Input
                          type={
                            showConfirmPassword ? "text" : "password"
                          }
                          placeholder="••••••••"
                          {...field}
                          className="focus:ring-2 focus:ring-blue-500 pr-10"
                        />
                      </FormControl>
                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                        aria-label={
                          showConfirmPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  "Register as Doctor"
                )}
              </Button>
            </form>
          </Form>
        </CardContent>

        <CardFooter className="flex flex-col space-y-4">
          <div className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-blue-600 hover:text-blue-800 font-medium hover:underline"
            >
              Sign in here
            </Link>
          </div>

          <div className="text-xs text-gray-500 text-center">
            By registering, you agree to our Terms of Service and
            Privacy Policy. This portal is intended for healthcare
            professionals only.
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
