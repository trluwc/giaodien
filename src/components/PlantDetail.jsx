import { Container, Row, Col, Badge } from 'react-bootstrap';
import { IoArrowBack } from 'react-icons/io5';
import { WiRaindrop, WiDaySunny } from 'react-icons/wi';
import { FaThermometerHalf } from 'react-icons/fa';
import { MdWaterDrop } from 'react-icons/md';
import { PiPlantFill } from 'react-icons/pi';
import monsteraImg from '../assets/monstera.png';

function PlantDetail() {
  const careInfo = [
    {
      icon: <WiRaindrop size={28} className="care-icon water" />,
      label: 'Tưới nước',
      value: '7-10 ngày/lần',
    },
    {
      icon: <WiDaySunny size={28} className="care-icon sun" />,
      label: 'Ánh sáng',
      value: 'Ánh sáng gián tiếp',
    },
    {
      icon: <FaThermometerHalf size={22} className="care-icon temp" />,
      label: 'Nhiệt độ',
      value: '21-25°C',
    },
    {
      icon: <MdWaterDrop size={22} className="care-icon humidity" />,
      label: 'Độ ẩm',
      value: '60-80%',
    },
  ];

  return (
    <div className="plant-detail-page">
      {/* Back button */}
      <Container fluid className="px-4">
        <a href="#" className="back-link">
          <IoArrowBack size={18} />
          <span>Quay lại</span>
        </a>
      </Container>

      {/* Main Content */}
      <Container fluid className="px-4 mt-3">
        <Row className="g-4 g-lg-5">
          {/* Plant Image */}
          <Col lg={5}>
            <div className="plant-image-wrapper">
              <img src={monsteraImg} alt="Monstera Deliciosa" className="plant-image" />
            </div>
          </Col>

          {/* Plant Info */}
          <Col lg={7}>
            <div className="plant-info">
              <Badge className="difficulty-badge">Dễ</Badge>
              <h1 className="plant-name">Monstera Deliciosa</h1>
              <p className="plant-scientific-name">Monstera deliciosa</p>
              <div className="plant-tags">
                <span className="plant-tag">Cây Monstera</span>
                <span className="plant-tag">Trầu Bà Lá Xẻ</span>
              </div>

              <p className="plant-description">
                Monstera Deliciosa là loại cây cảnh nội thất phổ biến với lá xẻ độc đáo. Cây
                dễ trồng, thích hợp cho người mới bắt đầu và có khả năng thanh lọc không
                khí tốt.
              </p>

              {/* Care Info Grid */}
              <Row className="g-3 care-grid">
                {careInfo.map((item, index) => (
                  <Col xs={6} key={index}>
                    <div className="care-card">
                      <div className="care-card-icon">
                        {item.icon}
                      </div>
                      <div className="care-card-text">
                        <span className="care-label">{item.label}</span>
                        <span className="care-value">{item.value}</span>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Floating AI button */}
      <button className="floating-ai-btn">
        <PiPlantFill size={24} />
      </button>
    </div>
  );
}

export default PlantDetail;
