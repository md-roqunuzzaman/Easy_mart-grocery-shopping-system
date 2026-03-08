import { useQuery } from "@tanstack/react-query";
import useAxios from "../hooks/useAxios";
import Swal from "sweetalert2";
import { UserCog, Trash } from "lucide-react";

const Users = () => {
  const axiosSecure = useAxios();

  const {
    data: users = [],
    refetch,
    isLoading,
  } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await axiosSecure.get("/users");
      return res.data;
    },
  });

  // ⭐ Make Admin
  const handleMakeAdmin = async (id) => {
    try {
      await axiosSecure.patch(`/users/${id}`, {
        role: "admin",
      });

      Swal.fire("Success", "User promoted to Admin", "success");
      refetch();
    } catch (error) {
      console.log(error);
    }
  };

  // ⭐ Delete User
  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "User will be permanently deleted",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      confirmButtonText: "Delete",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await axiosSecure.delete(`/users/${id}`);

        Swal.fire("Deleted!", "User removed", "success");
        refetch();
      }
    });
  };

  if (isLoading) return <p className="p-6">Loading users...</p>;

  return (
    <div className="p-6 bg-white rounded-2xl shadow-lg">
      {/* ⭐ Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Users Management</h2>
          <p className="text-gray-500 text-sm">Total Users: {users.length}</p>
        </div>
      </div>

      {/* ⭐ Table */}
      <div className="overflow-x-auto rounded-xl border">
        <table className="w-full min-w-[600px]">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-4">User</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {users.map((user) => (
              <tr key={user._id} className="hover:bg-gray-50 transition">
                {/* User Info */}
                <td className="p-4 flex items-center gap-3">
                  <img
                    src={user.photoURL || "https://i.ibb.co/7QZV7qS/user.png"}
                    className="w-10 h-10 rounded-full object-cover border"
                  />
                  <span className="font-medium">{user.name}</span>
                </td>

                {/* Email */}
                <td className="p-4 text-gray-600">{user.email}</td>

                {/* Role */}
                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold capitalize
                    ${
                      user.role === "admin"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {user.role || "user"}
                  </span>
                </td>

                {/* Actions */}
                <td className="p-4">
                  <div className="flex justify-center gap-4">
                    {/* Make Admin */}
                    {user.role !== "admin" && (
                      <button
                        onClick={() => handleMakeAdmin(user._id)}
                        className="text-green-600 hover:text-green-800 transition hover:scale-110"
                        title="Make Admin"
                      >
                        <UserCog size={20} />
                      </button>
                    )}

                    {/* Delete */}
                    <button
                      onClick={() => handleDelete(user._id)}
                      className="text-red-600 hover:text-red-800 transition hover:scale-110"
                      title="Delete User"
                    >
                      <Trash size={20} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
