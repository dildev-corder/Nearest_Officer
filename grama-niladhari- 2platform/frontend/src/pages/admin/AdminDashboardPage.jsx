import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient.js";
import VillageMap from "../../components/Map/VillageMap.jsx";

function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await api.get("/api/admin/dashboard");
        setData(res.data);
      } catch (err) {
        setError((err && err.response && err.response.data && err.response.data.message) || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <span className="loading loading-spinner loading-lg" />
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-error text-sm">{error}</div>;
  }

  if (!data) return null;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Requests & Appointments</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <div className="stat bg-base-100 shadow rounded-box">
            <div className="stat-title">Total Requests</div>
            <div className="stat-value">{data.totalRequests}</div>
          </div>
          <div className="stat bg-base-100 shadow rounded-box">
            <div className="stat-title">Pending Requests</div>
            <div className="stat-value text-warning">{data.pendingRequests}</div>
          </div>
          <div className="stat bg-base-100 shadow rounded-box">
            <div className="stat-title">Approved Requests</div>
            <div className="stat-value text-success">{data.approvedRequests}</div>
          </div>
          <div className="stat bg-base-100 shadow rounded-box">
            <div className="stat-title">Today's Appointments</div>
            <div className="stat-value text-info">{data.todaysAppointments}</div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Village Statistics</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="stat bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow rounded-box">
            <div className="stat-title text-blue-100">Total Households</div>
            <div className="stat-value">{data.totalHouseholds}</div>
            <div className="stat-desc text-blue-200">Registered families</div>
          </div>
          <div className="stat bg-gradient-to-br from-purple-500 to-purple-600 text-white shadow rounded-box">
            <div className="stat-title text-purple-100">Total Population</div>
            <div className="stat-value">{data.totalPopulation}</div>
            <div className="stat-desc text-purple-200">Male: {data.malePopulation} | Female: {data.femalePopulation}</div>
          </div>
          <div className="stat bg-gradient-to-br from-green-500 to-green-600 text-white shadow rounded-box">
            <div className="stat-title text-green-100">Registered Voters</div>
            <div className="stat-value">{data.totalRegisteredVoters}</div>
            <div className="stat-desc text-green-200">Eligible to vote</div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Children Statistics</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="stat bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow rounded-box">
            <div className="stat-title text-orange-100">Total Children</div>
            <div className="stat-value">{data.totalChildren}</div>
            <div className="stat-desc text-orange-200">Under 18 years</div>
          </div>
          <div className="stat bg-gradient-to-br from-pink-500 to-pink-600 text-white shadow rounded-box">
            <div className="stat-title text-pink-100">Children Under 5</div>
            <div className="stat-value">{data.childrenUnderFive}</div>
            <div className="stat-desc text-pink-200">Preschool age</div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Beneficiaries by Type</h2>
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
          {Object.entries(data.beneficiaryCounts || {}).map(([type, count]) => (
            <div key={type} className="stat bg-base-100 shadow rounded-box">
              <div className="stat-title text-xs">{type}</div>
              <div className="stat-value text-primary">{count}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Public Institutions</h2>
          <a href="/admin/public-institutions" className="btn btn-primary btn-sm">
            ➕ Manage Institutions
          </a>
        </div>
        <div className="overflow-x-auto bg-base-100 shadow rounded-box">
          {data.publicInstitutions && data.publicInstitutions.length > 0 ? (
            <table className="table table-zebra">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Address</th>
                  <th>Contact</th>
                </tr>
              </thead>
              <tbody>
                {data.publicInstitutions.map((institution) => (
                  <tr key={institution.id}>
                    <td className="font-semibold">{institution.name}</td>
                    <td>
                      <span className="badge badge-ghost">{institution.type}</span>
                    </td>
                    <td>{institution.address || "N/A"}</td>
                    <td>{institution.contactNumber || "N/A"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-8 text-center">
              <div className="text-6xl mb-4">🏛️</div>
              <p className="text-base-content/60 mb-4">No public institutions registered yet</p>
              <a href="/admin/public-institutions" className="btn btn-primary btn-sm">
                ➕ Add Public Institution
              </a>
            </div>
          )}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Village Map</h2>
        <div className="bg-base-100 shadow rounded-box p-6">
          <VillageMap className="h-96" />
        </div>
      </div>
    </div>
  );
}

export default AdminDashboardPage;
