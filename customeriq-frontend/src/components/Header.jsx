import { useState, useRef, useEffect } from "react";

export default function Header() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [search, setSearch] = useState("");

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  /* Close dropdowns on outside click */
  useEffect(() => {
    function handleClickOutside(e) {
      if (
        notifRef.current &&
        !notifRef.current.contains(e.target)
      ) {
        setShowNotifications(false);
      }
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target)
      ) {
        setShowProfileMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    // clear auth here
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <header className="header">
      {/* LEFT: SEARCH */}
      <div className="header-left">
        <input
          className="global-search"
          placeholder="Search dashboards, metrics, reports…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <span className="clear-search" onClick={() => setSearch("")}>
            ✕
          </span>
        )}
      </div>

      {/* RIGHT: ICONS */}
      <div className="header-right">
        {/* NOTIFICATIONS */}
        <div
          className="icon-wrapper"
          ref={notifRef}
          onClick={() => setShowNotifications(!showNotifications)}
        >
          🔔
          <span className="badge">3</span>

          {showNotifications && (
            <div className="dropdown">
              <p className="dropdown-title">Notifications</p>
              <div className="dropdown-item">New seller onboarded</div>
              <div className="dropdown-item">Monthly report ready</div>
              <div className="dropdown-item">Payment received</div>
            </div>
          )}
        </div>

        {/* SETTINGS */}
        <span className="icon">⚙️</span>

        {/* PROFILE */}
        <div
          className="profile-wrapper"
          ref={profileRef}
          onClick={() => setShowProfileMenu(!showProfileMenu)}
        >
          <img
            className="avatar"
            src="https://ui-avatars.com/api/?name=User&background=2563eb&color=fff"
            alt="profile"
          />

          {showProfileMenu && (
            <div className="dropdown">
              <div className="dropdown-item">Profile</div>
              <div className="dropdown-item">Settings</div>
              <div
                className="dropdown-item logout"
                onClick={handleLogout}
              >
                Logout
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
