import { useState } from "react";
import { InstagramInput } from "./ui/instagram-input";
import { InstagramButton } from "./ui/instagram-button";
import { Facebook } from "lucide-react";

const LoginForm = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const isFormValid = username.length > 0 && password.length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login attempted with:", { username, password });
  };

  return (
    <div className="w-full max-w-[350px]">
      {/* Login Card */}
      <div className="bg-card border border-border px-10 pt-10 pb-6 mb-[10px]">
        {/* Instagram Logo */}
        <h1 className="instagram-logo-black text-[50px] text-center mb-8 leading-none">
          Instagram
        </h1>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-[6px]">
          <InstagramInput
            type="text"
            label="Phone number, username or email address"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <div className="relative">
            <InstagramInput
              type={showPassword ? "text" : "password"}
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {password.length > 0 && (
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-sm font-semibold text-foreground hover:opacity-50"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            )}
          </div>

          <InstagramButton
            type="submit"
            size="lg"
            disabled={!isFormValid}
            className="mt-4 rounded-lg"
          >
            Log in
          </InstagramButton>
        </form>

        {/* Divider */}
        <div className="flex items-center my-5">
          <div className="flex-1 h-px bg-border"></div>
          <span className="px-4 text-[13px] font-semibold text-muted-foreground">
            OR
          </span>
          <div className="flex-1 h-px bg-border"></div>
        </div>

        {/* Facebook Login */}
        <InstagramButton
          variant="facebook"
          className="w-full mb-4"
        >
          <Facebook className="w-4 h-4 mr-2 fill-instagram-facebook" />
          Log in with Facebook
        </InstagramButton>

        {/* Forgot Password */}
        <div className="text-center">
          <a
            href="#"
            className="text-xs text-instagram-link hover:underline"
          >
            Forgotten your password?
          </a>
        </div>
      </div>

      {/* Sign Up Card */}
      <div className="bg-card border border-border px-10 py-5 text-center text-sm mb-[10px]">
        <span className="text-foreground">Don't have an account? </span>
        <a
          href="#"
          className="text-instagram-blue font-semibold hover:underline"
        >
          Sign up
        </a>
      </div>

      {/* Get the App */}
      <div className="text-center">
        <p className="text-sm text-foreground mb-4">Get the app.</p>
        <div className="flex justify-center gap-2">
          <a href="#" className="inline-block">
            <img
              src="https://static.cdninstagram.com/rsrc.php/v3/yz/r/c5Rp7Ym-Klz.png"
              alt="Get it on Google Play"
              className="h-10"
            />
          </a>
          <a href="#" className="inline-block">
            <img
              src="https://static.cdninstagram.com/rsrc.php/v3/yu/r/EHY6QnZYdNX.png"
              alt="Get it from Microsoft"
              className="h-10"
            />
          </a>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
