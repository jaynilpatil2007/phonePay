import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router"
import { useAuthStore } from "../Store/authStore"
import { LoaderIcon } from "lucide-react";

export default function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: "", email: "", password: ""})
  const { signupLoad, signup, authUser } = useAuthStore();

  useEffect(() => {
    if(authUser) {
      navigate("/signin");
    }
  }, [authUser, navigate]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    signup(formData);
  }

  return (
    <div
      className="px-72 py-8 w-full min-h-screen bg-[#212121] dot-grid flex justify-center items-center"
    >
      <div className="w-full max-w-md rounded-3xl border border-zinc-200 bg-stone-950 backdrop-blur-xl shadow-2xl">
        <div className="p-10">
          {/* Logo */}
          <div className="mb-8 flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-xl font-bold text-black">
              P
            </div>
          </div>

          {/* Heading */}
          <div className="text-center">
            <h1 className="text-3xl font-bold text-zinc-300">
              Create An Account
            </h1>

            <p className="mt-2 text-sm text-zinc-500">
              Enter your credentials to continue.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-200">
                Username
              </label>

              <input
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value })}
                placeholder="adam123"
                className="text-white w-full rounded-xl border border-zinc-200 bg-[#212121] px-4 py-3 outline-none transition focus:border-black"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-200">
                Email
              </label>

              <input
                type="text"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value })}
                placeholder="adam123@gmail.com"
                className="text-white w-full rounded-xl border border-zinc-200 bg-[#212121] px-4 py-3 outline-none transition focus:border-black"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-200">
                Password
              </label>

              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value })}
                placeholder="••••••••"
                className="text-white w-full rounded-xl border border-zinc-200 bg-[#212121] px-4 py-3 outline-none transition focus:border-black"
              />
            </div>

            <button
              type="submit"
              disabled={signupLoad}
              className="mt-2 w-full rounded-xl bg-zinc-300 py-3 font-semibold text-black transition hover:opacity-90"
            >
              {
                signupLoad ? ( <LoaderIcon className='w-full h-5 animate-spin text-center' />) : ( "Create Account" )
              }
            </button>
          </form>

          {/* Footer */}
          <p className="mt-8 text-center text-sm text-zinc-500">
            Already have an account?{" "}
            <Link
              to="/signin"
              className="font-semibold text-white hover:underline"
            >
              SignIn
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}