import React from 'react';
import { Link } from 'react-router-dom';

const Page1 = () => {
    return (
        <div className="bg-light-green">
            <div className="bg-wave-pattern"></div>
            <div className="container py-5 position-relative z-1">
                <div className="row justify-content-between align-items-center mb-5">
                    <div className="col-12 col-md-6 text-center text-md-start">
                        <h1 className="header-title mb-0">8eightcap</h1>
                    </div>
                    <div className="col-12 col-md-6 text-end">
                        <button className="login-btn">Log into Eightcap</button>
                    </div>
                </div>
                <nav className="navbar navbar-expand-lg">
                    <div className="container-fluid">
                        <button
                            className="navbar-toggler"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#navbarNav"
                            aria-controls="navbarNav"
                            aria-expanded="false"
                            aria-label="Toggle navigation"
                        >
                            <span className="navbar-toggler-icon"></span>
                        </button>

                        <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
                            <ul className="navbar-nav nav-card">
                                <li className="nav-item">
                                    <Link className="nav-link" to="/trade">Trade<span className="dot"></span></Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/partner">Partner<span className="dot"></span></Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/ai">AI<span className="dot"></span></Link>
                                </li>
                                <li className="nav-item active">
                                    <Link className="nav-link active" to="/embeded">Embedded<span className="dot"></span></Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/page">Careers<span className="dot"></span></Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </div>
        </div>
    )
}

export default Page1;
