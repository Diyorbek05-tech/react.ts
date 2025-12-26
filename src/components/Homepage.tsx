import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { useState, useMemo } from "react";
import { fetchUsers } from "../API";
import type { User } from "../types";

const Homepage = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: users = [] } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) return users;
    const lowerQuery = searchQuery.toLowerCase();
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(lowerQuery)
    );
  }, [users, searchQuery]);

  return (
    <div className="p-8 mx-auto max-w-7xl">
      <h1 className="text-3xl font-bold mb-6">Users</h1>
      
      <input
        type="text"
        placeholder="Ism orqali qidirish..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full px-4 py-2 border border-[#b2c140] rounded-lg mb-6 "
      />

      <div className="grid grid-cols-3 gap-6">
        {filteredUsers.map((user: User) => (
          <Link
            key={user.id}
            to={`/user/${user.id}`}
            className="bg-[#EEE9E5] p-6 rounded-lg shadow hover:shadow-lg transition-shadow"
          >
            <h2 className="text-xl font-semibold mb-2">{user.name}</h2>
            <p className="text-gray-600 mb-1">@{user.username}</p>
            <p className="text-gray-500 text-sm mb-3">{user.email}</p>
            
            <div className="border-t pt-3">
              <p className="text-sm text-gray-600">Phone: {user.phone}</p>
              <p className="text-sm text-gray-600">City: {user.address.city}</p>
            </div>

            <div className="mt-4 text-blue-600 hover:text-blue-800 font-medium">
              View Details →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Homepage;