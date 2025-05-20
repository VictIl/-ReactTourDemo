import {registerValidationRule,modifyValidationRule, useFormGenerator} from "dynamic-form-library/react";
import { tourBookingSchema } from "../schemas/tourBookingSchema";
import { reviewFormSchema } from "../schemas/reviewFormSchema";
import { useNavigate } from "react-router-dom";
import { useState} from "react";

// registers a custom validation rule for card number (simple version)
registerValidationRule("cardNumber", (value: unknown) => {
    return {
        valid: value === "1234", errorMessage: "Card number must be exactly 1234 (for testing)."
    };
});
// overrides the rule to demonstrate how validation logic can be customized
modifyValidationRule("cardNumber", (value: unknown) => {
    if (typeof value !== "string") {return { valid: false, errorMessage: "Card number must be a string." };}
    const digitsOnly = value.replace(/\D/g, "");
    if (!digitsOnly.startsWith("4")) {return { valid: false, errorMessage: "Must start with 4 (Visa only supported)." };}
    if (digitsOnly.length !== 16) {
        return { valid: false, errorMessage: "Visa card number must have 16 digits." };
    }
    return { valid: true };
});

export interface BookingFormData {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    country: string;
    city: string;
    tourType: string;
    numberOfGuests: string;
    startDate: string;
    endDate: string;
    paymentMethod: string;
    cardNumber?: string;
    bankAccount?: string;
    agreeToTerms: boolean;
}

export interface ReviewFormData {
    name: string;
    personalEmail: string;
    images?: string[];
    reviewText: string;
}

export interface StoredBooking extends BookingFormData {submittedAt: string;
}
export interface StoredReview extends ReviewFormData {submittedAt: string;
}
export function BookingPage() {
    //localStorage.clear();  ////FOR DEBUG
    // sets up navigation
    const navigate = useNavigate();
    // state used to bind form data externally
    const [bookingFormData ,setBookingFormData] = useState<Record<string, unknown>>({});

    // booking form hook, only ref is used in clean version
    const { ref: bookingRef, /*formData: data, getFieldValue */} =
        useFormGenerator({
            initOptions:{loggingEnabled:true},
            schema: tourBookingSchema,
            externalState: [bookingFormData, setBookingFormData],
            // onChange:  data => {                                       ////FOR DEBUG
            //      const typed = data as BookingFormData;
            //     console.log("BookingForm onChange callback:", typed);
            // },
            onSubmit: (rawData) => {
                // timestamping data on submit
                const data = rawData as BookingFormData;
                const payload: StoredBooking = {
                    ...data, submittedAt: new Date().toISOString(),
                };
                setTimeout(() => {
                    navigate("/confirmation", {state: { type: "booking", formData: payload },});
                }, 2000);
            },
        });

    // second form for reviews
    const { ref: reviewRef } =
        useFormGenerator({
            schema: reviewFormSchema,
            onSubmit: (rawData) => {
                // timestamping data on submit
                const data = rawData as ReviewFormData;
                const payload: StoredReview = {
                    ...data, submittedAt: new Date().toISOString(),
                };
                setTimeout(() => {
                    navigate("/confirmation", {state: { type: "review", formData: payload },});
                }, 2000);
            },
        });
    {/* for checking correlationId presence */}
    // useEffect(() => {
    //    console.log( reviewRef.current?.querySelector('form')?.dataset.correlationId)
    // }, []);

    return (
        <div className="booking-page" style={{ padding: "2rem", fontFamily: "Poppins, sans-serif" , maxWidth: "1200px",}}>
            <section
                style={{backgroundImage: 'url("/main.jpg")', backgroundSize: "cover", backgroundPosition: "center",
                    padding: "100px 20px", color:"#fff",textAlign: "center", position:"relative",
                }}
            >
                <div
                    style={{
                        backgroundColor: "rgba(0, 0, 0, 0.4)",
                        padding:"60px 20px",borderRadius: "8px",maxWidth: "800px", margin:"0 auto",}}
                >
                    <h1 style={{  fontSize: "2.8rem", marginBottom: "1rem", color: "#fff",
                        textShadow: "0 2px 6px rgba(0,0,0,0.7)" }}>Explore the World with Us</h1>
                    <p style={{ fontSize: "1.2rem", marginBottom: "2rem" }}>
                        Hand-crafted tours with unforgettable experiences in breathtaking destinations.
                    </p>
                </div>
            </section>

            <section style={{ marginBottom: "4rem" }}>
                <h2>Book Your Tour</h2>
                <p>Fill in the details below to reserve your spot on our next adventure.</p>
                <div ref={bookingRef as React.LegacyRef<HTMLDivElement>} />
                {/* shows the current form data from external state for debugging */}

                {/*<div style={{ marginTop: "1rem", fontSize:"0.9rem", color: "#666" }}>*/}
                    {/*<strong>Live form data:</strong>*/}
                    {/*<pre style={{ whiteSpace: "pre-wrap",width:"fit-content", wordBreak: "break-word" }}>*/}
                    {/*    {Object.keys(bookingFormData).length>0*/}
                    {/*        ? JSON.stringify(bookingFormData, null, 2): "// form data will appear here"}*/}
                    {/*</pre>*/}
                {/*</div>*/}
                <div style={{ margin: "1rem 0" }}>
                    {/* developer helper: programmatically access single field value*/}

                    {/*<button onClick={() => {*/}
                    {/*        const current = getFieldValue("email");*/}
                    {/*        alert("Current email: " + current);*/}
                    {/*    }}*/}
                    {/*    style={{ marginRight: "0.5rem" }}*/}
                    {/*>*/}
                    {/*    Show email value*/}
                    {/*</button>*/}

                    {/* display the full internal form data */}
                    {/*<p><strong>Full data:</strong></p>*/}
                    {/*<pre style={{ background: "#f8f8f8", padding: "1rem" }}>*/}
                    {/*    {JSON.stringify(data, null, 2)}*/}
                    {/*  </pre>*/}
                </div>
            </section>

            <hr style={{ margin: "40px 0" }} />
            <section
                style={{
                    display: "flex", gap: "2rem", alignItems: "center", marginBottom: "4rem", flexWrap: "wrap",
                }}
            >
                <img src="/Ecuador-Amazon-Adventure-Sacha-Lodge-trip-1920.jpg" alt="Beautiful travel destination"
                    style={{
                        width: "100%", maxWidth: "450px", borderRadius: "12px",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                    }}
                />
                <div style={{ flex: 1, minWidth: "250px" }}>
                    <h2>Why Travelers Love Us</h2>
                    <p style={{ fontSize: "1rem", lineHeight: "1.6", color: "#555" }}>
                        Our tours are designed for those who crave real experiences — from breathtaking
                        landscapes to authentic local encounters. We handle the logistics so you can focus on the adventure.
                    </p>
                    <ul style={{
                        display:"flex",
                        listStyleType: "disc", paddingLeft: "7%",gap: "2rem", margin: 0, lineHeight: "1.6",
                    }}>
                        <li style={{ marginBottom: "0.4rem" }}>Expert local guides</li>
                        <li style={{ marginBottom: "0.4rem" }}>Tailored small-group tours</li>
                        <li>Flexible booking & support</li>
                    </ul>
                </div>
            </section>

            <section>
                <p>Already traveled with us? We'd love your feedback!</p>
                <div ref={reviewRef as React.LegacyRef<HTMLDivElement>} />
            </section>
        </div>
    );
}