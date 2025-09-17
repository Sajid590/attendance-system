import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [todaySummary, setTodaySummary] = useState({
    status: 'On Time',
    workedHours: '0h 0m',
    lateMinutes: '0m',
    overtime: '0m',
    exceptions: 'None',
  });
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [error, setError] = useState(null);

  // This would be fetched from the API
  const employeeName = "John Doe";
  const token = localStorage.getItem('token');
  const employeeId = localStorage.getItem('employeeId'); // Assume employeeId is stored

  console.log('Rendering Dashboard', employeeId);
  useEffect(() => {
    const fetchTodaySummary = async () => {
      try {
        const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
        const res = await axios.get(`http://localhost:4000/attendance/${employeeId}/${today}/summary`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setTodaySummary(res.data);
      } catch (err) {
        setError('Failed to fetch today\'s summary.');
        console.error(err);
      }
    };
    if (employeeId && token) fetchTodaySummary();
  }, [employeeId, token]);

  const handleCheckIn = async () => {
    try {
      await axios.post('http://localhost:4000/attendance/check-in', {}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setIsCheckedIn(true);
      setError(null);
    } catch (err) {
      setError('Failed to check in. Please try again.');
      console.error(err);
    }
  };

  const handleCheckOut = async () => {
    try {
      await axios.post('http://localhost:4000/attendance/check-out', {}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setIsCheckedIn(false);
      setError(null);
    } catch (err) {
      setError('Failed to check out. Please try again.');
      console.error(err);
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Welcome, {employeeName}</h1>

      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
        <span className="block sm:inline">{error}</span>
      </div>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Today's Summary Card */}
        <div className="bg-white p-6 rounded-lg shadow-md col-span-1 md:col-span-2">
          <h2 className="text-xl font-semibold mb-4">Today's Summary</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600">Status</p>
              <p className="text-2xl font-bold">{todaySummary.status}</p>
            </div>
            <div>
              <p className="text-gray-600">Worked Hours</p>
              <p className="text-2xl font-bold">{todaySummary.workedHours}</p>
            </div>
            <div>
              <p className="text-gray-600">Late Minutes</p>
              <p className="text-2xl font-bold">{todaySummary.lateMinutes}</p>
            </div>
            <div>
              <p className="text-gray-600">Overtime</p>
              <p className="text-2xl font-bold">{todaySummary.overtime}</p>
            </div>
            <div className="col-span-2">
              <p className="text-gray-600">Exceptions</p>
              <p className="text-lg font-semibold">{todaySummary.exceptions}</p>
            </div>
          </div>
        </div>

        {/* Check-in/Out Card */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Actions</h2>
          <div className="flex flex-col space-y-4">
            {!isCheckedIn ? (
              <button
                onClick={handleCheckIn}
                className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
              >
                Check In
              </button>
            ) : (
              <button
                onClick={handleCheckOut}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Check Out
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Monthly Calendar Heatmap */}
      <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Monthly Attendance</h2>
        <div className="flex justify-center items-center h-64 bg-gray-200 rounded-lg">
          <p className="text-gray-500">[Calendar Heatmap Placeholder]</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
