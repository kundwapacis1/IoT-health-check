import React from "react";

 const Sidebar = () =>{
    return (
        <div className="w-64 bg-white shadow-md p-6">
            <h1 className="text-xl font-bold mb-8">IoT HealthCheck</h1>
            <ul>
                <li className="mb-4 cursor-pointer hover:text-blue-500">Dashboard</li>
                <li className="mb-4 cursor-pointer hover:text-blue-500">Settings</li>
            </ul>
        </div>
    );
};
export default Sidebar;