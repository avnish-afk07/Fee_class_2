import { useState } from "react";
import './Tabs.css'

function Tabs() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <>
      <div className="tabs-container">
        <h2>Student Dashboard</h2>

        <div className="tabs">
          <button onClick={() => setActiveTab("profile")}>Profile</button>
          <button onClick={() => setActiveTab("courses")}>Courses</button>
          <button onClick={() => setActiveTab("result")}>Result</button>
        </div>
      </div>

      <div className="tab-container">
        {activeTab === "profile" && <p>Welcome to the Student Dashboard</p>}
        {activeTab === "courses" && <p>You subscribed to React course</p>}
        {activeTab === "result" && <p>You got full marks</p>}
      </div>
    </>
  );
}

export default Tabs;
