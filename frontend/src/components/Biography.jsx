import React from "react";

const Biography = ({imageUrl}) => {
  return (
    <>
      <div className="container biography">
        <div className="banner">
          <img src={imageUrl} alt="whoweare" />
        </div>
        <div className="banner">
          <p>Biography</p>
          <h3>Who We Are</h3>
          <p>
  Welcome to our Hospital Management System, a modern solution designed to
  simplify healthcare operations and improve patient care. Our platform helps
  hospitals, doctors, and patients stay connected in one secure place.
</p>
<p>
  From booking appointments and managing patient records to handling staff
  details and billing, everything is integrated into a single application.
</p>
<p>
  Built with the latest technologies, this MERN Stack project ensures speed,
  security, and reliability for both patients and administrators.
</p>
<p>
  We believe that technology should empower healthcare professionals, reduce
  manual work, and allow them to focus on what truly matters — saving lives.
</p>
<p>
  Together, we are building a smarter, more efficient healthcare system for
  2024 and beyond.
</p>
<p>Coding health, coding the future!</p>

        </div>
      </div>
    </>
  );
};

export default Biography;
