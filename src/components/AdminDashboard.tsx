import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faFileLines, faDollarSign, faChartPie, faCog, faUserCircle } from '@fortawesome/free-solid-svg-icons';
import styles from "./AdminDashboard.module.css";

// Custom Dashboard Icon Component
const DashboardIcon: React.FC<{ className?: string; size?: number }> = ({ className, size = 16 }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        width={size} 
        height={size} 
        color="currentColor" 
        fill="none"
        className={className}
    >
        <path 
            d="M13.6903 19.4567C13.5 18.9973 13.5 18.4149 13.5 17.25C13.5 16.0851 13.5 15.5027 13.6903 15.0433C13.944 14.4307 14.4307 13.944 15.0433 13.6903C15.5027 13.5 16.0851 13.5 17.25 13.5C18.4149 13.5 18.9973 13.5 19.4567 13.6903C20.0693 13.944 20.556 14.4307 20.8097 15.0433C21 15.5027 21 16.0851 21 17.25C21 18.4149 21 18.9973 20.8097 19.4567C20.556 20.0693 20.0693 20.556 19.4567 20.8097C18.9973 21 18.4149 21 17.25 21C16.0851 21 15.5027 21 15.0433 20.8097C14.4307 20.556 13.944 20.0693 13.6903 19.4567Z" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
        />
        <path 
            d="M13.6903 8.95671C13.5 8.49728 13.5 7.91485 13.5 6.75C13.5 5.58515 13.5 5.00272 13.6903 4.54329C13.944 3.93072 14.4307 3.44404 15.0433 3.1903C15.5027 3 16.0851 3 17.25 3C18.4149 3 18.9973 3 19.4567 3.1903C20.0693 3.44404 20.556 3.93072 20.8097 4.54329C21 5.00272 21 5.58515 21 6.75C21 7.91485 21 8.49728 20.8097 8.95671C20.556 9.56928 20.0693 10.056 19.4567 10.3097C18.9973 10.5 18.4149 10.5 17.25 10.5C16.0851 10.5 15.5027 10.5 15.0433 10.3097C14.4307 10.056 13.944 9.56928 13.6903 8.95671Z" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
        />
        <path 
            d="M3.1903 19.4567C3 18.9973 3 18.4149 3 17.25C3 16.0851 3 15.5027 3.1903 15.0433C3.44404 14.4307 3.93072 13.944 4.54329 13.6903C5.00272 13.5 5.58515 13.5 6.75 13.5C7.91485 13.5 8.49728 13.5 8.95671 13.6903C9.56928 13.944 10.056 14.4307 10.3097 15.0433C10.5 15.5027 10.5 16.0851 10.5 17.25C10.5 18.4149 10.5 18.9973 10.3097 19.4567C10.056 20.0693 9.56928 20.556 8.95671 20.8097C8.49728 21 7.91485 21 6.75 21C5.58515 21 5.00272 21 4.54329 20.8097C3.93072 20.556 3.44404 20.0693 3.1903 19.4567Z" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
        />
        <path 
            d="M3.1903 8.95671C3 8.49728 3 7.91485 3 6.75C3 5.58515 3 5.00272 3.1903 4.54329C3.44404 3.93072 3.93072 3.44404 4.54329 3.1903C5.00272 3 5.58515 3 6.75 3C7.91485 3 8.49728 3 8.95671 3.1903C9.56928 3.44404 10.056 3.93072 10.3097 4.54329C10.5 5.00272 10.5 5.58515 10.5 6.75C10.5 7.91485 10.5 8.49728 10.3097 8.95671C10.056 9.56928 9.56928 10.056 8.95671 10.3097C8.49728 10.5 7.91485 10.5 6.75 10.5C5.58515 10.5 5.00272 10.5 4.54329 10.3097C3.93072 10.056 3.44404 9.56928 3.1903 8.95671Z" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
        />
    </svg>
);

const AdminDashboard: React.FC = () => {
    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <div className={styles.logo}>
                    <img src="/logo.png" alt="MSGP" />
                </div>
                <nav>
                    <ul>
                        <li>
                            <Link to="/admin" className={styles.active}>
                                <DashboardIcon className={styles.icon} size={16} />
                                <span>Dashboard</span>
                            </Link>
                        </li>
                        <li>
                            <Link to="/registrations">
                                <FontAwesomeIcon icon={faUser} className={styles.icon} />
                                <span>Registrations</span>
                            </Link>
                        </li>
                        <li>
                            <Link to="/collection-logs">
                                <FontAwesomeIcon icon={faFileLines} className={styles.icon} />
                                <span>Collection Logs</span>
                            </Link>
                        </li>
                        <li>
                            <Link to="/payments">
                                <FontAwesomeIcon icon={faDollarSign} className={styles.icon} />
                                <span>Payments</span>
                            </Link>
                        </li>
                        <li>
                            <Link to="/reports">
                                <FontAwesomeIcon icon={faChartPie} className={styles.icon} />
                                <span>Reports</span>
                            </Link>
                        </li>
                        <li>
                            <Link to="/settings">
                                <FontAwesomeIcon icon={faCog} className={styles.icon} />
                                <span>Settings</span>
                            </Link>
                        </li>
                    </ul>
                </nav>
            </aside>

            <main className={styles.main}>
                <header className={styles.header}>
                    <h2>
                        Welcome back, Admin! <br /> Here's today's overview 🌱
                    </h2>
                    <div className={styles.profile}>
                        <FontAwesomeIcon icon={faUserCircle} />
                    </div>
                </header>

                <section className={styles.cards}>
                    <div className={styles.card}>
                        <p>Total BWGs Registered</p>
                        <h3>50</h3>
                    </div>
                    <div className={styles.card}>
                        <p>Pending Approvals</p>
                        <h3>3</h3>
                    </div>
                    <div className={styles.card}>
                        <p>Collections Today</p>
                        <h3>5</h3>
                    </div>
                    <div className={styles.card}>
                        <p>Payments Received</p>
                        <h3>7</h3>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default AdminDashboard;