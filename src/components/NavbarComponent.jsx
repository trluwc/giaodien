import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { IoSunnyOutline } from 'react-icons/io5';
import { RiRobot2Line } from 'react-icons/ri';
import { PiPlantFill } from 'react-icons/pi';

function NavbarComponent() {
  return (
    <Navbar expand="lg" className="navbar-plantify" sticky="top">
      <Container fluid className="px-4">
        <Navbar.Brand href="#" className="brand-logo">
          <div className="brand-icon">
            <PiPlantFill size={20} />
          </div>
          <span className="brand-text">Plantify</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />

        <Navbar.Collapse id="navbar-nav">
          <Nav className="mx-auto nav-center">
            <Nav.Link href="#" className="nav-item-custom active">Trang chủ</Nav.Link>
            <Nav.Link href="#" className="nav-item-custom">Khám phá</Nav.Link>
            <Nav.Link href="#" className="nav-item-custom">Gian hàng</Nav.Link>
            <Nav.Link href="#" className="nav-item-custom fw-semibold">Bác sĩ AI</Nav.Link>
            <Nav.Link href="#" className="nav-item-custom">Đồ thị tri thức</Nav.Link>
            <Nav.Link href="#" className="nav-item-custom">Blog</Nav.Link>
          </Nav>

          <Nav className="nav-right align-items-center gap-2">
            <Nav.Link href="#" className="nav-icon-btn">
              <IoSunnyOutline size={20} />
            </Nav.Link>
            <Nav.Link href="#" className="nav-action-link">
              <RiRobot2Line size={18} />
              <span>Hỏi AI</span>
            </Nav.Link>
            <Nav.Link href="#" className="nav-action-link">Đăng nhập</Nav.Link>
            <Button className="btn-register">Đăng ký</Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComponent;
