import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {

    const navigate = useNavigate();

    useEffect(() => {

        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/");
        }

    }, [navigate]);

    const user = JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/");

    };

    return (

        <div style={{ textAlign: "center", marginTop: "100px" }}>

            <h1>Welcome to Dashboard 🎉</h1>

            <h2>{user?.name}</h2>

            <p>{user?.email}</p>

            <button onClick={handleLogout}>
                Logout
            </button>

        </div>

    );

}