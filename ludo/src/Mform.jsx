import { useState } from "react";

export default function Mform() {
    let [formData, setformData] = useState({ fullName: "", userName: "", password: "" });

    let handle = (event) => {
        setformData((currData) => {
            return { ...currData, [event.target.name]: event.target.value };
        });
    };

    let handleSubmit = (event) => {
        event.preventDefault();
        console.log(formData);
        setformData({ fullName: "", userName: "", password: "" });
    };

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor="fullname">Full Name</label>
                <input
                    name="fullName"
                    placeholder="enter your name"
                    type="text"
                    value={formData.fullName}
                    onChange={handle}
                    id="fullname"
                />

                <br />

                <label htmlFor="username">User Name</label>
                <input
                    name="userName"
                    placeholder="enter your username"
                    type="text"
                    value={formData.userName}
                    onChange={handle}
                    id="username"
                />

                <br />

                <label htmlFor="password">Password</label>
                <input
                    name="password"
                    placeholder="enter your password"
                    type="password"
                    value={formData.password}
                    onChange={handle}
                    id="password"
                />

                <br />
                <button>Submit</button>
            </form>
        </>
    );
}
