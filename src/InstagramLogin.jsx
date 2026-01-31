import { useState } from "react";
import facebooklogo from "./assets/facebook.jpg";
import googleplay from "./assets/google.png";
import microsoftstore from "./assets/microsoft.png";
export default function InstagramLogin() {
  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  return (
    <div className="w-full max-w-sm">
      {/* Login Card */}
      <div className="bg-white border border-gray-300 px-8 py-10 text-center">
        {/* Instagram Logo */}
        <h1 className="font-[cursive] text-4xl mb-8">Instagram</h1>

        {/* Username */}
        <input
          type="text"
          placeholder="Phone number, username, or email"
          className="w-full mb-2 px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-gray-400"
          value={form.username}
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-gray-400"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        {/* Login Button */}
        <button
          className="w-full bg-[#4CB5F9] text-white font-semibold py-1.5 rounded text-sm disabled:opacity-50"
          disabled={!form.username || !form.password}
        >
          Log in
        </button>

        {/* OR Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow h-px bg-gray-300"></div>
          <span className="mx-4 text-xs text-gray-500 font-semibold">OR</span>
          <div className="flex-grow h-px bg-gray-300"></div>
        </div>

        {/* Facebook Login */}
        <div className="flex items-center justify-center mb-4">
          <img
            src={facebooklogo}
            alt="Login with Facebook"
            style={{ float: "left", marginRight: "10px" }}
            className="h-6"
          />
          <button className="text-sm text-blue-900 font-semibold">
            Log in with Facebook
          </button>
        </div>

        {/* Forgot Password */}
        <div>
          <a href="#" className="text-xs text-blue-900">
            Forgotten your password?
          </a>
        </div>
      </div>

      {/* Sign Up Card */}
      <div className="bg-white border border-gray-300 text-center py-4 mt-3">
        <p className="text-sm">
          Don&apos;t have an account?{" "}
          <span className="text-blue-500 font-semibold cursor-pointer">
            Sign up
          </span>
        </p>
      </div>

      {/* Get the App */}
      <div className="text-center mt-6">
        <p className="text-sm mb-3">Get the app.</p>
        <div className="flex justify-center gap-2">
          <img
            src={googleplay}
            alt="Google Play"
            className="h-10"
          />
          <img
            src={microsoftstore}
            alt="Microsoft Store"
            className="h-10"
          />
        </div>
      </div>
    </div>
  );
}
