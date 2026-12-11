
import { useState, useEffect } from "react";

import {
  Bell,
  Check,
  CheckCheck,
  CheckCircle2,
  Trash2,
  Trophy,
  Video,
  FileText,
  Target,
  Settings,
  Mail,
  CalendarDays,
  Inbox,
  Filter
} from "lucide-react";

import { Link } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";

const STORAGE_KEY = "prepai_notifications";

const initialNotifications = [
  {
    id: 1,
    type: "interview",
    title: "Mock interview completed",
    message:
      "Your Frontend Developer practice session has been completed. Review your performance to identify areas for improvement.",
    time: "10 minutes ago",
    date: "Today",
    read: false,
    link: "/analytics"
  },
  {
    id: 2,
    type: "challenge",
    title: "A new daily challenge is waiting",
    message: "Test your Python skills with today's coding challenge.",
    time: "1 hour ago",
    date: "Today",
    read: false,
    link: "/challenges"
  },
  {
    id: 3,
    type: "resume",
    title: "Complete your resume",
    message:
      "Your resume profile could use a few more details. Add your skills and projects to make it more complete.",
    time: "3 hours ago",
    date: "Today",
    read: true,
    link: "/resume-builder"
  },
  {
    id: 4,
    type: "reminder",
    title: "Time for your daily practice",
    message:
      "A short practice session today can help you maintain your learning routine.",
    time: "Yesterday",
    date: "Yesterday",
    read: false,
    link: "/interview"
  },
  {
    id: 5,
    type: "achievement",
    title: "You're making progress!",
    message:
      "You've completed several practice activities. Keep building your skills with PrepAI.",
    time: "Yesterday",
    date: "Yesterday",
    read: true,
    link: "/analytics"
  },
  {
    id: 6,
    type: "system",
    title: "Welcome to PrepAI",
    message:
      "Your career preparation journey starts here. Explore your dashboard and set up your profile.",
    time: "2 days ago",
    date: "Earlier",
    read: true,
    link: "/dashboard"
  }
];

const notificationTypes = [
  { id: "all", label: "All Notifications" },
  { id: "interview", label: "Interviews" },
  { id: "challenge", label: "Challenges" },
  { id: "resume", label: "Resume" },
  { id: "reminder", label: "Reminders" },
  { id: "achievement", label: "Achievements" },
  { id: "system", label: "System" }
];

// Load saved notifications
function loadNotifications() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved !== null) {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (error) {
    console.error("Could not load notifications:", error);
  }

  return initialNotifications;
}

function getNotificationIcon(type) {
  switch (type) {
    case "interview":
      return Video;
    case "challenge":
      return Target;
    case "resume":
      return FileText;
    case "reminder":
      return CalendarDays;
    case "achievement":
      return Trophy;
    case "system":
      return Settings;
    default:
      return Bell;
  }
}

function Notifications() {
  const [notifications, setNotifications] = useState(
    loadNotifications
  );

  const [activeFilter, setActiveFilter] = useState("all");
  const [readFilter, setReadFilter] = useState("all");

  // Save notifications whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(notifications)
      );
    } catch (error) {
      console.error("Could not save notifications:", error);
    }
  }, [notifications]);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const readCount = notifications.length - unreadCount;

  const filteredNotifications = notifications.filter(
    (notification) => {
      const categoryMatch =
        activeFilter === "all" ||
        notification.type === activeFilter;

      const statusMatch =
        readFilter === "all" ||
        (readFilter === "unread" && !notification.read) ||
        (readFilter === "read" && notification.read);

      return categoryMatch && statusMatch;
    }
  );

  // Mark one notification as read
  const markAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  // Mark all notifications as read
  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true
      }))
    );
  };

  // Delete one notification
  const deleteNotification = (id) => {
    setNotifications((previous) =>
      previous.filter((notification) => notification.id !== id)
    );
  };

  // Delete all notifications
  const clearAll = () => {
    setNotifications([]);
  };

  // Reset filters
  const resetFilters = () => {
    setActiveFilter("all");
    setReadFilter("all");
  };

  const groupedNotifications = ["Today", "Yesterday", "Earlier"]
    .map((date) => ({
      date,
      items: filteredNotifications.filter(
        (notification) => notification.date === date
      )
    }))
    .filter((group) => group.items.length > 0);

  return (
    <DashboardLayout>
      <div className="notifications-page">

        {/* HEADER */}
        <div className="notifications-heading">
          <div>
            <span className="notifications-eyebrow">
              YOUR UPDATES
            </span>

            <h1>Notifications</h1>

            <p>
              Stay updated with your learning activity and PrepAI.
            </p>
          </div>

          <div className="notifications-heading-icon">
            <Bell size={27} />

            {unreadCount > 0 && (
              <span>{unreadCount}</span>
            )}
          </div>
        </div>

        {/* STATISTICS */}
        <div className="notification-stats-grid">

          <div className="notification-stat-card">
            <div className="notification-stat-icon purple">
              <Inbox size={20} />
            </div>

            <h2>{notifications.length}</h2>
            <p>Total Notifications</p>
          </div>

          <div className="notification-stat-card">
            <div className="notification-stat-icon blue">
              <Mail size={20} />
            </div>

            <h2>{unreadCount}</h2>
            <p>Unread Notifications</p>
          </div>

          <div className="notification-stat-card">
            <div className="notification-stat-icon green">
              <CheckCheck size={20} />
            </div>

            <h2>{readCount}</h2>
            <p>Read Notifications</p>
          </div>

        </div>

        {/* TOOLBAR */}
        <div className="notifications-toolbar">
          <div>
            <h2>Activity Feed</h2>
            <p>Your latest updates and reminders.</p>
          </div>

          <div className="notifications-toolbar-actions">

            <button
              className="notifications-mark-all"
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
            >
              <CheckCheck size={15} />
              Mark all as read
            </button>

            <button
              className="notifications-clear"
              onClick={clearAll}
              disabled={notifications.length === 0}
            >
              <Trash2 size={15} />
              Clear all
            </button>

          </div>
        </div>

        {/* FILTERS */}
        <div className="notifications-filters">

          <div className="notifications-status-filters">

            <button
              className={readFilter === "all" ? "active" : ""}
              onClick={() => setReadFilter("all")}
            >
              All
              <span>{notifications.length}</span>
            </button>

            <button
              className={readFilter === "unread" ? "active" : ""}
              onClick={() => setReadFilter("unread")}
            >
              Unread
              <span>{unreadCount}</span>
            </button>

            <button
              className={readFilter === "read" ? "active" : ""}
              onClick={() => setReadFilter("read")}
            >
              Read
              <span>{readCount}</span>
            </button>

          </div>

          <div className="notifications-category-filter">
            <Filter size={15} />

            <select
              value={activeFilter}
              onChange={(e) => setActiveFilter(e.target.value)}
            >
              {notificationTypes.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* NOTIFICATION LIST */}
        <div className="notifications-feed">

          {groupedNotifications.length > 0 ? (
            groupedNotifications.map((group) => (
              <section
                className="notification-group"
                key={group.date}
              >

                <h3 className="notification-date-heading">
                  {group.date}
                </h3>

                {group.items.map((notification) => {
                  const Icon = getNotificationIcon(
                    notification.type
                  );

                  return (
                    <article
                      className={`notification-item ${
                        notification.read
                          ? "is-read"
                          : "is-unread"
                      }`}
                      key={notification.id}
                    >

                      <div
                        className={`notification-item-icon ${notification.type}`}
                      >
                        <Icon size={19} />
                      </div>

                      <div className="notification-item-content">

                        <div className="notification-item-title-row">
                          <h4>{notification.title}</h4>

                          {!notification.read && (
                            <span className="notification-unread-dot" />
                          )}
                        </div>

                        <p>{notification.message}</p>

                        <div className="notification-item-bottom">

                          <span className="notification-time">
                            {notification.time}
                          </span>

                          <Link
                            to={notification.link}
                            className="notification-view-link"
                            onClick={() =>
                              markAsRead(notification.id)
                            }
                          >
                            View details
                          </Link>

                        </div>
                      </div>

                      <div className="notification-item-actions">

                        {!notification.read && (
                          <button
                            title="Mark as read"
                            aria-label="Mark notification as read"
                            onClick={() =>
                              markAsRead(notification.id)
                            }
                          >
                            <Check size={16} />
                          </button>
                        )}

                        <button
                          title="Delete notification"
                          aria-label="Delete notification"
                          onClick={() =>
                            deleteNotification(notification.id)
                          }
                        >
                          <Trash2 size={16} />
                        </button>

                      </div>

                    </article>
                  );
                })}

              </section>
            ))
          ) : (
            <div className="notifications-empty">

              <div>
                <Inbox size={30} />
              </div>

              <h3>No notifications found</h3>

              <p>
                You're all caught up, or there are no notifications
                matching your selected filters.
              </p>

              <button onClick={resetFilters}>
                Reset Filters
              </button>

            </div>
          )}

        </div>

        {/* FOOTER */}
        <div className="notifications-footer">

          <div>
            <Bell size={19} />
          </div>

          <section>
            <h3>Stay on track with PrepAI</h3>

            <p>
              Check your updates regularly to keep your preparation
              journey organised.
            </p>
          </section>

        </div>

        <p className="notifications-demo-note">
          <CheckCircle2 size={14} />
          Notifications are saved locally on this device.
        </p>

      </div>
    </DashboardLayout>
  );
}

export default Notifications;