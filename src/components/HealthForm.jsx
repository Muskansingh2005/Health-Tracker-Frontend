import { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/health"; // replace with Render link after deploy

export default function HealthForm({ onAdd }) {
    const [form, setForm] = useState({
        steps: "",
        water: "",
        calories: "",
        sleepHours: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post(API_URL, form);
        setForm({ steps: "", water: "", calories: "", sleepHours: "" });
        onAdd();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-2 mb-6">
            <input name="steps" placeholder="Steps" value={form.steps} onChange={handleChange} className="border p-2" />
            <input name="water" placeholder="Water (ml)" value={form.water} onChange={handleChange} className="border p-2" />
            <input name="calories" placeholder="Calories" value={form.calories} onChange={handleChange} className="border p-2" />
            <input name="sleepHours" placeholder="Sleep Hours" value={form.sleepHours} onChange={handleChange} className="border p-2" />
            <button type="submit" className="bg-blue-500 text-white px-4 py-2">Add Log</button>
        </form>
    );
}
