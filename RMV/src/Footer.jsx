import React, { useState } from 'react'
import logo2 from './assets/img/logo-2.png'
import Scrollbtn from './Scrollbtn'


function Footer() {
    // function Scrollbtn() {

    //     const [showBtn, setShowBtn] = useState(false);

    //     // handle scroll
    //     useEffect(() => {
    //         const handleScroll = () => {
    //             if (window.scrollY > 100) {
    //                 setShowBtn(true);
    //             } else {
    //                 setShowBtn(false);
    //             }
    //         };

    //         window.addEventListener("scroll", handleScroll);

    //         // cleanup
    //         return () => window.removeEventListener("scroll", handleScroll);
    //     }, []);

    //     // scroll to top
    //     const scrollToTop = () => {
    //         window.scrollTo({
    //             top: 0,
    //             behavior: "smooth"
    //         });
    //     };

    //     return (
    //         <>
    //             {showBtn && (
    //                 <button onClick={scrollToTop}
    //                     id="scroll-top" role="button">
    //                     <i className="bi bi-arrow-up-circle-fill "></i>
    //                 </button>
    //             )}
    //         </>
    //     );
    // }
    return (
        <div>
            <Scrollbtn />
            <div className="p-4 text-white bg-primary mt-4">
                <div className="row g-3">

                    <div className="col-md-3 col-sm-12">
                        <div>
                            <img src={logo2} className="logo-2" alt="" />
                            <p></p>
                        </div>
                        <div className=" d-flex gap-2 text-warning py-3">
                            <h5>Follow Us</h5>
                            <div className="d-flex gap-2">
                                <i className="bi bi-instagram "></i>
                                <i className="bi bi-linkedin"></i>
                                <i className="bi bi-whatsapp"></i>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-3 col-sm-12">
                        <p className="fw-bold">Company</p>
                        <p>Home</p>
                        <p>Courses</p>
                        <p>About Us</p>
                        <p>Contact Us</p>
                    </div>

                    <div className="col-md-3 col-sm-12">
                        <p className="fw-bold"> Our Courses</p>
                        <p>PHP </p>
                        <p>Web Development</p>
                        <p>UI/UX</p>
                        {/* <P>MERN</P> */}
                    </div>

                    <div className="col-md-3 col-sm-12">
                        <p className="fw-bold">Address</p>
                        <p>60, New Jail Rd, Karimedu, Arappalayam, Madurai, TamilNadu 625016</p>
                    </div>

                </div>
            </div>


            <footer className="bg-warning">
                <div className="d-flex justify-content-center gap-2">

                    <i className="bi bi-c-circle-fill"></i>
                    <p>2026 RMV Academy All Rights Reserved</p>

                </div>
            </footer>
        </div>



    )
}

export default Footer