import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Shield,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  ArrowRight,
  TrendingUp,
  AlertCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { policyApi } from "../api/policyApi";
import { claimApi } from "../api/claimApi";
import { cn } from "../utils/cn";
import { getUserFromToken } from "../utils/jwtUtils";

export function Dashboard() {
  const { user } = useAuth();
  const [userPolicies, setUserPolicies] = useState([]);
  const [claims, setClaims] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;

      try {
        const [policiesData, claimsData] = await Promise.all([
          policyApi.getMyPolicies(user.username),
          claimApi.getUserClaims(user.username),
        ]);

        setUserPolicies(policiesData || []);
        setClaims(claimsData || []);
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [user]);

  // =========================
  // Derived Stats
  // =========================

  const totalCoverage = useMemo(
    () =>
      userPolicies.reduce(
        (sum, p) => sum + (p.policy?.coverageAmount || 0),
        0
      ),
    [userPolicies]
  );

  const totalClaimAmount = useMemo(
    () => claims.reduce((sum, c) => sum + (c.amount || 0), 0),
    [claims]
  );

  const approvedClaims = claims.filter((c) => c.status === "APPROVED").length;
  const pendingClaims = claims.filter((c) => c.status === "PENDING").length;
  const rejectedClaims = claims.filter((c) => c.status === "REJECTED").length;

  const totalClaims = claims.length;

  const approvalRate =
    totalClaims > 0 ? Math.round((approvedClaims / totalClaims) * 100) : 0;

  const coverageUtilization =
    totalCoverage > 0
      ? Math.min(Math.round((totalClaimAmount / totalCoverage) * 100), 100)
      : 0;

  const stats = [
    {
      name: "Active Policies",
      value: userPolicies.filter((p) => p.status === "ACTIVE").length,
      icon: Shield,
      color: "text-indigo-600",
      bg: "bg-indigo-100",
    },
    {
      name: "Pending Claims",
      value: pendingClaims,
      icon: Clock,
      color: "text-yellow-600",
      bg: "bg-yellow-100",
    },
    {
      name: "Approved Claims",
      value: approvedClaims,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-100",
    },
    {
      name: "Total Coverage",
      value: `₹${totalCoverage.toLocaleString()}`,
      icon: TrendingUp,
      color: "text-purple-600",
      bg: "bg-purple-100",
    },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin h-8 w-8 border-4 border-indigo-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">No user logged in.</p>
      </div>
    );
  }

  return (
  <div className="min-h-screen bg-gray-50">

    {/* HERO SECTION */}
    <section className="bg-gradient-to-br from-[#1A73E8] to-[#34A853] text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Welcome back, {user?.name || user.username}! 👋
        </h1>
        <p className="text-lg opacity-90 max-w-2xl">
          Monitor your policies, track claims, and manage your coverage effortlessly.
        </p>
      </div>
    </section>

    <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">

      {/* STATS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-xl transition duration-300"
          >
            <div className="flex items-center justify-between mb-6">
              <div className={cn("p-3 rounded-xl", stat.bg)}>
                <stat.icon className={cn("h-6 w-6", stat.color)} />
              </div>
            </div>

            <p className="text-3xl font-bold text-gray-900">
              {stat.value}
            </p>
            <p className="text-gray-500 mt-2 text-sm">
              {stat.name}
            </p>
          </div>
        ))}
      </div>

      {/* ANALYTICS SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Claim Status */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8">
          <h2 className="text-xl font-semibold mb-6 text-gray-900">
            Claim Status Overview
          </h2>

          <div className="space-y-6">
            {[
              { label: "Approved", value: approvedClaims, color: "bg-green-500" },
              { label: "Pending", value: pendingClaims, color: "bg-yellow-500" },
              { label: "Rejected", value: rejectedClaims, color: "bg-red-500" },
            ].map((item) => {
              const percentage =
                totalClaims > 0
                  ? Math.round((item.value / totalClaims) * 100)
                  : 0;

              return (
                <div key={item.label}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">{item.label}</span>
                    <span className="font-medium">{item.value}/{totalClaims}</span>
                  </div>

                  <div className="w-full bg-gray-100 rounded-full h-3">
                    <div
                      className={cn("h-3 rounded-full transition-all duration-500", item.color)}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-sm text-gray-500 mt-6">
            Approval Rate:{" "}
            <span className="font-semibold text-[#1A73E8]">
              {approvalRate}%
            </span>
          </p>
        </div>

        {/* Coverage Utilization */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8">
          <h2 className="text-xl font-semibold mb-6 text-gray-900">
            Coverage Utilization
          </h2>

          <div className="text-5xl font-bold text-[#1A73E8] mb-4">
            {coverageUtilization}%
          </div>

          <div className="w-full bg-gray-100 rounded-full h-4 mb-6">
            <div
              className="bg-gradient-to-r from-[#1A73E8] to-[#34A853] h-4 rounded-full transition-all duration-700"
              style={{ width: `${coverageUtilization}%` }}
            />
          </div>

          <p className="text-gray-600">
            ₹{totalClaimAmount.toLocaleString()} claimed out of ₹
            {totalCoverage.toLocaleString()}
          </p>
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8">
        <h2 className="text-xl font-semibold mb-8 text-gray-900">
          Quick Actions
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <Link
            to="/policies"
            className="group bg-gradient-to-br from-[#1A73E8]/10 to-[#34A853]/10 p-6 rounded-2xl hover:shadow-md transition"
          >
            <Shield className="h-10 w-10 text-[#1A73E8] mb-4" />
            <p className="font-semibold text-gray-900">
              Browse Policies
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Explore available coverage plans
            </p>
          </Link>

          <Link
            to="/claims"
            className="group bg-gradient-to-br from-green-100 to-green-50 p-6 rounded-2xl hover:shadow-md transition"
          >
            <FileText className="h-10 w-10 text-green-600 mb-4" />
            <p className="font-semibold text-gray-900">
              Submit Claim
            </p>
            <p className="text-sm text-gray-500 mt-1">
              File a new insurance claim
            </p>
          </Link>

          <Link
            to="/payments"
            className="group bg-gradient-to-br from-purple-100 to-purple-50 p-6 rounded-2xl hover:shadow-md transition"
          >
            <TrendingUp className="h-10 w-10 text-purple-600 mb-4" />
            <p className="font-semibold text-gray-900">
              View Payments
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Track your transactions
            </p>
          </Link>

          <Link
            to="/notifications"
            className="group bg-gradient-to-br from-yellow-100 to-yellow-50 p-6 rounded-2xl hover:shadow-md transition"
          >
            <AlertCircle className="h-10 w-10 text-yellow-600 mb-4" />
            <p className="font-semibold text-gray-900">
              Notifications
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Stay updated with alerts
            </p>
          </Link>
        </div>
      </div>

    </div>
  </div>
);

}

