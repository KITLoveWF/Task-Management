"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AuthService } from "./services/auth.service";
import { useState } from "react";
export default function Home() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<{[key: string]: string}>({});
  const router = useRouter();
  const submitForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(!email) error.email = "Email is required";
    if(!password) error.password = "Password is required";
    if(email && password){
        setError({});
    }
    try {
      const loginRequest : LoginRequest = {
        email: email,
        password: password
      }
      const response = await AuthService.loginService(loginRequest);
      if(response){
        localStorage.setItem("accessToken", response.data.accessToken || "");
        router.push("/MainPage");
      }
    } catch (err: any) {
      if(err.response.data?.message){
        if(err.response.data.message.includes("Email")) error.email = err.response.data.message;
        else if(err.response.data.message.includes("Password")) error.password = err.response.data.message;
      }
      setError({...error});
      return;
    }
  }
  return (
    <>
      <div className="flex h-auto min-h-screen items-center justify-center overflow-x-hidden bg-[url('https://cdn.flyonui.com/fy-assets/blocks/marketing-ui/auth/auth-background-2.png')] bg-cover bg-center bg-no-repeat py-10"
      >
        <div className="relative flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="bg-base-100 shadow-base-300/20 z-1 w-full space-y-6 rounded-xl p-6 shadow-md sm:min-w-md lg:p-8">
            <div className="space-y-4">
              <form className="mb-4 space-y-4" onSubmit={submitForm}>
                <div>
                  <label className="label-text" htmlFor="userEmail">Email address*</label>
                  <input type="email" placeholder="Enter your email address" className="input" id="userEmail" onChange={(e)=>{setEmail(e.target.value)}}/>
                  {error.email && <p className="mt-2 ml-1 text-sm text-red-600">{error.email}</p>}
                </div>
                <div>
                  <label className="label-text" htmlFor="userPassword">Password*</label>
                  <div className="input">
                    <input id="userPassword" type="password" placeholder="Enter your password" onChange={(e)=>{setPassword(e.target.value)}}/>
                    <button
                      type="button"
                      data-toggle-password='{ "target": "#userPassword" }'
                      className="block cursor-pointer"
                      aria-label="userPassword"
                    >
                      <span className="icon-[tabler--eye] password-active:block hidden size-5 shrink-0"></span>
                      <span className="icon-[tabler--eye-off] password-active:hidden block size-5 shrink-0"></span>
                    </button>
                  </div>
                  {error.password && <p className="mt-2 ml-1 text-sm text-red-600">{error.password}</p>}
                </div>
                <div className="flex items-center justify-between gap-y-2">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="checkbox checkbox-primary" id="rememberMe" />
                    <label className="label-text text-base-content/80 p-0 text-base" htmlFor="rememberMe">Remember Me</label>
                  </div>
                </div>
                <button className="btn btn-lg btn-primary btn-gradient btn-block" type="submit">Sign in</button>
              </form>
              <p className="text-base-content/80 mb-4 text-center">
                <a href="/User/create" className="link link-animated link-primary font-normal">Create an account</a>
              </p>
              <div className="divider">or</div>
              <button className="btn btn-text btn-block">
                <img
                  src="https://cdn.flyonui.com/fy-assets/blocks/marketing-ui/brand-logo/google-icon.png"
                  alt="google icon"
                  className="size-5 object-cover"
                />
                Sign in with Google
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
