import { useState, useEffect } from 'react';
import { X, Loader2, AlertCircle } from 'lucide-react';
import { supportApi } from '../api/supportApi';
import { useAuth } from '../context/AuthContext';
import policyApi from '../api/policyApi';

export function PolicyChangeModal({ isOpen, onClose, onSuccess }) {
  const { user } = useAuth();

  const [policies, setPolicies] = useState([]);
  const [policyId, setPolicyId] = useState('');
  const [changeType, setChangeType] = useState('');
  const [details, setDetails] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [loadingPolicies, setLoadingPolicies] = useState(false);

  // ✅ Fetch user policies when modal opens
  useEffect(() => {
    if (!isOpen || !user?.username) return;

    const fetchPolicies = async () => {
      try {
        setLoadingPolicies(true);
        const data = await policyApi.getMyPolicies(user.username);
        setPolicies(data);
        // console.log("Fetched policies for policy change modal:", data);
      } catch (err) {
        setError("Failed to load policies");
      } finally {
        setLoadingPolicies(false);
      }
    };

    fetchPolicies();
  }, [isOpen, user]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const ticket = await supportApi.requestPolicyChange(
        {
          policyId: Number(policyId),
          changeType,
          details
        },
        user?.username
      );

      onSuccess(ticket);
      onClose();

      setPolicyId('');
      setChangeType('');
      setDetails('');

    } catch (err) {
      setError(err.message || 'Failed to request policy change');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />

      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-xl max-w-lg w-full p-6">

          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Request Policy Change</h2>
            <button onClick={onClose}>
              <X className="h-5 w-5" />
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 p-3 rounded-lg mb-4 flex gap-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Policy Dropdown */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Select Policy
              </label>

              {loadingPolicies ? (
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Loading policies...
                </div>
              ) : (
                <select
                  value={policyId}
                  onChange={(e) => setPolicyId(e.target.value)}
                  required
                  className="w-full border rounded-lg px-4 py-2"
                >
                  <option value="">Choose policy</option>
                  {policies.map(policy => (
                    <option key={policy.id} value={policy.id}>
                      {policy.policy.policyName} ({policy.policy.policyType})
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Change Type */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Change Type
              </label>
              <select
                value={changeType}
                onChange={(e) => setChangeType(e.target.value)}
                required
                className="w-full border rounded-lg px-4 py-2"
              >
                <option value="">Select change</option>
                <option value="PROFILE_CORRECTION">Profile Update</option>
                <option value="NOMINEE_CHANGE">Nominee Change</option>
                <option value="SUM_INSUREUPDATE">Sum Insured Update</option>
                <option value="OTHER">Other</option>
              </select>
            </div>

            {/* Details */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Details
              </label>
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows={4}
                required
                className="w-full border rounded-lg px-4 py-2"
                placeholder="Describe the requested change..."
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-gray-200 py-2 rounded-lg"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-indigo-600 text-white py-2 rounded-lg flex justify-center items-center"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  'Submit Request'
                )}
              </button>
            </div>
          </form>

        </div>
      </div>
    </>
  );
}
