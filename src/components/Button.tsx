// src/components/Button.tsx
import "./../styles/Button.css";

type Props = {
  label: string;
  onClick?: () => void;
};

export default function Button({ label, onClick }: Props) {
  return <button className="btn-primary" onClick={onClick}>{label}</button>;
}
