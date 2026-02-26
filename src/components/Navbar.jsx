import { Navbar, Nav, Button, Container } from "react-bootstrap";
import logo from "../assets/images/logo.png";

const AppNavbar = () => {
  return (
    <Navbar expand="lg" className="py-3">
      <Container>
        <Navbar.Brand href="#">
          <img src={logo} alt="Plexaar" height="33"style={{marginLeft:"4.2rem", marginBottom:"1rem"}} />
        </Navbar.Brand>

        <Navbar.Toggle />

        <Navbar.Collapse>
          <Nav className="mx-auto gap-4 mb-1"style={{marginRight:"8rem"}}>
            <Nav.Link className="active" style={{color:"#487defff", fontSize:"14px", fontWeight:"500",marginRight:"1rem"}}>Home</Nav.Link>
            <Nav.Link style={{color:"grey", fontSize:"14px", fontWeight:"500",marginRight:"1rem"}}>Portfolio</Nav.Link>
            <Nav.Link style={{color:"grey", fontSize:"14px", fontWeight:"500",marginRight:"1rem"}}>About</Nav.Link>
            <Nav.Link style={{color:"grey", fontSize:"14px", fontWeight:"500",marginRight:"1rem"}}>Contact</Nav.Link>
          </Nav>

          <Button variant="outline-primary" className=" px-4" style={{borderRadius:"9px" ,fontSize:"13px", fontWeight:"500", height:"2.7rem", border:"2px solid #6d9bffff",marginRight:"4rem"}}>
            Sign Up
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;