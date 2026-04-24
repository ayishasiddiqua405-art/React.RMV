import React from 'react'
import './index.css'

function Courses() {
    return (
        <div className='section' id='program'>

            <div className=" text-center  w-100">
                <h2 className="text fw-bold mb-4">Courses Available</h2>
                <div className="container mt-5">
                    <div className="row justify-content-center gap-3">
                        <div className="col-12 col-sm-6 col-md-3 course-card">
                            <div className="p-3">
                                <h4>PHP Development</h4>
                                <p className='fs-5 '> Learn backend development using PHP & MySQL.
                                    Build dynamic websites, login systems, and real-time projects.</p>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-md-3 course-card">
                            <div className="p-3">
                                <h4>Web Development</h4>
                                <p className='fs-5 '> Master HTML, CSS, JavaScript & React.
                                    Create responsive websites and modern web applications.</p>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-md-3 course-card">
                            <div className="p-3">
                                <h4>UI/UX</h4>
                                <p className='fs-5 '> Learn design principles, wireFraming & prototyping using Figma.
                                    Build user-friendly and attractive interfaces.</p>

                            </div>
                        </div>
                        {/* <div className="col-12 col-sm-6 col-md-3 course-card ">
                            <div className="p-3">
                                <h4>MERN</h4>
                                <p className='fs-5 '> Become a full-stack developer using MongoDB, Express, React & Node.js.
                                    Build real-world web applications.</p>
                            </div>
                        </div> */}
                        <div className="m-4  d-flex justify-content-center align-items-center ">
                            <button id="btn" className=" btn btn-primary d-flex  gap-2">Explore More<i
                                className="bi bi-arrow-right"></i></button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Courses