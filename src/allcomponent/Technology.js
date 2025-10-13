import Card from "react-bootstrap/Card";
import "./allcss/Technology.css";

function Technology(props) {
  return (
    <>
      <Card border="primary" style={{ width: "20rem" }} className="card">
        <div className="carr">
          <Card.Header style={{ backgroundColor: props.bgcolor }}>
            {props.icon}
          </Card.Header>
        </div>

        <Card.Body>
          <Card.Title>{props.head}</Card.Title>

          <Card.Text>{props.pra}</Card.Text>
        </Card.Body>
      </Card>
    </>
  );
}

export default Technology;
