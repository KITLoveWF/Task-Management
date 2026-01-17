"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { TaskService } from "@/app/services/task.service";
import { title } from "process";
import { set } from "lodash";

export default function TaskPage() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [idUpdate, setIdUpdate] = useState<number | undefined>(undefined);
    const [titleUpdate, setTitleUpdate] = useState<string>("");
    const [statusUpdate, setStatusUpdate] = useState<Status | null>(null);
    const [descriptionUpdate, setDescriptionUpdate] = useState<string>("");
    const [title, setTitle] = useState<string>("");
    const [status, setStatus] = useState<Status | null>(null);
    const [description, setDescription] = useState<string>("");
    const [errorUpdate, setErrorUpdate] = useState<{ [key: string]: string }>({});
    const [errorCreate, setErrorCreate] = useState<{ [key: string]: string }>({});
    const [loading, setLoading] = useState<boolean>(true);
    const [alert, setAlert] = useState<AlertType | null>(null);
    const showAlert = (alert: AlertType) => {
        setAlert(alert);
        setTimeout(() => {
            setAlert(null);
        }, 3000);
    };
    useEffect(() => {
        async function fetchTasks() {
            try {
                const response = await TaskService.getTasksByUserIdService();
                console.log("Fetched tasks:", response.data);
                if (response.data.length > 0) {
                    setTasks(response.data);
                    setLoading(false);
                }
                else {
                    setTasks([]);
                }

            }
            catch (err) {
                console.error("Error fetching tasks:", err);
            }
        }
        fetchTasks();

    }, [])
    const deleteTask = async (id: number | undefined) => {
        try {
            const response = await TaskService.deleteTaskService(id);
            setTasks(tasks.filter(task => task.id !== id));
        }
        catch (error) {
            console.error("Error deleting task:", error);
        }
    }
    const setData = (task: Task) => {
        setTitleUpdate(task.title);
        setDescriptionUpdate(task.description);
        const statusValue = task.status;
        if(statusValue === "TODO")
        {
            setStatusUpdate("TODO");
        }
        else if(statusValue === "IN_PROGRESS")
        {
            setStatusUpdate("IN_PROGRESS");
        }
        else if(statusValue === "DONE")
        {
            setStatusUpdate("DONE");
        }
        setIdUpdate(task.id);
    }
    const submitCreate = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const newError: {[key: string]: string} = {};
        if (!title) newError.title = "Title is required";
        if (!description) newError.description = "Description is required";
        if (status === null) newError.status = "Status is required";
        if(Object.keys(newError).length > 0){
            setErrorCreate(newError);
            return;
        }
        if (title && description && status !== null) {
            setErrorCreate({});
            try {
            const createdTask: Task = {
                id: undefined,
                title: title,
                description: description,
                status: status,
                createdDate: new Date(),
            }
            const response = await TaskService.createTaskService(createdTask);
            if (response.data) {
               setTasks([...tasks, response.data]);
                showAlert({
                    title: "Success",
                    message: "Task created successfully.",
                    variant: "primary"
                });
            }

        } catch (err) {
            setErrorCreate({ message: "An error occurred while creating the task." });
            showAlert({
                title: "Error",
                message: "An error occurred while creating the task.",
                variant: "error"
            });
            return;
        }
        }        
    };
    const submitUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const newError: {[key: string]: string} = {};
        if (!titleUpdate) newError.title = "Title is required";
        if (!descriptionUpdate) newError.description = "Description is required";
        if (statusUpdate === null) newError.status = "Status is required";
        if(Object.keys(newError).length > 0){
            setErrorUpdate(newError);
            return;
        }
        if (titleUpdate && descriptionUpdate && statusUpdate !== null) {
            setErrorUpdate({});
            try {
            const updatedTask: Task = {
                id: idUpdate,
                title: titleUpdate,
                description: descriptionUpdate,
                status: statusUpdate,
                createdDate: new Date(),
            }
            const response = await TaskService.updateTaskService(updatedTask.id, updatedTask);
            if (response.data) {
                setTasks(tasks.map(task => task.id === idUpdate ? updatedTask : task));
                showAlert({
                    title: "Success",
                    message: "Task updated successfully.",
                    variant: "primary"
                });
            }
        } catch (err) {
            setErrorUpdate({ message: "An error occurred while updating the task." });
            showAlert({
                title: "Error",
                message: "An error occurred while updating the task.",
                variant: "error"
            });
            return;
        }
    }
        
    };
    return (
        <>
            <h1 className="mb-6 text-2xl font-semibold">Tasks Management</h1>
            {/* <button className="btn btn-primary" aria-haspopup="dialog" aria-expanded="false" aria-controls="middle-center-modal" data-overlay="#middle-center-modal-create" >Create</button>
            <div id="middle-center-modal-create" className="overlay modal overlay-open:opacity-100 overlay-open:duration-300 modal-middle hidden" role="dialog" tabIndex={-1}>
                <div className="modal-dialog">
                    <form onSubmit={submitCreate}>
                        <div className="modal-header">
                            <h3 className="modal-title">Create Task</h3>
                            <button type="button" className="btn btn-text btn-circle btn-sm absolute end-3 top-3" aria-label="Close" data-overlay="#middle-center-modal-create">
                                <span className="icon-[tabler--x] size-4"></span>
                            </button>
                        </div>
                        <div className="modal-body pt-0">
                            <div>
                                <label className="label-text" htmlFor="title">Title*</label>
                                <input type="text" placeholder="Enter your title" className="input" id="title" onChange={(e) => setTitle(e.target.value)} />
                                {error && <p className="mt-2 ml-1 text-sm text-red-600">{error.title}</p>}
                            </div>
                            <div>
                                <label className="label-text" htmlFor="description">Description*</label>
                                <input type="text" placeholder="Enter your description" className="input" id="description" onChange={(e) => setDescription(e.target.value)} />
                                {error && <p className="mt-2 ml-1 text-sm text-red-600">{error.description}</p>}
                            </div>
                            <div className="mt-1 dropdown relative inline-flex">
                                <button id="dropdown-default" type="button" className="dropdown-toggle btn btn-info" aria-haspopup="menu" aria-expanded="false" aria-label="Dropdown">
                                    {
                                        status === 0
                                            ? "TO DO"
                                            : status === 1
                                                ? "IN PROGRESS"
                                                : status === 2
                                                    ? "DONE"
                                                    : "Status"
                                    }
                                    <span className="icon-[tabler--chevron-down] dropdown-open:rotate-180 size-4"></span>
                                </button>
                                <ul className="dropdown-menu dropdown-open:opacity-100 hidden min-w-60" role="menu" aria-orientation="vertical" aria-labelledby="dropdown-default">
                                    <li className="dropdown-item" onClick={() => setStatus(0)}>TO DO</li>
                                    <li className="dropdown-item" onClick={() => setStatus(1)}>IN PROGRESS</li>
                                    <li className="dropdown-item" onClick={() => setStatus(2)}>DONE</li>
                                </ul>
                                {error && <p className="mt-2 ml-1 text-sm text-red-600">{error.status}</p>}
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-soft btn-secondary" data-overlay="#middle-center-modal-create">Close</button>
                            <button type="submit" className="btn btn-primary">Create</button>
                        </div>
                    </form>
                </div>
            </div> */}
            <button type="button" className="btn btn-primary" aria-haspopup="dialog" aria-expanded="false" aria-controls="form-modal" data-overlay="#form-modal">Create Task</button>
            <div id="form-modal" className="overlay modal overlay-open:opacity-100 overlay-open:duration-300 hidden" role="dialog" tabIndex={-1}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3 className="modal-title">Create Task</h3>
                            <button type="button" className="btn btn-text btn-circle btn-sm absolute end-3 top-3" aria-label="Close" data-overlay="#form-modal"><span className="icon-[tabler--x] size-4"></span></button>
                        </div>
                        <form onSubmit={submitCreate}>
                            <div className="modal-body pt-0">
                                <div>
                                    <label className="label-text" htmlFor="title">Title*</label>
                                    <input type="text" placeholder="Enter your title" className="input" id="title" onChange={(e) => setTitle(e.target.value)} />
                                    {errorCreate && <p className="mt-2 ml-1 text-sm text-red-600">{errorCreate.title}</p>}
                                </div>
                                <div>
                                    <label className="label-text" htmlFor="description">Description*</label>
                                    <input type="text" placeholder="Enter your description" className="input" id="description" onChange={(e) => setDescription(e.target.value)} />
                                    {errorCreate && <p className="mt-2 ml-1 text-sm text-red-600">{errorCreate.description}</p>}
                                </div>
                                <div className="mt-1 dropdown relative inline-flex">
                                    <button id="dropdown-default" type="button" className="dropdown-toggle btn btn-info" aria-haspopup="menu" aria-expanded="false" aria-label="Dropdown">
                                        {
                                            status === "TODO"
                                                ? "TO DO"
                                                : status === "IN_PROGRESS"
                                                    ? "IN PROGRESS"
                                                    : status === "DONE"
                                                        ? "DONE"
                                                        : "Status"
                                        }
                                        <span className="icon-[tabler--chevron-down] dropdown-open:rotate-180 size-4"></span>
                                    </button>
                                    <ul className="dropdown-menu dropdown-open:opacity-100 hidden min-w-60" role="menu" aria-orientation="vertical" aria-labelledby="dropdown-default">
                                        <li className="dropdown-item" onClick={() => setStatus("TODO")}>TO DO</li>
                                        <li className="dropdown-item" onClick={() => setStatus("IN_PROGRESS")}>IN PROGRESS</li>
                                        <li className="dropdown-item" onClick={() => setStatus("DONE")}>DONE</li>
                                    </ul>
                                </div>
                                 {errorCreate && <p className="mt-2 ml-1 text-sm text-red-600">{errorCreate.status}</p>}
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-soft btn-secondary" data-overlay="#form-modal">Close</button>
                                <button type="submit" className="btn btn-primary">Create</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            {
                alert && (
                    <div style={{ position: "absolute", bottom: 10, right: 10, zIndex: 10 }}>
                        <div className="alert alert-soft alert-primary flex items-start gap-4">
                            <span className="icon-[tabler--check] shrink-0 size-6"></span>
                            <div className="flex flex-col gap-1">
                                <h5 className="text-lg font-semibold">{alert.title}</h5>
                                <p>{alert.message}
                                </p>
                            </div>
                        </div>
                    </div>
                )

            }
            <div className="grid grid-cols-4 gap-4">
                {tasks.map((task: Task) => 
                (
                        
                        task.status === "TODO" ? (
                            <div className="card bg-warning sm:max-w-sm mt-2" key={task.id}>
                                <div className="card-body">
                                    <h5 className="card-title mb-2.5">{task.title}</h5>
                                    <p className="mb-4">{task.description}</p>
                                    <p className="mb-4 text-red-600">Created At: {new Date(task.createdDate).toLocaleDateString()}</p>
                                    <div className="card-actions">
                                        <button className="btn btn-primary" aria-haspopup="dialog" aria-expanded="false" aria-controls="middle-center-modal" data-overlay="#middle-center-modal" onClick={() => setData(task)}>Update</button>
                                        <button className="btn btn-error " onClick={() => deleteTask(task.id)}>Delete</button>
                                    </div>
                                </div>
                            </div>
                        ) :
                        task.status === "IN_PROGRESS" ? (
                            <div className="card bg-success sm:max-w-sm mt-2" key={task.id}>
                                <div className="card-body">
                                    <h5 className="card-title mb-2.5">{task.title}</h5>
                                    <p className="mb-4">{task.description}</p>
                                    <p className="mb-4">Created At: {new Date(task.createdDate).toLocaleDateString()}</p>
                                    <div className="card-actions">
                                        <button className="btn btn-primary" aria-haspopup="dialog" aria-expanded="false" aria-controls="middle-center-modal" data-overlay="#middle-center-modal" onClick={() => setData(task)}>Update</button>
                                        <button className="btn btn-error " onClick={() => deleteTask(task.id)}>Delete</button>
                                    </div>
                                </div>
                            </div>
                        ) :
                        task.status === "DONE" ? (
                            <div className="card bg-info sm:max-w-sm mt-2" key={task.id}>
                                <div className="card-body">
                                    <h5 className="card-title mb-2.5">{task.title}</h5>
                                    <p className="mb-4">{task.description}</p>
                                    <p className="mb-4">Created At: {new Date(task.createdDate).toLocaleDateString()}</p>
                                    <div className="card-actions">
                                        <button className="btn btn-primary" aria-haspopup="dialog" aria-expanded="false" aria-controls="middle-center-modal" data-overlay="#middle-center-modal" onClick={() => setData(task)}>Update</button>
                                        <button className="btn btn-error " onClick={() => deleteTask(task.id)}>Delete</button>
                                    </div>
                                </div>
                            </div>
                        ) : null
                    ))}
            </div>
               
                
            {tasks.length === 0 && (
                <div className="card min-h-60 w-full">
                    <div className="card-body items-center justify-center">
                        <span className="icon-[ic--baseline-do-disturb] mb-2 size-8"></span>
                        <span>No data to show.</span>
                    </div>
                </div>
            )}
            <div id="middle-center-modal" className="overlay modal overlay-open:opacity-100 overlay-open:duration-300 modal-middle hidden" role="dialog" tabIndex={-1}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <form onSubmit={submitUpdate}>
                            <div className="modal-header">
                                <h3 className="modal-title">Update Task</h3>
                                <button type="button" className="btn btn-text btn-circle btn-sm absolute end-3 top-3" aria-label="Close" data-overlay="#middle-center-modal">
                                    <span className="icon-[tabler--x] size-4"></span>
                                </button>
                            </div>
                            <div className="modal-body">
                                <div>
                                    <label className="label-text" htmlFor="title">Title*</label>
                                    <input type="text" placeholder="Enter your title" className="input" id="title" onChange={(e) => setTitleUpdate(e.target.value)} value={titleUpdate} />
                                    {errorUpdate && <p className="mt-2 ml-1 text-sm text-red-600">{errorUpdate.title}</p>}
                                </div>
                                <div>
                                    <label className="label-text" htmlFor="description">Description*</label>
                                    <input type="text" placeholder="Enter your description" className="input" id="description" onChange={(e) => setDescriptionUpdate(e.target.value)} value={descriptionUpdate} />
                                    {errorUpdate && <p className="mt-2 ml-1 text-sm text-red-600">{errorUpdate.description}</p>}
                                </div>
                                <div className="dropdown relative inline-flex">
                                    <button id="dropdown-default" type="button" className="dropdown-toggle btn btn-info" aria-haspopup="menu" aria-expanded="false" aria-label="Dropdown">
                                        {
                                            statusUpdate === "TODO"
                                                ? "TO DO"
                                                : statusUpdate === "IN_PROGRESS"  
                                                    ? "IN PROGRESS"
                                                    : statusUpdate === "DONE"
                                                        ? "DONE"
                                                        : "Status"
                                        }
                                        <span className="icon-[tabler--chevron-down] dropdown-open:rotate-180 size-4"></span>
                                    </button>
                                    <ul className="dropdown-menu dropdown-open:opacity-100 hidden min-w-60" role="menu" aria-orientation="vertical" aria-labelledby="dropdown-default">
                                        <li className="dropdown-item" onClick={() => { setStatusUpdate("TODO") }}>TO DO</li>
                                        <li className="dropdown-item" onClick={() => { setStatusUpdate("IN_PROGRESS") }}>IN PROGRESS</li>
                                        <li className="dropdown-item" onClick={() => { setStatusUpdate("DONE") }}>DONE</li>
                                    </ul>
                                </div>
                                {errorUpdate && <p className="mt-2 ml-1 text-sm text-red-600">{errorUpdate.status}</p>}
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-soft btn-secondary" data-overlay="#middle-center-modal">Close</button>
                                <button type="submit" className="btn btn-primary">Save changes</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>)
}