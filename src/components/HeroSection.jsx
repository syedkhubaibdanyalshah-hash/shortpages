import "../styles/home.css";
import heroteam from "../assets/images/heroteam.jpeg";
import quotation from "../assets/images/quotation.png";
import effortlessly from "../assets/images/effortlessly.png";
import edit from "../assets/images/edit.png";
import image1 from "../assets/images/image1.png";
import img2 from "../assets/images/img2.jpeg";
import img3 from "../assets/images/img3.jpeg";
import img4 from "../assets/images/img4.jpeg";
import img5 from "../assets/images/img5.jpeg";
import label from "../assets/images/label.png"



const HeroSection = () => {
  return (
    <>
        <section className="hero-section">
      <div className="container">
        <div className="row align-items-center">

          {/* LEFT CONTENT */}
          <div className="col-lg-6"style={{marginLeft:"rem",fontFamily:"sans-serif"}}>
            <h1 className="hero-title">
              Seamless Consultation <br />
              Calendex – Book, Manage, <br />
              and Connect Effortlessly!
            </h1>

            <p className="hero-text" style={{fontSize:"12px",fontFamily:"sans-serif"}}>
              Calendex makes it easy for service providers to manage
              consultations and send quotations effortlessly Streamline
              appointment scheduling, reduce follow-ups and provide quick, <br />

              professional quotes to clients Stay organized and focus on
              growing your business with our <br />
               smart scheduling solution.
            </p>

            <button className="btn btn-warning  px-4 py-2" style={{color:"white",height:"3.3rem",fontSize:"13px" ,fontWeight:"500" ,width:"9.5rem"}}>
              Give Quotation
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="col-lg-6 position-relative">
            <div className=""></div>
            <img src={heroteam} alt="" className="hero-image" style={{marginLeft:"6rem" ,width:"535px",height:"355px"}} />
          </div>

        </div>
      </div>
    </section>

      {/* ================= AVAILABLE QUOTATIONS ================= */}
      <section className="quotations-section"style={{marginTop:"-6rem"}}>
        <div className="container">
          <div className="row align-items-center">

            {/* LEFT TEXT */}
            <div className="col-lg-6"style={{marginTop:"25px"}}>
              <h3 className="section-title"style={{height:"32px",width:"406px",fontWeight:"700,bold",fontSize:"30px",letterSpacing:"-4%",lineHeight:"100%",fontFamily:"sans-serif"}}>Available Quotations</h3>
              <p className="section-text"style={{fontSize:"12px",fontWeight:"400"}}>
                View and manage all your available quotations in one place. Easily track <br /> 
               statuses, send updates, and convert quotes into
                confirmed bookings <br />
                seamlessly.
              </p>

              <button className="btn outline-yellow-btn"style={{border:"solid 1px #ffD705",width:"108px",height:"30px",color:"#ffD705",fontSize:"14px",borderRadius:"8px",marginBottom:"14px"}}>
                See All
              </button>
            </div>

            {/* RIGHT IMAGE (CARDS) */}
            <div className="col-lg-6 text-end"style={{height:"224px"}}>
              <img
                src={quotation}
                alt="Quotation Cards"
                className="img-fluid quotation-image"
              />
            </div>

          </div>
        </div>
      </section>

      {/* ================= EFFORTLESSLY SECTION ================= */}
      <section className="effortlessly-section"style={{marginTop:"-8rem"}}>
        <div className="container">
          <div className="row align-items-center">

            {/* LEFT IMAGE */}
            <div className="col-lg-6"style={{width:"510px",height:"402px"}}>
              <img
                src={effortlessly}
                alt="Effortlessly"
                className="img-fluid effortlessly-image"
              />
            </div>

            {/* RIGHT TEXT */}
            <div className="col-lg-6">
              <h3 className="section-title"style={{fontSize:"30px",width:"664px",fontFamily:"sans-serif",fontWeight:"bold,700",marginLeft:"9rem",letterSpacing:"-4%",lineHeight:"100%",marginTop:'3.5rem'}}>
                Effortlessly Create and Send <br />
                Quotations in Just a Few Clicks
              </h3>

              <p className="section-text"style={{marginLeft:"9rem",fontSize:"14px",fontWeight:"400"}}>
              Quickly generate and send professional quotations with ease. Simplify your workflow by creating accurate, customized quotes in just a few clicks. Impress clients with fast responses, track quotation statuses, and seamlessly convert them into confirmed bookings. Save time, reduce manual effort, and enhance your business efficiency with a streamlined quotation process.
              </p>
            </div>

          </div>
        </div>
      </section>
      {/* ================= EDIT QUOTATION SECTION ================= */}
<section className="edit-quotation-section"style={{marginTop:"-8rem"}}>
  <div className="container">
    <div className="row align-items-center">

      {/* LEFT CONTENT */}
      <div className="col-lg-6">
        <h3 className="section-title"style={{fontSize:"31px",fontWeight:"bold,700",letterSpacing:"-4%",lineHeight:"100%",height:"100px",width:"412px"}}>
          Edit, Customize, and Send <br />
          Quotations Tailored to Your <br />
          Customers' Needs
        </h3>

        <p className="section-text"style={{fontSize:"12px",fontWeight:"400",fontStyle:"regular",height:"100",width:"469px"}}>
          Effortlessly customize and adjust quotations to meet your customers'<br />
          specific requirements. Tailor pricing, services, and terms with ease, <br />
          ensuring each quote perfectly aligns with both your business goals and <br />
          your client’s expectations. Provide personalized, professional quotes that <br />
           drive conversions and build stronger client relationships.
        </p>
      </div>

      {/* RIGHT IMAGE */}
      <div className="col-lg-6 text-end"style={{height:"300px"}}>
        <img
          src={edit}
          alt="Edit Quotation Cards"
          className="img-fluid edit-quotation-image"
        />
      </div>

    </div>
  </div>
</section>
 <section className="testimonials-section py-5"style={{marginTop:"-2rem",height:"606px"}}>
      <div className="container">

        {/* Upper Text */}
        <div className="text-center mb-5">
          <span className="badge rounded-pill  mb-2">
            <img src={label} alt="" style={{height:"42px",width:"165px",marginTop:"10px"}} />
          </span>
          <h2 className="fw-"style={{fontFamily:"samibold,sans-serif",fontSize:"45px",fontWeight:"600",marginTop:"10px"}}>Our Clients Talk</h2>
        </div>

        {/* Image Cards */}
        <div className="row g-4">

          <div className="col-lg-4 col-md-6">
            <div className="image-card"style={{height:"124px"}}>
              <img src={image1} alt="testimonial" style={{height:"100px",marginTop:"2px"}}/>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="image-card"style={{height:"124px",marginTop:"2px"}}>
              <img src={img2} alt="testimonial" />
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="image-card"style={{height:"124px",marginTop:"2px"}}>
              <img src={img3} alt="testimonial" />
            </div>
          </div>

          <div className="col-lg-6 col-md-5">
            <div className="image-card"style={{height:"124px",marginTop:"10px"}}>
              <img src={img4} alt="testimonial" />
            </div>
          </div>

          <div className="col-lg-6 col-md-5">
            <div className="image-card"style={{height:"124px",marginTop:"10px"}}>
              <img src={img5} alt="testimonial" />
            </div>
          </div>

        </div>
      </div>
    </section>

    </>
  );
};

export default HeroSection;
