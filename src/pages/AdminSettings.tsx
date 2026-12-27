import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/admin.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

interface AdminProfile {
  id: string;
  email: string;
  createdAt: string;
}

function AdminSettings() {
  const navigate = useNavigate();

  const [admin, setAdmin] = useState<AdminProfile | null>(null);
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  const [profileMessage, setProfileMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await fetch(`${API_URL}/api/auth/me`, {
          credentials: "include",
        });

        if (!response.ok) {
          if (response.status === 401) {
            navigate("/admin", { replace: true });
            return;
          }

          throw new Error("Unable to load your profile.");
        }

        const data = await response.json();

        setAdmin(data.admin);
        setEmail(data.admin.email);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    void loadProfile();
  }, [navigate]);

  async function handleProfileUpdate(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setSavingProfile(true);
    setProfileMessage("");
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/auth/profile`, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed.");
      }

      setAdmin(data.admin);
      setEmail(data.admin.email);
      setProfileMessage("Email address updated successfully.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Profile update failed."
      );
    } finally {
      setSavingProfile(false);
    }
  }

  async function handlePasswordChange(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setPasswordMessage("");
    setError("");

    if (newPassword.length < 8) {
      setError("Your new password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Your new passwords do not match.");
      return;
    }

    setChangingPassword(true);

    try {
      const response = await fetch(
        `${API_URL}/api/auth/change-password`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            currentPassword,
            newPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Password change failed.");
      }

      setPasswordMessage(
        "Password changed successfully. Please sign in again."
      );

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      window.setTimeout(() => {
        navigate("/admin", { replace: true });
      }, 2000);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Password change failed."
      );
    } finally {
      setChangingPassword(false);
    }
  }

  if (loading) {
    return <div className="admin-settings-loading">Loading settings...</div>;
  }

  return (
    <section className="admin-settings">
      <div className="admin-settings-heading">
        <span className="admin-eyebrow">ACCOUNT MANAGEMENT</span>
        <h1>Settings</h1>
        <p>Manage your profile and account security.</p>
      </div>

      {error && (
        <div className="admin-settings-error">{error}</div>
      )}

      <div className="settings-section">
        <div className="settings-section-heading">
          <div>
            <span className="admin-eyebrow">01 / PROFILE</span>
            <h2>Personal information</h2>
            <p>Manage your administrator account details.</p>
          </div>
        </div>

        <form
          className="settings-form"
          onSubmit={handleProfileUpdate}
        >
          <div className="settings-field">
            <label>Administrator ID</label>
            <input value={admin?.id || ""} readOnly />
          </div>

          <div className="settings-field">
            <label htmlFor="admin-email">Email address</label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="settings-submit"
            disabled={savingProfile || email === admin?.email}
          >
            {savingProfile ? "Saving..." : "Save Changes"}
          </button>

          {profileMessage && (
            <p className="settings-success">{profileMessage}</p>
          )}
        </form>
      </div>

      <div className="settings-section">
        <div className="settings-section-heading">
          <div>
            <span className="admin-eyebrow">02 / SECURITY</span>
            <h2>Change password</h2>
            <p>Keep your administrator account secure.</p>
          </div>
        </div>

        <form
          className="settings-form"
          onSubmit={handlePasswordChange}
        >
          <div className="settings-field">
            <label htmlFor="current-password">
              Current password
            </label>
            <input
              id="current-password"
              type="password"
              autoComplete="current-password"
              value={currentPassword}
              onChange={(event) =>
                setCurrentPassword(event.target.value)
              }
              required
            />
          </div>

          <div className="settings-field">
            <label htmlFor="new-password">New password</label>
            <input
              id="new-password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              value={newPassword}
              onChange={(event) =>
                setNewPassword(event.target.value)
              }
              required
            />
            <span>Use at least 8 characters.</span>
          </div>

          <div className="settings-field">
            <label htmlFor="confirm-password">
              Confirm new password
            </label>
            <input
              id="confirm-password"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
              required
            />
          </div>

          <button
            type="submit"
            className="settings-submit"
            disabled={changingPassword}
          >
            {changingPassword ? "Updating..." : "Update Password"}
          </button>

          {passwordMessage && (
            <p className="settings-success">{passwordMessage}</p>
          )}
        </form>
      </div>

      <div className="settings-section settings-account-info">
        <span className="admin-eyebrow">03 / ACCOUNT</span>
        <h2>Account information</h2>

        <div className="settings-info-row">
          <span>Account status</span>
          <strong>Active</strong>
        </div>

        <div className="settings-info-row">
          <span>Account created</span>
          <strong>
            {admin?.createdAt
              ? new Date(admin.createdAt).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })
              : "Unavailable"}
          </strong>
        </div>
      </div>
    </section>
  );
}

export default AdminSettings;