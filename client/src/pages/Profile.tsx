import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { updateProfile } from "../api/auth";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

const Profile = () => {
  const { user, token, login } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!name) {
      setError("Name cannot be empty");
      return;
    }

    if (password && password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      const updates: { name?: string; password?: string } = { name };
      if (password) updates.password = password;

      const updatedUser = await updateProfile(token as string, updates);
      login(
        {
          id: updatedUser.id,
          name: updatedUser.name,
          email: updatedUser.email,
        },
        token as string,
      );
      setMessage("Profile updated successfully");
      setPassword("");
    } catch (err: any) {
      setError(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 py-10 px-4">
      <Navbar />
      <div className="max-w-md mx-auto">
        <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-1">
            My <span className="text-lime-400">Profile</span>
          </h2>
          <p className="text-zinc-400 text-sm mb-6">{user?.email}</p>

          {message && (
            <div className="bg-lime-900/30 border border-lime-700 text-lime-300 text-sm rounded-lg px-4 py-2 mb-4">
              {message}
            </div>
          )}
          {error && (
            <div className="bg-red-900/40 border border-red-700 text-red-300 text-sm rounded-lg px-4 py-2 mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-xs text-zinc-400 mb-1 block">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-zinc-800 border border-zinc-600 text-zinc-100 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-lime-400"
              />
            </div>

            <div>
              <label className="text-xs text-zinc-400 mb-1 block">
                New Password (optional)
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Leave blank to keep current password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-600 text-zinc-100 placeholder-zinc-500 rounded-lg px-4 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-lime-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-lime-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-lime-400 hover:bg-lime-300 text-zinc-900 font-bold py-2 rounded-lg transition disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
