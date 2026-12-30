
import React from "react";

export default function Testimonial() {
    const testimonials = [
        {
            id: 1,
            name: "Huzaifa A.",
            city: "New Delhi",
            review:
                "Ordered a pashmina for my mother and the fabric quality was beyond what I expected. Beautiful packaging and premium quality.",
        },
        {
            id: 2,
            name: "Junaid A.",
            city: "Rampur",
            review:
                "The embroidery work was absolutely stunning. Everyone asked me where I bought it. Highly recommended.",
        },
        {
            id: 3,
            name: "Sara K.",
            city: "Lucknow",
            review:
                "Amazing customer support and fast delivery. The outfit looked exactly like the pictures. Will definitely order again.",
        },
    ];

    const cardStyle = {
        width: "100%",
        maxWidth: "340px",
        margin: "0 auto",
        padding: "20px",
        background: "#fff",
        border: "1px solid #e9e3d8",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
        boxSizing: "border-box",
        height: "100%",
    };

    return (
        <>
            <style>{`
                @media (max-width: 767px) {
                    .testimonial-mobile-col {
                        padding-left: 10px !important;
                        padding-right: 10px !important;
                    }

                    .testimonial-mobile-card {
                        max-width: 310px !important;
                        padding: 15px !important;
                    }

                    .testimonial-mobile-card p {
                        font-size: 13px !important;
                        line-height: 1.5 !important;
                        margin-bottom: 12px !important;
                    }

                    .testimonial-mobile-card h4 {
                        font-size: 15px !important;
                        margin-bottom: 3px !important;
                    }

                    .testimonial-mobile-card .stars {
                        font-size: 14px !important;
                        margin-bottom: 8px !important;
                    }
                }
            `}</style>

            <section style={{ padding: "45px 0" }}>
                <div className="container">
                    <div className="section-title">
                        <span>Customer Reviews</span>
                        <h2>What Our Customers Say</h2>
                    </div>

                    <div className="row g-3">
                        {testimonials.map((item) => (
                            <div
                                className="col-12 col-md-6 col-lg-4 testimonial-mobile-col"
                                key={item.id}
                            >
                                <div
                                    className="testimonial-mobile-card"
                                    style={cardStyle}
                                >
                                    <div
                                        className="stars"
                                        style={{
                                            color: "#c49a55",
                                            fontSize: "17px",
                                            letterSpacing: "3px",
                                            marginBottom: "12px",
                                        }}
                                    >
                                        ★★★★★
                                    </div>

                                    <p
                                        style={{
                                            color: "#666",
                                            fontSize: "14px",
                                            lineHeight: "1.6",
                                            marginBottom: "15px",
                                        }}
                                    >
                                        {item.review}
                                    </p>

                                    <h4
                                        style={{
                                            color: "#263b2e",
                                            fontSize: "16px",
                                            fontWeight: "600",
                                            marginBottom: "4px",
                                        }}
                                    >
                                        {item.name}
                                    </h4>

                                    <span style={{ color: "#999", fontSize: "12px" }}>
                                        {item.city}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
