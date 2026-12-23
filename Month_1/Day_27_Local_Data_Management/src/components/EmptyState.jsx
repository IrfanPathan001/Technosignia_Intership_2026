function EmptyState({
    title = "No Data Found",
    message = "Please add some data to display."
}) {
    return (
        <div className="empty-state">
            <h2>{title}</h2>
            <p>{message}</p>
        </div>
    );
}

export default EmptyState;