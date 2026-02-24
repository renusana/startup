function Support() {
    return (
        <div className="container py-5">
            <div className="text-center mb-5">
                <h2 className="fw-bold">24/7 Customer Support</h2>
                <p className="text-muted">
                    We're here to help anytime you need us.
                </p>
            </div>

            <div className="row text-center">
                <div className="col-md-4 mb-4">
                    <div className="card shadow-sm p-4">
                        <h5>💬 Live Chat</h5>
                        <p>Instant help from our support agents.</p>
                    </div>
                </div>

                <div className="col-md-4 mb-4">
                    <div className="card shadow-sm p-4">
                        <h5>📧 Email Support</h5>
                        <p>Get detailed responses within 24 hours.</p>
                    </div>
                </div>

                <div className="col-md-4 mb-4">
                    <div className="card shadow-sm p-4">
                        <h5>📞 Phone Support</h5>
                        <p>Talk directly with our experts.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Support;
