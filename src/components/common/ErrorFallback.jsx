const ErrorFallback = ({ error, resetErrorBoundary }) => {
  return (
    <div role="alert" className="p-4 text-red-600">
      <h2>Something went wrong 😢</h2>
      <p>{error.message}</p>

      <button
        onClick={resetErrorBoundary}
        className="px-4 py-2 mt-2 text-white bg-blue-500 rounded"
      >
        Try Again
      </button>
    </div>
  );
};

export default ErrorFallback;
