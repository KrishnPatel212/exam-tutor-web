import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, ArrowLeft, BookOpen } from "lucide-react";
import { toast } from "sonner";
import { getCurrentUser } from "@/store/authHelpers";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const currentUser = getCurrentUser();
  const navigate = useNavigate();
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);

  try {
    const API_BASE_RAW =
      import.meta.env.VITE_API_BASE_URL ||
      import.meta.env.VITE_BASE_URL ||
      "";

    const API_BASE = API_BASE_RAW.replace(/\/+$/, "");

    const forgotUrl = API_BASE
      ? `${API_BASE}/forgot-password`
      : "/api/forgot-password";

    const res = await fetch(forgotUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();

    if (!res.ok || data.success === false) {
      throw new Error(data.message || "Failed to send recovery email");
    }

    const userId = data.data?.userId;

    if (!userId) {
      throw new Error("Invalid response: userId missing");
    }

    toast.success("Recovery email sent");

    navigate("/auth/verify-email", {
      state: {
        email,
        userId,
        mode: "password-reset",
      },
    });

  } catch (err: any) {
    toast.error(err.message || "Failed to send recovery email");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <div className="w-full max-w-md relative">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to home
        </Link>

        <Card variant="glass" className="backdrop-blur-xl border-border/50">
          <CardHeader className="text-center pb-0">
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow">
                <BookOpen className="w-7 h-7 text-primary-foreground" />
              </div>
            </div>
            <CardTitle className="text-2xl">Forgot Password</CardTitle>
            <CardDescription className="mt-2">
              Enter your email to recover your password
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter Email"
                    className="pl-10"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <Button
                type="submit"
                variant="hero"
                className="w-full"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send recovery email"}
              </Button>
            </form>
            <p className="text-center text-sm text-muted-foreground mt-6">
              Remembered your password?{" "}
              <Link
                to="/auth/login"
                className="text-primary hover:underline font-medium"
              >
                Sign in
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ForgotPassword;
