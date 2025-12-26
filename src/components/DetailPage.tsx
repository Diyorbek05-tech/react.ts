import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "react-router-dom";
import { fetchUserById } from "../API";

const DetailPage = () => {
  const { id } = useParams<{ id: string }>();
    const userId = Number(id);
  const { data: user } = useQuery({
    queryKey: ["user", userId],
    queryFn: () => fetchUserById(userId),
  });


  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Link
            to="/"
            className="text-[#EEE9E5] hover:text-[#ae7343] font-medium"
          >
            ← Back to Users
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <Link
          to="/"
          className="text-[#ec710c] hover:text-[#ae7343] font-medium mb-6 inline-block"
        >
          ← Back to Users
        </Link>

        <div className="bg-[#EEE9E5] rounded-lg shadow p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {user.name}
            </h1>
            <p className="text-xl text-gray-600">@{user.username}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Contact Information
              </h2>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-500">Email</p>
                  <p className="text-gray-900">{user.email}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Phone</p>
                  <p className="text-gray-900">{user.phone}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Website</p>
                  <p className="text-gray-900">{user.website}</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Address
              </h2>
              <div className="space-y-2 text-gray-700">
                <p>{user.address.street}</p>
                <p>{user.address.suite}</p>
                <p>{user.address.city}, {user.address.zipcode}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;