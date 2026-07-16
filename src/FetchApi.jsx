import { useEffect, useState } from "react";
import { Card, Col, Row, Image } from "antd";

function FetchApi() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then((res) => res.json())
            .then((data) => setProducts(data));
    }, []);

    return (
        <Row gutter={[16, 16]}>
            {products.map((item) => (
                <Col
                    xs={24}
                    sm={12}
                    md={8}
                    lg={8}
                    xl={8}
                    key={item.id}
                >
                    <Card title={item.title}>
                        <Image
                            src={item.image}
                            width={150}
                            height={150}
                            style={{ objectFit: "contain" }}
                        />
                        <p><b>Price:</b> ${item.price}</p>
                        <p>{item.category}</p>
                    </Card>
                </Col>
            ))}
        </Row>
    );
}

export default FetchApi;