import { Navigate } from 'react-router-dom';

const Auth = () => <Navigate to="/auth/login" replace />;

export default Auth;
// import { Navigate } from 'react-router-dom';

// const Auth = () => <Navigate to="/auth/login" replace />;

// export default Auth;
// import { Navigate } from 'react-router-dom';

// const Auth = () => <Navigate to="/auth/login" replace />;

// export default Auth;
// import { useEffect } from "react";
// import { Navigate } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   BookOpen,
//   Mail,
//   Lock,
//   User,
//   ArrowLeft,
//   Eye,
//   EyeOff,
//   Sparkles,
//   Phone,
// } from "lucide-react";
// import { useAuth } from "@/hooks/useAuth";
// import { toast } from "sonner";

// const Auth = () => {
//   // Redirect to new login page for compatibility
//   return <Navigate to="/auth/login" replace />;
// };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
//         <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
//       {/* Background Elements */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse-soft" />
//         <div
//           className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse-soft"
//           style={{ animationDelay: "1s" }}
//         />
//       </div>

//       <div className="w-full max-w-md relative">
//         {/* Back Link */}
//         <Link
//           to="/"
//           className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
//         >
//           <ArrowLeft className="w-4 h-4" />
//           Back to home
//         </Link>

//         <Card variant="glass" className="backdrop-blur-xl border-border/50">
//           <CardHeader className="text-center pb-0">
//             {/* Logo */}
//             <div className="flex justify-center mb-4">
//               <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow">
//                 <BookOpen className="w-7 h-7 text-primary-foreground" />
//               </div>
//             </div>
//             <CardTitle className="text-2xl">
//               {isSignup ? "Create your account" : "Welcome back"}
//             </CardTitle>
//             <CardDescription className="mt-2">
//               {isSignup
//                 ? "Start your exam preparation journey today"
//                 : "Sign in to continue your learning"}
//             </CardDescription>
//           </CardHeader>

//           <CardContent className="pt-6">
//             <form onSubmit={handleSubmit} className="space-y-4">
//               {isSignup && (
//                 <div className="space-y-2">
                  
//                   <div className="flex gap-3">
//                     <div className="flex-1">
//                       <Label>First Name</Label>
//                       <Input
//                         placeholder="Enter First Name"
//                         value={firstName}
//                         onChange={(e) => setFirstName(e.target.value)}
//                         required
//                       />
//                     </div>

//                     <div className="flex-1">
//                       <Label>Last Name</Label>
//                       <Input
//                         placeholder="Enter Last Name"
//                         value={lastName}
//                         onChange={(e) => setLastName(e.target.value)}
//                         required
//                       />
//                     </div>
//                   </div>
//                 </div>

//               )}
//               {isSignup && (
//               <div className="space-y-2">
//                 <Label htmlFor="phone">Phone Number</Label>
//                 <div className="relative">
//                   <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//                   <Input
//                     id="phone"
//                     type="tel"
//                     placeholder="Enter Phone Number "
//                     className="pl-10"
//                     value={phone}
//                     onChange={(e) => setPhone(e.target.value)}
//                     required
//                   />
//                 </div>
//               </div>
//               )}
              
//               <div className="space-y-2">
//                 <Label htmlFor="email">Email</Label>
//                 <div className="relative">
//                   <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//                   <Input
//                     id="email"
//                     type="email"
//                     placeholder="Enter Email "
//                     className="pl-10"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     required
//                   />
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <div className="flex items-center justify-between">
//                   <Label htmlFor="password">Password</Label>
//                   {!isSignup && (
//                     <a
//                       href="#"
//                       className="text-sm text-primary hover:underline"
//                     >
//                       Forgot password?
//                     </a>
//                   )}
//                 </div>
//                 <div className="relative">
//                   <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//                   <Input
//                     id="password"
//                     type={showPassword ? "text" : "password"}
//                     placeholder="••••••••"
//                     className="pl-10 pr-10"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
//                   >
//                     {showPassword ? (
//                       <EyeOff className="w-4 h-4" />
//                     ) : (
//                       <Eye className="w-4 h-4" />
//                     )}
//                   </button>
//                 </div>
//               </div>
//               {isSignup && (
//                 <div className="space-y-2">
//                   <Label htmlFor="confirmPassword">Confirm Password</Label>
//                   <div className="relative">
//                     <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//                     <Input
//                       id="confirmPassword"
//                       type={showPassword ? "text" : "password"}
//                       placeholder="••••••••"
//                       className="pl-10 pr-10"
//                       value={confirmPassword}
//                       onChange={(e) => setConfirmPassword(e.target.value)}
//                       required
//                     />
//                   </div>
//                 </div>
//               )}

//               <Button
//                 type="submit"
//                 variant="hero"
//                 className="w-full gap-2"
//                 disabled={isLoading}
//               >
//                 {isLoading ? (
//                   <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
//                 ) : (
//                   <>
//                     <Sparkles className="w-4 h-4" />
//                     {isSignup ? "Create Account" : "Sign In"}
//                   </>
//                 )}
//               </Button>
//             </form>

//             <p className="text-center text-sm text-muted-foreground mt-6">
//               {isSignup ? (
//                 <>
//                   Already have an account?{" "}
//                   <Link
//                     to="/auth"
//                     className="text-primary hover:underline font-medium"
//                   >
//                     Sign in
//                   </Link>
//                 </>
//               ) : (
//                 <>
//                   Don't have an account?{" "}
//                   <Link
//                     to="/auth?mode=signup"
//                     className="text-primary hover:underline font-medium"
//                   >
//                     Sign up
//                   </Link>
//                 </>
//               )}
//             </p>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// };

// export default Auth;
