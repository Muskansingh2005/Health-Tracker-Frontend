import { useEffect, useState } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS } from "chart.js/auto";


const API_URL = "http://localhost:5000/api/health"; // replace with Render link after deploy

export default function Dashboard({ refresh }) {
    const [logs, setLogs] = useState([]);

    useEffect(() => {
        axios.get(API_URL).then(res => setLogs(res.data));
    }, [refresh]);

    const data = {
        labels: logs.map(log => new Date(log.date).toLocaleDateString()),
        datasets: [
            {
                label: "Steps",
                data: logs.map(log => log.steps),
                borderColor: "blue"
            },
            {
                label: "Water (ml)",
                data: logs.map(log => log.water),
                borderColor: "aqua"
            }
        ]
    };

    return (
        <div>
            <h2 className="text-xl font-semibold mb-2">Dashboard</h2>
            <Line data={data} />
        </div>
    );
}
