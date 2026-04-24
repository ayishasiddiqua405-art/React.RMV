import React from 'react'
import img1 from './assets/img/experts.jpg'
import img2 from './assets/img/flexible.jpg'
import img3 from './assets/img/hands-on.jpg'
import img4 from './assets/img/real-time.jpg'

function Whychoose() {
    return (

        <div className='mb-4'>
            <h2 className="text text-center">What Sets Us Apart</h2>
            <div className=" ">
                <div className="container">

                    <div className="row g-3">
                        <div className="col-lg-7 col-md-6">
                            <div className="row g-3 ">
                                <div className="col-lg-12 col-md-12">
                                    <a className="position-relative d-block overflow-hidden" href="">
                                        <img className="img-fluid" src={img1} alt=""/>
                                            <div className="bg-dark text-white d-inline-block bg-opacity-75 text-center w-100 position-absolute bottom-0 end-0 py-2 px-3"
                                                style={{margin: '1px'}}>
                                                <h5 className="m-0"> Experienced Faculty</h5>
                                                <small>Learn from industry experts who guide you with
                                                    real-world knowledge and experience.</small>
                                            </div>
                                    </a>
                                </div>
                                <div className="col-lg-6 col-md-12">
                                    <a className="position-relative d-block overflow-hidden" href="">
                                        <img className="img-fluid" src={img2}alt=""/>
                                            <div className="bg-dark text-white d-inline-block bg-opacity-75 text-center w-100 position-absolute bottom-0 end-0 py-2 px-3"
                                                style={{margin: '1px'}}>
                                                <h5 className="m-0"> Flexible Timings</h5>
                                                <small>Choose batch timings that suit your
                                                schedule.</small>
                                        </div>
                                    </a>
                                </div>
                                <div className="col-lg-6 col-md-12">
                                    <a className="position-relative d-block overflow-hidden h-100" href="">
                                        <img className="img-fluid h-100" src={img3} alt=""/>
                                            <div className="bg-dark text-white d-inline-block bg-opacity-75 text-center w-100 position-absolute bottom-0 end-0 py-2 px-3"
                                                style={{margin: '1px'}}>
                                                <h5 className="m-0"> Real-Time Projects
                                                </h5>
                                                <small>Work on live projects to gain practical experience and
                                                    confidence.</small>
                                            </div>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-5 col-md-6" style={{minHeight: "350px"}}>
                            <a className="position-relative d-block h-100 overflow-hidden">
                                <img className="img-fluid position-absolute w-100 h-100" src={img4} alt=""
                                    style={{objectFit:"cover"}}/>
                                    <div className="bg-dark text-white d-inline-block bg-opacity-75 text-center w-100 position-absolute bottom-0 end-0 py-2 px-3"
                                        style={{margin: '1px'}}>
                                        <h5 className="m-0 ">Hands-on Training</h5>
                                        <small>Focus on practical learning rather than just theory.</small>
                                    </div>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Whychoose