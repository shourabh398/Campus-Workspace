import { Alert } from "./ui";
import { missing } from "../lib/firebase";

export default function ConfigNotice() {
  if (!missing.length) return null;
  return (
    <div className="config-notice">
      <Alert type="warning">
        Firebase is not configured yet. Copy <code>.env.example</code> to <code>.env</code>,
        add your Firebase Web App values, then restart the development server.
        Missing: {missing.join(", ")}.
      </Alert>
    </div>
  );
}
