import Link from "next/link";

interface CardProps {
  href: string;
  icon: string;
  title: string;
  description: string;
}

export function Card({ href, icon, title, description }: CardProps) {
  return (
    <Link href={href} className="card">
      <div className="card-icon">{icon}</div>
      <div className="card-title">{title}</div>
      <div className="card-desc">{description}</div>
    </Link>
  );
}
