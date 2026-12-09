import { useDispatch, useSelector } from "react-redux";
import { z } from "zod";
import EditableField from "../../features/profile/components/EditableField";
import { selectUser, updateUser } from "../../features/auth/store/authSlice";
import { useToast } from "../../features/notifications/useToast";

const nameSchema = z.string().trim().min(2, "Enter your full name");
const emailSchema = z.email("Enter a valid email address");
const phoneSchema = z
  .string()
  .trim()
  .refine(
    (v) => v === "" || /^\d{10}$/.test(v),
    "Enter a 10-digit mobile number",
  );

export default function AccountProfile() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const toast = useToast();
  const save = (key) => (value) => {
    dispatch(updateUser({ [key]: value }));
    toast.success("Profile updated");
  };

  return (
    <>
      <h2 className="panel__title">Profile details</h2>
      <dl className="details">
        <EditableField
          label="Full name"
          value={user?.name ?? user?.username}
          schema={nameSchema}
          autoComplete="name"
          onSave={save("name")}
        />
        <EditableField
          label="Email"
          type="email"
          value={user?.email}
          schema={emailSchema}
          autoComplete="email"
          onSave={save("email")}
        />
        <EditableField
          label="Mobile number"
          type="tel"
          value={user?.phone}
          schema={phoneSchema}
          placeholder="10-digit number"
          autoComplete="tel-national"
          onSave={save("phone")}
        />
      </dl>
      <p className="muted details__note">
        Changes are saved on this device for now. They will sync to your account
        once the profile service is live.
      </p>
    </>
  );
}
