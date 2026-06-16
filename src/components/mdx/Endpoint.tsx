interface EndpointProps {
  method: "GET" | "POST" | "DELETE" | "PATCH" | "PUT";
  path: string;
}

export function Endpoint({ method, path }: EndpointProps) {
  const methodClass = `method method-${method.toLowerCase()}`;
  return (
    <div className="endpoint">
      <span className={methodClass}>{method}</span>
      <span>{path}</span>
    </div>
  );
}
