import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import type { StoredBooking, StoredReview } from "./BookingPage";

function isBookingState(s: NavigateState | null): s is { type: "booking"; formData: StoredBooking } {
    return s?.type === "booking";
}
// type representing possible navigation payloads from the form pages
type NavigateState =
    | { type: "booking"; formData: StoredBooking }
    | { type: "review"; formData: StoredReview };

export function ConfirmationPage() {
    const navigate = useNavigate();
    const { state } = useLocation() as { state: NavigateState | null };

    const [bookings, setBookings] = useState<StoredBooking[]>([]);
    const [reviews, setReviews] = useState<StoredReview[]>([]);
    //state can be either a booking or a review, determined at runtime
    const [selectedItem, setSelectedItem] = useState<StoredBooking | StoredReview | null>(null);
    //formatting timestamps
    const formatDate = (iso: string) =>
        new Date(iso).toLocaleString("cs-CZ", {
            year: "numeric", month: "long", day: "numeric",
            hour: "2-digit", minute: "2-digit",
        });

    useEffect(() => {
        const storedB = JSON.parse(localStorage.getItem("bookings") || "[]") as StoredBooking[];
        const storedR = JSON.parse(localStorage.getItem("reviews") || "[]") as StoredReview[];
        const nextB = [...storedB];
        const nextR = [...storedR];

        if (state) {
            // saving any new submission to localStorage
            if (isBookingState(state)) {
                const rec = state.formData;
                if (!nextB.some(b => b.submittedAt === rec.submittedAt)) {
                    nextB.unshift(rec);
                    localStorage.setItem("bookings", JSON.stringify(nextB));
                }
                setSelectedItem(rec);
            } else {
                const rec = state.formData;
                if (!nextR.some(r => r.submittedAt === rec.submittedAt)) {
                    nextR.unshift(rec);
                    localStorage.setItem("reviews", JSON.stringify(nextR));
                }
                setSelectedItem(rec);
            }
        } else {
            if (nextB.length) setSelectedItem(nextB[0]);
            else if (nextR.length) setSelectedItem(nextR[0]);
        }
        setBookings(nextB);
        setReviews(nextR);
    }, [state]);
    // runtime type guard to differentiate between a booking and a review object
    const isBooking = (o: StoredBooking | StoredReview | null): o is StoredBooking =>
        !!o && (o as StoredBooking).firstName !== undefined;

    return (
        <div style={styles.container}>
            <aside style={styles.sidebar}><h2 style={styles.heading}>Booking History</h2>
                <div style={styles.listContainer}>
                    {/* rendering booking history entries*/}
                    {bookings.length ? bookings.map(b => {
                        const active = isBooking(selectedItem) && selectedItem.submittedAt === b.submittedAt;
                        return (
                            <div key={`booking-${b.submittedAt}`} onClick={() => setSelectedItem(b)}
                                style={{ ...styles.entry, ...(active ? styles.entryActive : {}) }}
                            >
                                <div style={styles.entryTitle}>{b.tourType}</div>
                                <div style={styles.subtext}>{formatDate(b.submittedAt)}</div>
                            </div>
                        );
                    }) : <p style={styles.emptyText}>No bookings yet.</p>}
                </div>

                <h2 style={{ ...styles.heading, marginTop: '1rem' }}>Review History</h2>
                <div style={styles.listContainer}>
                    {reviews.length ? reviews.map(r => {
                        const active = !isBooking(selectedItem) && selectedItem?.submittedAt === r.submittedAt;
                        return (
                            <div
                                key={`review-${r.submittedAt}`}
                                onClick={() => setSelectedItem(r)}
                                style={{ ...styles.entry, ...(active ? styles.entryActive : {}) }}
                            >
                                <div style={styles.entryTitle}>{r.name || 'Anonymous'}</div>
                                <div style={styles.subtext}>{formatDate(r.submittedAt)}</div>
                            </div>
                        );
                    }) : <p style={styles.emptyText}>No reviews yet.</p>}
                </div>
            </aside>

            <main style={styles.main}>
                <h2 style={styles.heading}>Details</h2>
                {selectedItem ? (
                    isBooking(selectedItem) ? <BookingDetails booking={selectedItem} formatDate={formatDate} />
                        : <ReviewDetails review={selectedItem} formatDate={formatDate} />
                ) : (
                    <p style={styles.emptyText}>Select an item to see details</p>
                )}
                <button onClick={() => navigate('/')} style={styles.backButton}>← Back to Home</button>
            </main>
        </div>
    );
}
//render bookings list
function BookingDetails({ booking: b, formatDate }: { booking: StoredBooking; formatDate: (iso: string) => string }) {
    return (
        <div style={styles.card}>
            <Section title="Personal Info">
                <Term label="First Name" value={b.firstName} />
                <Term label="Last Name" value={b.lastName} />
                <Term label="Email" value={b.email} />
                <Term label="Phone" value={b.phoneNumber} />
            </Section>
            <Section title="Tour Details">
                <Term label="Tour Name" value={b.tourType} />
                <Term label="Country" value={b.country} />
                <Term label="City" value={b.city} />
                {b.numberOfGuests&&<Term label="Guests" value={b.numberOfGuests} />}
                {b.startDate&&<Term label="Start Date" value={b.startDate} />}
                {b.endDate&&<Term label="End Date" value={b.endDate} />}
            </Section>
            <Section title="Payment Info">
                <Term label="Method" value={b.paymentMethod} />
                {b.cardNumber && <Term label="Card Number" value={b.cardNumber} />}
                {b.bankAccount && <Term label="Bank Account" value={b.bankAccount} />}
            </Section>
            <Section title="Confirmation">
                <Term label="Agreed to Terms" value={b.agreeToTerms ? 'Yes' : 'No'} />
                <Term label="Submitted At" value={formatDate(b.submittedAt)} />
            </Section>
        </div>
    );
}
//render reviews list
function ReviewDetails({ review: r, formatDate }: { review: StoredReview; formatDate: (iso: string) => string }) {
    return (
        <div style={styles.card}>
            <Section title="Review Info">
                <Term label="Name" value={r.name} />
                {r.personalEmail && <Term label="Email" value={r.personalEmail} />}
                {Array.isArray(r.images) && r.images.length > 0 && (
                    <div style={{ marginTop: "1rem" }}>
                        <div style={{ fontWeight: 600, marginBottom: "0.5rem" }}>Uploaded Images:</div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                            {r.images.map((src) => (
                                <img key={src} src={src} alt="uploaded"
                                    style={{
                                        width: "220px",
                                        height: "auto",
                                        objectFit: "cover"
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                )}
                <Term label="Review" value={r.reviewText} isMultiLine />
                <Term label="Submitted At" value={formatDate(r.submittedAt)} />
            </Section>
        </div>
    );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div style={styles.section}>
            <h3 style={styles.sectionHeading}>{title}</h3>
            {children}
        </div>
    );
}
//displays a label and value
function Term({ label, value, isMultiLine = false }: { label: string; value: string | boolean; isMultiLine?: boolean }) {
    return (
        <div style={styles.term}>
            <div style={styles.termLabel}>{label}</div>
            <div style={{ ...styles.termValue, whiteSpace: isMultiLine ? 'pre-wrap' : 'normal' }}>
                {String(value)}
            </div>
        </div>
    );
}

const styles = {
    container: {
        display: 'grid',
        gridTemplateColumns: '260px 1fr',
        gap: '2rem',
        padding: '3rem',
        maxWidth: '1100px',
        margin: '0 auto',
        fontFamily: 'Segoe UI, sans-serif',
        color: '#333',
    } as const,
    sidebar: {
        display: 'flex',
        flexDirection: 'column',
        background: '#fafafa',
        padding: '1rem',
        borderRadius: '8px',
        height: 'calc(100vh - 4rem)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
    } as const,
    listContainer: {
        flex: 1,
        overflowY: 'auto',
        marginBottom: '1rem',
        scrollbarWidth: 'thin',
        scrollbarColor: '#ccc #f9f9f9',
    } as const,
    main: {
        background: '#fff',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
    } as const,
    heading: {
        margin: '0 0 0.5rem',
        fontSize: '1.25rem',
        borderBottom: '2px solid #e0e0e0',
        paddingBottom: '0.25rem',
    } as const,
    entry: {
        padding: '0.75rem',
        marginBottom: '0.5rem',
        borderRadius: '6px',
        cursor: 'pointer',
        border: '1px solid #ddd',
        background: '#fff',
        transition: 'background 0.2s, border-color 0.2s',
    } as const,
    entryActive: {
        background: '#e6f7ff',
        border: '1px solid #91d5ff',
    } as const,
    entryTitle: {
        fontWeight: 600,
        marginBottom: '0.25rem',
    } as const,
    subtext: {
        fontSize: '0.8rem',
        color: '#666',
    } as const,
    emptyText: {
        color: '#777',
        fontStyle: 'italic',
    } as const,
    card: {
        background: '#fff',
        padding: '1.5rem',
        borderRadius: '8px',
        marginBottom: '1.5rem',
        boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
    } as const,
    section: {
        marginBottom: '1.5rem',
    } as const,
    sectionHeading: {
        margin: '0 0 0.75rem',
        fontSize: '1.15rem',
        borderBottom: '1px solid #ddd',
        paddingBottom: '0.25rem',
    } as const,
    term: {
        display: 'flex',
        marginBottom: '0.75rem',
    } as const,
    termLabel: {
        flex: '0 0 140px',
        fontWeight: 600,
    } as const,
    termValue: {
        flex: 1,
    } as const,
    backButton: {
        marginTop: '2rem',
        padding: '0.75rem 1.5rem',
        background: '#003c78',
        color: '#fff',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
    } as const,
};
