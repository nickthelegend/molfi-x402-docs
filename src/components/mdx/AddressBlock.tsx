interface AddressBlockProps {
  label: string;
  value: string;
}

export function AddressBlock({ label, value }: AddressBlockProps) {
  return (
    <div className="address-block">
      <span className="address-label">{label}</span>
      <span className="address-value">{value}</span>
    </div>
  );
}
