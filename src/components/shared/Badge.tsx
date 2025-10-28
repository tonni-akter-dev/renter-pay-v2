function Badge({
  status,
  children,
}: {
  status: string;
  children?: React.ReactNode;
}) {
  const renderStatus = (status: string) => {
    switch (status) {
      case "Approved":
        return (
          <span className="text-secondary-600 bg-secondary-50 px-5 py-1 rounded-lg text-sm">
            {children ? children : status}
          </span>
        );
      case "Pending":
        return (
          <span className="text-warning-600 bg-warning-50 px-5 py-1 rounded-lg text-sm">
            {children ? children : status}
          </span>
        );
      case "Rejected":
        return (
          <span className="text-danger-600 bg-danger-50 px-5 py-1 rounded-lg  text-sm">
            {children ? children : status}
          </span>
        );
      case "Completed":
        return (
          <span className="text-success-600
           bg-success-50 px-5 py-1 rounded-lg text-sm">
            {children ? children : status}
          </span>
        );

      case "inprogress":
        return (
          <span className="text-success-600
           bg-success-50 px-5 py-1 rounded-lg text-sm">
            {children ? children : status}
          </span>
        );
      default:
        return (
          <span className="text-gray-600 bg-gray-50 px-5 py-1 rounded-lg text-sm">
            {children ? children : status}
          </span>
        );
    }
  };
  return renderStatus(status);
}

export default Badge;
