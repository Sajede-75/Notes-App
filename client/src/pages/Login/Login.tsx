import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormValues } from "../../schemas/user";
import { useAuthStore } from "../../store/authStore";

export const Login = () => {
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();
  const [loginError, setLoginError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (values: LoginFormValues) => {
    const success = login(values.email, values.password);
    if (success) {
      navigate("/");
    } else {
      setLoginError("Invalid email or password");
    }
  };

  return (
    <div className="flex h-screen w-full items-center justify-center bg-purple-50 px-4">
      <div className="w-full max-w-sm rounded border border-purple-700 bg-white p-6">
        <h1 className="mb-6 text-center text-2xl font-bold text-purple-800">
          Notes App
        </h1>
        <h2 className="mb-4 text-lg font-medium text-gray-900">Log in</h2>

        {loginError && (
          <div className="mb-3 rounded bg-red-50 p-2 text-sm text-red-600">
            {loginError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
          <div>
            <input
              {...register("email")}
              type="email"
              placeholder="Email"
              className="w-full rounded border border-gray-300 p-2 outline-none focus:border-purple-600"
            />
            {errors.email && (
              <span className="text-sm text-red-500">{errors.email.message}</span>
            )}
          </div>

          <div>
            <input
              {...register("password")}
              type="password"
              placeholder="Password"
              className="w-full rounded border border-gray-300 p-2 outline-none focus:border-purple-600"
            />
            {errors.password && (
              <span className="text-sm text-red-500">{errors.password.message}</span>
            )}
          </div>

          <button
            type="submit"
            className="mt-2 rounded bg-purple-700 py-2 text-white hover:bg-purple-800"
          >
            Log in
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <Link to="/signup" className="text-purple-700 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};