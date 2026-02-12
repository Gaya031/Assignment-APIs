import { request } from "../api";

export default function Register() {
    const submit = async e => {
        e.preventDefault();
        const form = e.target;

        await request("/auth/register", "POST", {
            name: form.name.value,
            email: form.email.value,
            password: form.password.value
        });

        alert("Registered");
    };

    return (
        <form onSubmit={submit}>
            <input name="name" placeholder="Name" />
            <input name="email" placeholder="Email" />
            <input name="password" type="password" />
            <button>Register</button>
        </form>
    );
}
