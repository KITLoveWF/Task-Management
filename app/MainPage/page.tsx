"use client";
import { useEffect, useState } from "react"
import TaskPage from "../Task/tasks"
import EditUserPage from "../User/edit/edit";
import { jwtDecode } from "jwt-decode";
import { TaskService } from "../services/task.service";
import { useRouter } from "next/navigation";
import { sign } from "crypto";
import { AuthService } from "../services/auth.service";
export default function MainPage() {
    const [userId, setUserId] = useState<number | null>(null);
    const [tab, setTab] = useState<string>("task");
    const router = useRouter();
    useEffect(() => {
        const token = localStorage.getItem("accessToken");
        if (token) {
            const decoded = jwtDecode<JWTPayload>(token);
            setUserId(decoded.userId);
        }
    }, [])
    
    const signOut = () => {
        localStorage.removeItem("accessToken");
        const response = AuthService.logoutService();
        router.push("/");
    }
    return (
        <>
            {userId !== null &&
                (<><button type="button" className="btn btn-text max-sm:btn-square sm:hidden" aria-haspopup="dialog" aria-expanded="false" aria-controls="collapsible-mini-sidebar" data-overlay="#collapsible-mini-sidebar" >
                    <span className="icon-[tabler--menu-2] size-5"></span>
                </button>

                    <aside id="collapsible-mini-sidebar" className="overlay [--auto-close:sm] overlay-minified:w-17  sm:shadow-none overlay-open:translate-x-0 drawer drawer-start hidden w-66 sm:absolute sm:z-0 sm:flex sm:translate-x-0 border-e border-base-content/20" role="dialog" tabIndex={-1} >

                        <div className="drawer-header  overlay-minified:px-3.75 py-2 w-full flex items-center justify-between gap-3">
                            <h3 className="drawer-title text-xl font-semibold overlay-minified:hidden">User</h3>
                            <div className="hidden sm:block">
                                {/* <!-- Toggle Button --> */}
                                <button type="button" className="btn btn-circle btn-text" aria-haspopup="dialog" aria-expanded="false" aria-controls="collapsible-mini-sidebar" aria-label="Minify navigation" data-overlay-minifier="#collapsible-mini-sidebar">
                                    <span className="icon-[tabler--menu-2] size-5"></span>
                                    <span className="sr-only">Navigation Toggle</span>
                                </button>
                                {/* <!-- End Toggle Button --> */}
                            </div>
                        </div>
                        <div className="drawer-body px-2 pt-4">
                            <ul className="menu p-0">
                                <li>
                                    <button onClick={()=>setTab("task")}>
                                        <span className="icon-[tabler--article] size-5"></span>
                                        <span className="overlay-minified:hidden">Task</span>
                                    </button>

                                </li>
                                <li>
                                    <button onClick={()=>setTab("account")}>
                                        <span className="icon-[tabler--user] size-5"></span>
                                        <span className="overlay-minified:hidden">Account</span>
                                    </button>
                                </li>
                                <li>
                                    <button onClick={()=>signOut()}>
                                        <span className="icon-[tabler--logout-2] size-5"></span>
                                        <span className="overlay-minified:hidden">Sign Out</span>
                                    </button>
                                </li>
                            </ul>
                        </div>
                    </aside>
                    <main className="p-6 sm:ml-66">
                        {tab==="task" && <TaskPage  />}
                        {tab==="account" && <EditUserPage />}

                        {/* <button type="button" className="btn btn-primary" aria-haspopup="dialog" aria-expanded="false" aria-controls="middle-center-modal" data-overlay="#middle-center-modal">Middle center</button>

                        <div id="middle-center-modal" className="overlay modal overlay-open:opacity-100 overlay-open:duration-300 modal-middle hidden" role="dialog" tabIndex={-1}>
                        <div className="modal-dialog">
                            <div className="modal-content">
                            <div className="modal-header">
                                <h3 className="modal-title">Dialog Title</h3>
                                <button type="button" className="btn btn-text btn-circle btn-sm absolute end-3 top-3" aria-label="Close" data-overlay="#middle-center-modal">
                                <span className="icon-[tabler--x] size-4"></span>
                                </button>
                            </div>
                            <div className="modal-body">
                                This is some placeholder content to show the scrolling behavior for modals. Instead of repeating the text in the
                                modal, we use an inline style to set a minimum height, thereby extending the length of the overall modal and
                                demonstrating the overflow scrolling. When content becomes longer than the height of the viewport, scrolling
                                will move the modal as needed.
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-soft btn-secondary" data-overlay="#middle-center-modal">Close</button>
                                <button type="button" className="btn btn-primary">Save changes</button>
                            </div>
                            </div>
                        </div>
                        </div> */}

                        {/* <TaskPage userId={userId} /> */}
                    </main> </>)
            }
        </>
    )
}