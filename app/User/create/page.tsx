"use client";
import { useRouter } from "next/navigation";
import { useEffect,useState } from "react";
import { UserService } from "@/app/services/user.service";

export default function CreateUserPage() {
    const router = useRouter();
    const [error, setError] = useState<{[key: string]: string}>({});
    const [email, setEmail] = useState<string>("");
    const [username, setUsername] = useState<string>("");
    const [name, setName] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const submitForm = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Submitting form with values:", { email, username, name, password });
        const newError: {[key: string]: string} = {};
        if(!email) newError.email = "Email is required";
        if(!username) newError.username = "Username is required";
        if(!name) newError.name = "Name is required";
        if(!password) newError.password = "Password is required";
        if(Object.keys(newError).length > 0){
            setError(newError);
            return;
        }
        if(email && username && name && password){
            setError({});
        }
        try {
        const user : User = {
          email: email,
          username: username,
          name: name,
          password: password
        }
        const response = await UserService.createUserService(user);
      } catch (err) {
        setError({ general: "An error occurred while creating the user." });
        return;
      }
      router.push("/");
    }
    useEffect(() => {
  console.log("Error state:", error);
}, [error]);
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
                  <input type="email" placeholder="Enter your email address" className="input" id="userEmail"  onChange={(e) => setEmail(e.target.value)} />
                  {error.email && <p className="mt-2 ml-1 text-sm text-red-600">{error.email}</p>}
                </div>
                <div>
                  <label className="label-text" htmlFor="userName">Username*</label>
                  <input type="text" placeholder="Enter your username" className="input" id="userName"  onChange={(e) => setUsername(e.target.value)} />
                  {error.username && <p className="mt-2 ml-1 text-sm text-red-600">{error.username}</p>}
                </div>
                <div>
                  <label className="label-text" htmlFor="name">Name*</label>
                  <input type="text" placeholder="Enter your name" className="input" id="name"  onChange={(e) => setName(e.target.value)} />
                   {error.name && <p className="mt-2 ml-1 text-sm text-red-600">{error.name}</p>}
                </div>
                <div>
                  <label className="label-text" htmlFor="userPassword">Password*</label>
                  <div className="input">
                    <input id="userPassword" type="password" placeholder="Enter your password"  onChange={(e) => setPassword(e.target.value)} />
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
                <button className="btn btn-lg btn-primary btn-gradient btn-block" type="submit">Sign up</button>
              </form>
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
    )
}