
import { useState, useEffect, useMemo } from "react";
import {
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  Loader2,
  Search,
  Filter,
  IndianRupeeIcon,
} from "lucide-react";
import { claimApi } from "../../api/claimApi";
import { policyApi } from "../../api/policyApi";
import { notificationApi } from "../../api/notificationApi";
import { cn } from "../../utils/cn";

export function AdminClaims() {
  const [claims, setClaims] = useState([]);
  const [policies, setPolicies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [processingId, setProcessingId] = useState(null);

  /* ===============================
     FETCH DATA
  ===============================*/
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [claimsData, policiesData] = await Promise.all([
          claimApi.getAllClaims(),
          policyApi.getAllPolicies(),
        ]);
        setClaims(claimsData);
        setPolicies(policiesData);
        // console.log("Fetched policies:", policiesData);
        console.log("Fetched claims:", claimsData);
      } catch (error) {
        console.error("Failed to fetch claims:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  /* ===============================
     PROCESS CLAIM
  ===============================*/
  const handleProcessClaim = async (claimId, status) => {
    setProcessingId(claimId);
    try {
      const updatedClaim = await claimApi.processClaim(claimId, status);

      setClaims((prev) =>
        prev.map((c) =>
          c.claimId === claimId ? updatedClaim : c
        )
      );

      // await notificationApi.sendNotification({
      //   userId: updatedClaim.customerId,
      //   title:
      //     status === "APPROVED"
      //       ? "Claim Approved 🎉"
      //       : "Claim Rejected",
      //   message:
      //     status === "APPROVED"
      //       ? `Your claim for ${updatedClaim.policyName} has been approved.`
      //       : `Your claim for ${updatedClaim.policyName} has been rejected.`,
      //   type: status === "APPROVED" ? "success" : "error",
      // });
    } catch (error) {
      console.error("Process failed:", error);
    } finally {
      setProcessingId(null);
    }
  };

  /* ===============================
     FILTERING (FIXED SEARCH)
  ===============================*/
  const filteredClaims = useMemo(() => {
    return claims.filter((claim) => {
      const matchesSearch =
        claim.customerUsername
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        claim.policyName
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "all" ||
        claim.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [claims, searchTerm, statusFilter]);

  /* ===============================
     KPI DATA
  ===============================*/
  const totalAmount = claims.reduce(
    (sum, c) => sum + c.amount,
    0
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 text-indigo-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">

      {/* =================================
          HEADER (Premium Style)
      ==================================*/}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
          Claims Management
        </h1>
        <p className="text-gray-500 mt-1">
          Review and process insurance claims efficiently
        </p>
      </div>

      {/* =================================
          KPI CARDS (UPGRADED)
      ==================================*/}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <StatCard
          icon={Clock}
          color="yellow"
          value={
            claims.filter((c) => c.status === "PENDING").length
          }
          label="Pending"
        />
        <StatCard
          icon={CheckCircle}
          color="green"
          value={
            claims.filter((c) => c.status === "APPROVED").length
          }
          label="Approved"
        />
        <StatCard
          icon={XCircle}
          color="red"
          value={
            claims.filter((c) => c.status === "REJECTED").length
          }
          label="Rejected"
        />
        <StatCard
          icon={IndianRupeeIcon}
          color="indigo"
          value={`₹${totalAmount.toLocaleString()}`}
          label="Total Claimed"
        />
      </div>

      {/* =================================
          FILTERS
      ==================================*/}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by customer or policy..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
              className="px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
            >
              <option value="all">All Status</option>
              <option value="PENDING">Pending</option>
              <option value="APPROVED">Approved</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {/* =================================
          TABLE
      ==================================*/}
      {filteredClaims.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-16 text-center">
          <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900">
            No claims found
          </h3>
          <p className="text-gray-500">
            Adjust your filters to see results
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <TableHead>Customer</TableHead>
                  <TableHead>Policy</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredClaims.map((claim) => (
                  <tr
                    key={claim.claimId}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900">
                        {claim.customerUsername}
                      </p>
                    
                    </td>

                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900">
                        {policies.find(
                          (p) => p.id === claim.policyId
                        )?.policyName || claim.policyName || claim.policyId}
                      </p>
                      <p className="text-sm text-gray-500 line-clamp-1 max-w-xs">
                        {claim.description}
                      </p>
                    </td>

                    <td className="px-6 py-4 font-semibold text-gray-900">
                      ₹ {claim.amount.toLocaleString()}
                    </td>

                    <td className="px-6 py-4">
                      <StatusBadge status={claim.status} />
                    </td>

                    <td className="px-6 py-4">
                      {claim.status === "PENDING" ? (
                        <div className="flex gap-2">
                          <ActionButton
                            color="green"
                            loading={
                              processingId ===
                              claim.claimId
                            }
                            onClick={() =>
                              handleProcessClaim(
                                claim.claimId,
                                "APPROVED"
                              )
                            }
                          >
                            Approve
                          </ActionButton>

                          <ActionButton
                            color="red"
                            loading={
                              processingId ===
                              claim.claimId
                            }
                            onClick={() =>
                              handleProcessClaim(
                                claim.claimId,
                                "REJECTED"
                              )
                            }
                          >
                            Reject
                          </ActionButton>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-500">
                          Completed
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

/* =================================
   REUSABLE COMPONENTS
==================================*/

function StatCard({ icon: Icon, value, label, color }) {
  const colorMap = {
    yellow: "bg-yellow-50 text-yellow-600",
    green: "bg-green-50 text-green-600",
    red: "bg-red-50 text-red-600",
    indigo: "bg-indigo-50 text-indigo-600",
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4">
      <div
        className={cn(
          "h-12 w-12 rounded-xl flex items-center justify-center",
          colorMap[color]
        )}
      >
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900">
          {value}
        </p>
        <p className="text-sm text-gray-500">{label}</p>
      </div>
    </div>
  );
}

function TableHead({ children }) {
  return (
    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
      {children}
    </th>
  );
}

function StatusBadge({ status }) {
  const styles = {
    PENDING: "bg-yellow-100 text-yellow-700",
    APPROVED: "bg-green-100 text-green-700",
    REJECTED: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={cn(
        "px-3 py-1 text-xs font-medium rounded-full",
        styles[status]
      )}
    >
      {status}
    </span>
  );
}

function ActionButton({
  children,
  onClick,
  loading,
  color,
}) {
  const colors = {
    green:
      "bg-green-600 hover:bg-green-700 text-white",
    red: "bg-red-600 hover:bg-red-700 text-white",
  };

  return (
    <button
      onClick={onClick}
      disabled={loading}
      className={cn(
        "px-3 py-1.5 text-xs font-medium rounded-lg flex items-center gap-1 disabled:opacity-50",
        colors[color]
      )}
    >
      {loading && (
        <Loader2 className="h-3 w-3 animate-spin" />
      )}
      {children}
    </button>
  );
}

export default AdminClaims;
