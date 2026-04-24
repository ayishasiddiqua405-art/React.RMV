import React from 'react'
import logo from './assets/img/logo.png'
import './App.css'
import bgImg from './assets/img/hero-back.png'

function Home() {
    const scrollToSection = (id) => {
        const section = document.getElementById(id);
        section.scrollIntoView({ behavior: "smooth" });
    }
    return (
        <div id='home' >
            <nav className='navbar navbar-expand-md'>
                <div className='container-fluid'>

                    <a className='navbar-brand'>
                        <img src={logo} className='logo' alt="Logo" />
                    </a>

                    <button
                        className='navbar-toggler'
                        data-bs-toggle='collapse'
                        data-bs-target='#navbar'>
                        <span className='navbar-toggler-icon'></span>
                    </button>

                    <div className='collapse navbar-collapse' id='navbar'>
                        <ul className='navbar-nav ms-auto gap-5'>
                            <li className='nav-item'>
                                <a className='nav-link' role='button' onClick={() => scrollToSection("home")}>Home</a>
                            </li>
                            <li className='nav-item'>
                                <a className='nav-link' role='button' onClick={() => scrollToSection("program")}>Program</a>
                            </li>
                            <li className='nav-item'>
                                <a className='nav-link' role='button' onClick={() => scrollToSection("about")}>About Us</a>
                            </li>
                            <li className='nav-item'>
                                <a className='nav-link' role='button' onClick={() => scrollToSection("contact")}>Contact Us</a>
                            </li>
                        </ul>
                    </div>

                </div>
            </nav>

            {/* hero-section */}
            <div className='carousel-slide'>
                <div className='carousel-inner'>
                    <div className='carousel-item active'>
                        <img src={bgImg} className='position-relative w-100 vh-100 d-block back-img' alt="background-image" />
                        <div className='position-absolute top-0 start-0 w-100 h-100 text-center d-flex align-items-center background'>
                            <div className='container'>
                                <div className='row justify-content-center align-items-center'>
                                    <div className='col-lg-8 col-sm-10 text-start' >
                                        <h4 className='text-warning mb-0 text-uppercase mb-3'>
                                            Build Real-Time Skills
                                        </h4>
                                        <h1 className='display-3 text-white mb-3'>Upgrade Your Skills for the Digital World</h1>

                                        <h2 className='fs-5 text-white mb-4'>
                                            Learn React, UI/UX & more with real-time projects
                                        </h2>
                                        <a href='#' className='btn btn-primary fw-bold me-3 py-md-3 px-md-5 animated slideInLeft'>Join Us</a>
                                        <a href='#' className='btn btn-light fw-bold py-md-3 px-md-5 animated slideInRight'>Explore Courses</a>
                                    </div>

                                </div>

                            </div>

                        </div>


                    </div>

                </div>

            </div>

        </div>
    )
}

export default Home