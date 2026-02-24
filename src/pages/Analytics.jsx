function Analytics() {
    return (
        <div className="container py-5">
            <div className="text-center mb-5">
                <h2 className="fw-bold">Advanced Analytics</h2>
                <p className="text-muted">
                    Get real-time insights and data-driven decisions.
                </p>
            </div>

            <div className="row text-center">
                <div className="col-md-4 mb-4">
                    <div className="card shadow-sm p-4">
                        <h4>📊 Real-Time Reports</h4>
                        <p>Track performance instantly with live dashboards.</p>
                    </div>
                </div>

                <div className="col-md-4 mb-4">
                    <div className="card shadow-sm p-4">
                        <h4>📈 Growth Metrics</h4>
                        <p>Analyze revenue, traffic and user engagement.</p>
                    </div>
                </div>

                <div className="col-md-4 mb-4">
                    <div className="card shadow-sm p-4">
                        <h4>📋 Custom Reports</h4>
                        <p>Create and export detailed analytics reports.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Analytics;
