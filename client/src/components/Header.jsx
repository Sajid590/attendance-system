
import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location = '/login';
  };

  return (
    <header className="bg-white shadow-md">
      <div className="container flex items-center justify-between p-4 mx-auto">
        <Link to="/" className="text-xl font-bold text-indigo-600">
          Attendance System
        </Link>
        <nav>
          <ul className="flex items-center space-x-4">
            {token ? (
              <>
                <li>
                  <Link
                    to="/"
                    className="px-3 py-2 text-gray-700 rounded-md hover:bg-gray-100"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="px-3 py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li>
                <Link
                  to="/login"
                  className="px-3 py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
                >
                  Login
                </Link>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
