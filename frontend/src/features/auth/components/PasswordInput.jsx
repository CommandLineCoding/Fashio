import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

// Password field with a show/hide toggle. Extra props (including the ref from
// react-hook-form's register) go straight to the input.
export default function PasswordInput({ iconSize = 22, ...props }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="input-wrap">
      <input
        className="input"
        type={visible ? "text" : "password"}
        {...props}
      />
      <button
        type="button"
        className="input-wrap__btn"
        aria-label={visible ? "Hide password" : "Show password"}
        onClick={() => setVisible((v) => !v)}
      >
        {visible ? <EyeOff size={iconSize} /> : <Eye size={iconSize} />}
      </button>
    </div>
  );
}
