import { CircleAlert } from "lucide-react";

export default function FormAlert({ message }) {
  if (!message) return null;
  return (
    <p className="form-alert" role="alert">
      <CircleAlert size={18} aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}
