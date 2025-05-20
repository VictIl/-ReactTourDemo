export const tourBookingSchema = {
    formId: "tourBookingForm",
    formOptions: {
        useSteps: true,
        showProgressBar: true,
        template: "classic",
        buttonLabels: {
            next: "Next",
            previous: "Back",
            submit: "Book Now"
        },
        submitUrl:"http://localhost:4000/api/submit-form",
        clearOnSubmit:true,
        messageOnSubmit:"Your tour is booked! Check your email for details."
    },
    layout: [
        {
            type: "section",
            title: "Personal Information",
            description: "Tell us who you are so we can send you a confirmation.",
            columns: [
                { fields: ["firstName", "lastName"] }, { fields: ["email", "phoneNumber"] }
            ]
        },
        {
            type: "section",
            title: "Booking Details",
            description: "Where and when would you like to go?",
            columns: [
                { fields: ["country", "city","tourType"] },
                { fields: ["numberOfGuests","startDate","endDate"] }
            ]
        },
        {
            type: "section",
            title: "Payment",
            description: "We offer multiple secure methods.",
            columns: [{ fields: ["paymentMethod", "cardNumber", "bankAccount"] }]
        },
        {
            type: "section",
            title: "Confirmation",
            description: "Please agree to our terms before booking.",
            columns: [{ fields: ["agreeToTerms"] }]
        }
    ],
    fields: [
        { id: "firstName", type: "text", label: "First Name", placeholder: "John",validations: [{ rule: "required" }] },
        { id: "lastName", type: "text", label: "Last Name",  placeholder: "Smith",  validations: [{ rule: "required" }] },
        { id: "email", type: "email", label: "Email Address", placeholder: "you@example.com",
            validations: [{ rule: "required" }, { rule: "email" }] ,
            note: "We’ll only use this to send your booking confirmation.",
            notePosition:"help-icon"
        },
        { id: "phoneNumber", type: "phone", label: "Phone Number", placeholder: "+1 (555) 123-4567",
            validations: [{ rule: "required" }, { rule: "phoneNumber" }] },
        { id: "country", type: "select", label: "Country", options: ["USA", "Germany", "Japan"] },
        { id: "city", type: "select", label: "City", dependsOn: "country",
            dataEndpoint: "http://localhost:4000/api/cities?country={{value}}" },
        {id: "tourType", type: "autocomplete", label: "Tour Type", placeholder: "Start typing to see tours…",
            dependsOn: "city", dataEndpoint: "http://localhost:4000/api/autocomplete-tours?city={{parentValue}}&query={{value}}",
            validations: [{ rule: "mustBeFromOptions" }] },
        { id: "startDate", type: "date",
            label: "Start Date", validations: [{rule: "required"}]
        },
        { id: "endDate", type: "date", label: "End Date",
            validations: [{"rule": "dateAfterField", "value": "startDate"}]
        },
        { id: "numberOfGuests", type: "text", label: "Number of Guests", placeholder: "2",
            validations: [{ rule: "required" },{ rule: "numInRange", value: { min: 1, max: 10 } }] },
        { id: "paymentMethod", type: "radio", label: "Payment Method", options: ["Credit Card", "Bank Transfer", "PayPal"], validations: [{ rule: "required" }],
            triggers: [
                { value: "Credit Card", showFields: ["cardNumber"], hideFields: ["bankAccount"] },
                { value: "Bank Transfer", showFields: ["bankAccount"], hideFields: ["cardNumber"] },
                { value: "PayPal", hideFields: ["cardNumber", "bankAccount"] }
            ]
        },
        { id: "cardNumber", type: "text", label: "Card Number", placeholder: "4111 1111 1111 1111",validations: [{ rule: "cardNumber" }] },
        { id: "bankAccount", type: "text", label: "Bank Account", validations: [{ rule: "required" }] },
        { id: "agreeToTerms", type: "checkbox", label: "I agree to the Terms and Conditions",
            validations: [{ rule: "required" }] }
    ]
};