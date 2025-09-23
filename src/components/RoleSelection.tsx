import { Link } from "react-router-dom";
import React from "react";
import styles from "./RoleSelection.module.css";
import TruckIcon from "../assets/truck.svg";
import MonitorIcon from "../assets/monitor.svg";
import AdminIcon from "../assets/admin.svg";
import LeafIcon from "../assets/leaf.svg";

const roles = [
    {
        title: "Bulk Waste Generator",
        description: "Register and manage waste collection efficiently",
        icon: <img src={LeafIcon} alt="Leaf" className={styles.icon} />,
        path: "#",
    },
    {
        title: "MSGP Admin",
        description: "Approve registrations and generate reports",
        icon: <img src={AdminIcon} alt="Leaf" className={styles.icon} />,
        path: "/admin-login",
    },
    {
        title: "Monitoring Body (BSWML)",
        description: "Access analytical insights and reports",
        icon: <img src={MonitorIcon} alt="Leaf" className={styles.icon} />,
        path: "#",
    },
    {
        title: "Driver/Staff",
        description: "Track and update collection activities",
        icon: <img src={TruckIcon} alt="Leaf" className={styles.icon} />,
        path: "#",
    },
];

const RoleSelection: React.FC = () => {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <img src="/logo.png" alt="MSGP Logo" className={styles.logo} />
                <h2>Welcome to the MSGP Platform</h2>
                <p>Select your role to access personalized services</p>
            </header>

            <div className={styles.rolesGrid}>
                {roles.map((role, index) => (
                    <Link key={index} to={role.path} className={styles.card}>
                        <div className={styles.icon}>{role.icon}</div>
                        <h3>{role.title}</h3>
                        <p>{role.description}</p>
                    </Link>
                ))}
            </div>
            <footer className={styles.footer}>
                <a href="#">Contact Us</a> | <a href="#">Privacy Policy</a> |{" "}
                <a href="#">About MSGP</a>
            </footer>
        </div>
    );
};

export default RoleSelection;
