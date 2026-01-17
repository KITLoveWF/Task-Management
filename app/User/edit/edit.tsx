import { useEffect, useState } from "react";
import { UserService } from "@/app/services/user.service";
export default function EditUserPage() {
    const [error, setError] = useState<{ [key: string]: string }>({});
    const [email, setEmail] = useState<string>("");
    const [username, setUsername] = useState<string>("");
    const [name, setName] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [alert, setAlert] = useState<AlertType | null>(null);
    const showAlert = (alert: AlertType) => {
        setAlert(alert);
        setTimeout(() => {
            setAlert(null);
        }, 3000);
    };
    const submitForm = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Submitting form with values:", { email, username, name, password });
        const newError: { [key: string]: string } = {};
        if (!email) newError.email = "Email is required";
        if (!username) newError.username = "Username is required";
        if (!name) newError.name = "Name is required";
        if (!password) newError.password = "Password is required";
        if (Object.keys(newError).length > 0) {
            setError(newError);
            return;
        }
        if (email && username && name && password) {
            setError({});
        }
        try {
            const user: User = {
                email: email,
                username: username,
                name: name,
                password: password
            }
            const response = await UserService.updateUserService(user);
            showAlert({ title: "success", message: "User updated successfully.", variant: "primary" });
        } catch (err) {
            setError({ general: "An error occurred while updating the user." });
            return;
        }
    }
   
    useEffect(() => {
         const getInfo = async () => {
        try {
            const response = await UserService.getUserInfoService();
            console.log("User info response:", response);
            if (response.data) {
                setEmail(response.data.email);
                setUsername(response.data.username);
                setName(response.data.name);
                setPassword("");
            }
        } catch (err) {
            showAlert({ title: "error", message: "Failed to fetch user info.", variant: "danger" });
        }
    }
        getInfo();
    }, []);
    return (
        <div className="bg-base-100 w-full rounded-lg shadow-base-300/20 shadow-sm">
            <div className="w-full p-4">
                <form className="needs-validation peer grid gap-y-4" onSubmit={submitForm}>
                    {/* Account Details */}
                    <div className="w-full">
                        <h6 className="text-lg font-semibold">1. Account Details</h6>
                        <hr className="mb-4 mt-2" />
                    </div>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div>
                            <label className="label-text" htmlFor="UserName">Username </label>
                            <input id="UserName" type="text" placeholder="John" className="input" value={username} onChange={(e) => setUsername(e.target.value)} />
                            {error.username && <p className="mt-2 ml-1 text-sm text-red-600">{error.username}</p>}
                        </div>
                        <div>
                            <label className="label-text" htmlFor="Name">Name</label>
                            <input id="Name" type="text" placeholder="Doe" className="input" value={name} onChange={(e) => setName(e.target.value)} />
                            {error.name && <p className="mt-2 ml-1 text-sm text-red-600">{error.name}</p>}
                        </div>
                    </div>
                    {/* Email and password */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div>
                            <label className="label-text" htmlFor="Email">Email</label>
                            <input id="Email" type="email" className="input" placeholder="john@gmail.com" aria-label="john@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                            {error.email && <p className="mt-2 ml-1 text-sm text-red-600">{error.email}</p>}
                        </div>
                        <div>
                            <label className="label-text" htmlFor="Password">Password</label>
                            <div className="input">
                                <input id="Password" type="password" className="grow" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} />
                                <button type="button" data-toggle-password='{ "target": "#Password" }' className="my-auto ms-4 block cursor-pointer" >
                                    <span className="icon-[tabler--eye] text-base-content/80 password-active:block hidden size-4 shrink-0"></span>
                                    <span className="icon-[tabler--eye-off] text-base-content/80 password-active:hidden block size-4 shrink-0"></span>
                                </button>
                            </div>
                            {error.password && <p className="mt-2 ml-1 text-sm text-red-600">{error.password}</p>}
                        </div>
                    </div>

                    <div className="mt-4">
                        <button type="button" className="btn btn-secondary mr-2" onClick={
                            ()=>{
                                setEmail("");
                                setName("");
                                setUsername("");
                                setPassword("");
                            }
                        }>Clear</button>
                        <button type="submit" name="submitButton" className="btn btn-primary">Save changes</button>
                        
                    </div>
                </form>
            </div>
        </div>
    )
}