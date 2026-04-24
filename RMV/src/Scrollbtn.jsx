import React, { useEffect, useState } from "react";

function Scrollbtn() {

  const [showBtn, setShowBtn] = useState(false);

  // handle scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowBtn(true);
      } else {
        setShowBtn(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // cleanup
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <>
      {showBtn && (
        <button onClick={scrollToTop}
          id="scroll-top" role="button">
          <i className="bi bi-arrow-up-circle-fill "></i>
        </button>
      )}
    </>
  );
}

export default Scrollbtn;