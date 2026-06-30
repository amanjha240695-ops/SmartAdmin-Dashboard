import "./Setting.css";
import { settingsOptions } from "../../data/mockDashboard";
import { useTheme } from "../../context/ThemeContext";
import ThemeToggle from "../../components/ThemeToggle/ThemeToggle";

const Settings = () => {
  const { darkMode } = useTheme();

  return (
    <div className="settings">

      {/* Header */}
      <div className="settings-header">
        <h1>Settings</h1>
        <p>Manage your preferences and account configuration</p>
      </div>

      {/* Top Controls */}
      <div className="settings-top">
        <div className="theme-box">
          <h3>Theme</h3>
          <p>Switch between light and dark mode</p>
        </div>

        <ThemeToggle />
      </div>

      {/* Profile Section */}
      <div className="settings-card">
        <h2>Profile Information</h2>

        <div className="grid">
          <div className="input-box">
            <label>Full Name</label>
            <input type="text" value="Ayush Jha" readOnly />
          </div>

          <div className="input-box">
            <label>Email</label>
            <input type="email" value="ayush@example.com" readOnly />
          </div>

          <div className="input-box">
            <label>Role</label>
            <input type="text" value="Admin" readOnly />
          </div>

          <div className="input-box">
            <label>Location</label>
            <input type="text" value="India" readOnly />
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="settings-card">
        <h2>Preferences</h2>

        {settingsOptions.map((item) => (
          <div className="setting-item" key={item.id}>
            <div>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>

            <label className="switch">
              <input type="checkbox" defaultChecked={item.enabled} />
              <span className="slider"></span>
            </label>
          </div>
        ))}
      </div>

      {/* Save Button */}
      <div className="save-section">
        <button>Save Changes</button>
      </div>

    </div>
  );
};

export default Settings;