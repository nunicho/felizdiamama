import { Col, Image } from "react-bootstrap";


export default function TestimonialCard({ img, text, author }) {
  return (
    <Col xs={12} sm={6} md={4} className="text-center mb-4">
      <Image
        src={img}
        alt={author}
        roundedCircle
        className="testimonial-img mb-3"
      />
      <p className="lead fst-italic">"{text}"</p>
      <p className="fw-bold">{author}</p>
    </Col>
  );
}
