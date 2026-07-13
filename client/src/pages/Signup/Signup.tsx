import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema, type SignupFormValues } from "../../schemas/user";

export const Signup = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = (values: SignupFormValues) => {
    console.log("Signup submitted:", values);
  };

  return (
    <div className="flex h-screen w-full items-center justify-center bg-purple-50 px-4">
      <div className="w-full max-w-sm rounded border border-purple-700 bg-white p-6">
        <h1 className="mb-6 text-center text-2xl font-bold text-purple-800">
          Notes App
        </h1>
        <h2 className="mb-4 text-lg font-medium text-gray-900">Sign up</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
          <div>
            <input
              {...register("username")}
              placeholder="Username"
              className="w-full rounded border border-gray-300 p-2 outline-none focus:border-purple-600"
            />
            {errors.username && (
              <span className="text-sm text-red-500">{errors.username.message}</span>
            )}
          </div>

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

          <div>
            <input
              {...register("confirmPassword")}
              type="password"
              placeholder="Confirm Password"
              className="w-full rounded border border-gray-300 p-2 outline-none focus:border-purple-600"
            />
            {errors.confirmPassword && (
              <span className="text-sm text-red-500">
                {errors.confirmPassword.message}
              </span>
            )}
          </div>

          <button
            type="submit"
            className="mt-2 rounded bg-purple-700 py-2 text-white hover:bg-purple-800"
          >
            Sign up
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-700 hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};