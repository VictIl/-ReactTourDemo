export const reviewFormSchema = {
    formId: "reviewForm",
    formOptions: {
        template: "minimalistic",
        buttonLabels: { submit: "Submit Review" },clearOnSubmit: true,
        submitUrl:"http://localhost:4000/api/submit-review-form",
        messageOnSubmit:"Thank you for helping us improve!"
    },
    layout: [
        {
            type: "section",
            title: "Leave feedback",
            description: "We benefit from knowing your experience.",
            columns: [
                { fields: ["name", "personalEmail"] },
                { fields: ["images", "reviewText"] }
            ]
        }
    ],
    fields: [
        { id: "name", type: "text", label: "Name", placeholder: "Jane Doe", validations: [{ rule: "required" }] },
        { id: "personalEmail", type: "email", label: "Your Email",placeholder: "email@example.com",
            validations: [{ rule: "email" }],
            asyncValidationEndpoint: "http://localhost:4000/api/validate-email" },
        {
            id: "images", type: "image", label: "Upload some photos (optional)",
            options: ["multiple"], accept: "image/png, image/jpeg", note: "Max 2MB. JPG or PNG only."
        },
        { id: "reviewText", type: "textarea", label: "Your Review",placeholder: "Tell us what you loved!",
            validations: [{ rule: "minLength", value: { length: 10 } }] }
    ]
};
