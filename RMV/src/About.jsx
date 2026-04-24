import React from 'react'
import img from './assets/img/about-img.jpg'
import './App.css'

function About() {
    return (
        <div className='py-5 about-us' id='about'>
            <div className='container'>
                <div className='row align-items-center g-5' >
                    <div className='col-md-6'>
                        <img className='w-100' src={img} alt="education image" />
                    </div>
                    <div className='col-md-6 justify-content-center'>
                        <h3 className='text-primary fw-bold'>
                            About Us
                        </h3>
                        <div className='col-12 '>
                            <h1 className='fw-bold'>Welcome to <span className='text-primary'>RMV Technologies</span></h1>

                            <p className='fs-5'>RMV Technologies focuses on practical learning to help students gain real-world skills.
                                Our vision is to empower learners to succeed in the digital era,
                                and our mission is to provide industry-based training, affordable education,
                                and complete career support from learning to placement.</p>
                            <div className='row mt-4 '>
                                <div className='col-md-6 fs-5 g-2'>
                                    <p><i className="bi bi-arrow-right text-primary me-2"></i>Skilled Trainers</p>
                                    <p><i className="bi bi-arrow-right  text-primary me-2"></i>Real-time Projects</p>
                                    <p><i className="bi bi-arrow-right  text-primary me-2"></i>Placement Support</p>
                                </div>

                                <div className='col-md-6 fs-5'>
                                    <p><i className="bi bi-arrow-right  text-primary me-2"></i>Online & Offline Classes</p>
                                    <p><i className="bi bi-arrow-right  text-primary me-2"></i>Certification</p>
                                    <p><i className="bi bi-arrow-right  text-primary me-2"></i>Affordable Fees</p>
                                </div>

                            </div>
                        </div>
                        <button className='btn btn-primary mt-4 w-25 text-center fs-4'>Read More</button>

                    </div>
                </div>
            </div>

        </div>
    )
}

export default About