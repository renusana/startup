function Security() {
    return (
        <div className="container py-5">
            <div className="text-center mb-5">
                <h2 className="fw-bold">Enterprise Security</h2>
                <p className="text-muted">
                    Your data is protected with industry-grade security.
                </p>
            </div>

            <div className="row">
                <div className="col-md-6 mb-4">
                    <div className="card shadow-sm p-4">
                        <h5>🔐 256-bit Encryption</h5>
                        <p>All data is encrypted in transit and at rest.</p>
                    </div>
                </div>

                <div className="col-md-6 mb-4">
                    <div className="card shadow-sm p-4">
                        <h5>🛡️ Two-Factor Authentication</h5>
                        <p>Extra security layer for account protection.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Security;
