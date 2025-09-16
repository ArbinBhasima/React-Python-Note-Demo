    import { useState } from "react";
    import api from "../api";
    import { useNavigate } from "react-router-dom";
    import { ACCESS_TOKEN, REFRESH_TOKEN } from "../constants";
    import "../styles/Form.css";
    import LoadingIndicator from "./LoadingIndicator";

    function Form({ route, method }) {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const name = method === "login" ? "Login" : "Register";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
        // Ensure trailing slash is added to route
        const apiRoute = route.endsWith("/") ? route : route + "/";

        const res = await api.post(apiRoute, { username, password });

        if (method === "login") {
            localStorage.setItem(ACCESS_TOKEN, res.data.access);
            localStorage.setItem(REFRESH_TOKEN, res.data.refresh);
            navigate("/");
        } else {
            navigate("/login");
        }
        } catch (error) {
        // Better error logging
        if (error.response) {
            alert(`Error: ${JSON.stringify(error.response.data)}`);
            console.error("Backend error:", error.response.data);
        } else if (error.request) {
            alert("No response from server. Is the backend running?");
            console.error("No response received:", error.request);
        } else {
            alert("Error: " + error.message);
        }
        } finally {
        setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
        <h1>{name}</h1>
        <input
            className="form-input"
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
        />
        <input
            className="form-input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
        />
        {loading && <LoadingIndicator />}
        <button className="form-button" type="submit" disabled={loading}>
            {loading ? "Please wait..." : name}
        </button>
        </form>
    );
    }

    export default Form;
