import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Mail, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { setAuthToken, setCurrentUser } from "@/store/authHelpers";
import { useDispatch } from "react-redux";
import { setAuthUser } from "@/store/authSlice";

type VerifyMode = "signup" | "password-reset";

const VerifyEmail = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  // 🔐 values passed from signup / forgot-password
  const userId = location.state?.userId ?? null;
  const email = location.state?.email;
  const mode = location.state?.mode || "signup";

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!userId) {
      toast.error("Verification session expired.");
      navigate("/auth/signup");
      return;
    }

    if (code.trim().length !== 6) {
      toast.error("Enter 6-digit verification code");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        `${
          import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_BASE_URL
        }/verify-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ userId, otp: code }),
        }
      );

      const data = await res.json();

      if (!res.ok || data.success !== true) {
        throw new Error(data.message || "OTP verification failed");
      }

      const token = data.token;
      const userData = data.data;

      if (!token || !userData) {
        throw new Error("Invalid verification response");
      }

      // 🔁 PASSWORD RESET FLOW
      if (mode === "password-reset") {
        toast.success("Email verified! Set your new password.");

        navigate("/auth/reset-password", {
          replace: true,
          state: {
            userId: userData.userId,
            email: userData.email,
            token, // pass if backend requires
          },
        });
        return;
      }

      // ✅ SIGNUP / LOGIN FLOW
      setAuthToken(token);

      const user = {
        userId: String(userData.userId),
        email: userData.email,
        user_metadata: userData.user_metadata || {},
      };

      setCurrentUser(user); // localStorage
      dispatch(setAuthUser(user)); // redux

      toast.success("Email verified! Signing you in...");
      navigate("/dashboard", { replace: true });
    } catch (err: any) {
      toast.error(err.message || "Invalid verification code");
    } finally {
      setLoading(false);
    }
  };

  const resendCode = async () => {
    if (!userId) {
      toast.error("Missing verification session");
      return;
    }

    try {
      const res = await fetch(
        `${
          import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_BASE_URL
        }/resend-otp`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId }),
        }
      );

      if (!res.ok) throw new Error();
      toast.success("Verification code resent!");
    } catch {
      toast.error("Failed to resend code");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <div className="w-full max-w-md relative">
        <Link
          to={
            mode === "password-reset" ? "/auth/forgot-password" : "/auth/signup"
          }
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>

        <Card variant="glass" className="backdrop-blur-xl border-border/50">
          <CardHeader className="text-center pb-0">
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow">
                <Mail className="w-7 h-7 text-primary-foreground" />
              </div>
            </div>

            <CardTitle className="text-2xl">Verify your email</CardTitle>
            <CardDescription className="mt-2">
              We sent a 6-digit code to{" "}
              <span className="font-medium">{email || "your email"}</span>
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            <form onSubmit={handleVerify} className="space-y-4">
              <div className="space-y-2">
                <Label>Verification Code</Label>
                <Input
                  placeholder="XXXXXX"
                  maxLength={6}
                  className="text-center tracking-widest text-lg"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
              </div>

              <Button
                type="submit"
                variant="hero"
                className="w-full gap-2"
                disabled={loading}
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Verify Email
                  </>
                )}
              </Button>

              <p className="text-center text-sm text-muted-foreground mt-4">
                Didn’t receive the code?{" "}
                <button
                  type="button"
                  onClick={resendCode}
                  className="text-primary hover:underline font-medium"
                >
                  Resend
                </button>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VerifyEmail;
