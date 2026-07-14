export default function ErrorState({ message = "Something went wrong", onRetry }) {
  return (
    <div className="error-state">
      <i className="fas fa-exclamation-triangle"></i>
      <h3>Oops!</h3>
      <p>{message}</p>
      {onRetry && <button className="btn btn-primary" onClick={onRetry}>Try Again</button>}
    </div>
  )
}
