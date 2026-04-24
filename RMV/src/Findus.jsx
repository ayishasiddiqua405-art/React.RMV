import React from 'react'

function Find() {
    return (
        <div id='contact'>
            <h2 className="text text-center">Find Us</h2>
            <div className="position-relative">
                <div>
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.070054321399!2d78.10459247353982!3d9.928123874270415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x494835b0cbf98771%3A0x5444e439b8bf54e0!2sRMV%20Technologies!5e0!3m2!1sen!2sin!4v1775448090519!5m2!1sen!2sin"
                        width="100%" height="300" style={{ border: "0" }} allowFullScreen="" loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"></iframe>
                </div>
                <div className="location-card position-absolute top-50 translate-end start-50 mx-auto">
                    {/* <!-- Phone number --> */}
                    <div className="d-flex align-items-center">
                        <i className="bi bi-telephone-fill me-2 icon"></i>
                        <div className="d-flex flex-column">
                            <p><strong>Phone:</strong></p>
                            <p> +91 xxxxxxxx</p>
                        </div>
                    </div>
                    {/* <!-- mail-id --> */}

                    <div className="d-flex align-items-center">
                        <i className="bi bi-envelope-at-fill me-2 icon"></i>
                        <div className="d-flex flex-column">
                            <p><strong>Email:</strong></p>
                            <p> rmvtechnologies@gmail.com</p>
                        </div>
                    </div>
                </div>

            </div>
        </div >
    )
}

export default Find