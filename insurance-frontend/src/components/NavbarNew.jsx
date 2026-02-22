import { Link, useNavigate } from "react-router-dom";
import {
  Shield,
  User,
  LogOut,
  Menu,
  X,
  Bell,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNotifications } from "../context/NotificationContext";
import { Button } from "./ui/button";
import React, { useState, useRef, useEffect } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();

  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const dropdownRef = useRef(null);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setShowDropdown(false);
      }
    }

    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown]);

  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Shield className="w-7 h-7 text-[#1A73E8]" />
            <span className="text-xl font-bold text-[#1A73E8]">
              SecureLife
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6 font-medium">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/policies">Policies</Link>

            {user && <Link to="/my-policies">My Policies</Link>}
            {user && <Link to="/claims">Claims</Link>}
            {user && <Link to="/dashboard">Dashboard</Link>}

            <Link to="/support">Support</Link>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-12">

            {/* Notification Icon (Always Visible) */}
            <Link to="/notifications" className="relative">
              <Button variant="ghost" size="icon" className="rounded-full">
                <Bell className="w-7 h-7" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 flex items-center justify-center text-xs font-bold text-white bg-red-500 rounded-full">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </Button>
            </Link>

            {/* If NOT Logged In */}
            {!user && (
              <div className="hidden md:flex gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-[#1A73E8] border border-[#1A73E8] rounded-lg hover:bg-[#1A73E8]/10"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-medium text-white bg-[#1A73E8] rounded-lg hover:bg-[#1A73E8]/90"
                >
                  Register
                </Link>
              </div>
            )}

            {/* If Logged In */}
            {user && (
              <div className="relative hidden md:block" ref={dropdownRef}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  onClick={() => setShowDropdown(!showDropdown)}
                >
                  <User className="w-7 h-7" />
                </Button>

                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-1">
                    <div className="px-4 py-2 border-b">
                      <p className="text-sm font-medium">
                        {user?.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {user?.username}
                      </p>
                      <span className="inline-block mt-1 px-2 py-0.5 text-xs bg-indigo-100 text-indigo-700 rounded-full">
                        {user?.role}
                      </span>
                    </div>

                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm hover:bg-gray-100"
                      onClick={() => setShowDropdown(false)}
                    >
                      Profile
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Hamburger (Tablet & Mobile) */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() =>
                  setMobileMenuOpen(!mobileMenuOpen)
                }
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-3 font-medium">
          <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)}>About</Link>
          <Link to="/policies" onClick={() => setMobileMenuOpen(false)}>Policies</Link>

          {user && <Link to="/my-policies" onClick={() => setMobileMenuOpen(false)}>My Policies</Link>}
          {user && <Link to="/claims" onClick={() => setMobileMenuOpen(false)}>Claims</Link>}
          {user && <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>Dashboard</Link>}

          <Link to="/support" onClick={() => setMobileMenuOpen(false)}>Support</Link>

          {!user && (
            <div className="pt-3 flex gap-2">
              <Link to="/login" className="w-full text-center border py-2 rounded">
                Login
              </Link>
              <Link to="/register" className="w-full text-center bg-[#1A73E8] text-white py-2 rounded">
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
