import { useState } from "react";
import HealthForm from "./components/HealthForm";
import Dashboard from "./components/Dashboard";

function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4 text-center">Health Tracker</h1>
      <HealthForm onAdd={() => setRefresh(!refresh)} />
      <Dashboard refresh={refresh} />
    </div>
  );
}

export default App;
