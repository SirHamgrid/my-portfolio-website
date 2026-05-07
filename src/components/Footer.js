import { Container, Row, Col } from "react-bootstrap"; 
import { Newsletter } from "./Newsletter"; // <--- Imported Newsletter here
import logo from "./assets/img/logo.svg"; 
import navIcon1 from "./assets/img/nav-icon1.svg"; 
import navIcon2 from "./assets/img/nav-icon2.svg"; 
import navIcon3 from "./assets/img/nav-icon3.svg";

export const Footer = () => { 
  return ( 
    <footer className="footer"> 
      <Container> 
        <Row className="align-items-center"> 
          
          <Newsletter /> {/* <--- Placed perfectly inside the grid */}
          
          <Col size={12} sm={6}> 
            <img src={logo} alt="Logo" className="footer-logo" /> 
          </Col> 
          <Col size={12} sm={6} className="text-center text-sm-end"> 
            <div className="social-icon"> 
              <a href="#"><img src={navIcon1} alt="Icon" /></a> 
              <a href="https://www.facebook.com/mohamed.drini.1"><img src={navIcon2} alt="Icon" /></a> 
              <a href="https://www.instagram.com/mohameddrini2/"><img src={navIcon3} alt="Icon" /></a> 
            </div> 
            <p>Copyright 2026. All Rights Reserved</p> 
          </Col> 
        </Row> 
      </Container> 
    </footer> 
  ) 
}