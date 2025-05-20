export function AboutPage() {
    return (
        <div className="about-wrapper">
            <div className="about-content">
                <h2>About Adventure Tours</h2>
                <p>
                    Welcome to Adventure Tours — your gateway to unforgettable journeys around the world.
                    This demo application is part of a Bachelor's thesis and demonstrates dynamic form generation,
                    validation, and conditional rendering.
                </p>
                <p>
                    Use the booking form to plan your tour, or review your submissions on the history page.
                    The interface reflects real-world use cases and form-based interactivity, including AJAX endpoints and validation strategies.
                </p>
                <p>Built with React and TypeScript.</p>
            </div>

            <div className="about-images">
                <img src="/left.jpg" alt="Tour 1" />
                <img src="/center.jpg" alt="Tour 2" />
                <img src="/europe-italy-tours-venice-feature.jpg" alt="Tour 3" />
            </div>
        </div>
    );
}
