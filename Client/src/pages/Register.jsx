import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { UserPlus, ArrowLeft, Upload } from "lucide-react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import API from "../utils/api";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    bio: "",
  });
  const [avatar, setAvatar] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("password", formData.password);
      data.append("bio", formData.bio);
      if (avatar) {
        data.append("avatar", avatar);
      }

      const res = await API.post("/auth/register", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // Save user details
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user || res.data));

      // Emit event for state synchronization
      window.dispatchEvent(new Event("auth-change"));

      // Navigate home
      navigate("/");
    } catch (err) {
      console.error("Registration failed", err);
      setError(err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || "Failed to create account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center items-center p-4 transition-colors duration-200">
      {/* Back Button */}
      <Link
        to="/"
        className="absolute top-6 left-6 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft size={14} /> Back to stories
      </Link>

      <div className="bg-white dark:bg-slate-900 border border-border p-8 rounded-3xl w-full max-w-md shadow-sm relative overflow-hidden my-6">
        <div className="text-center mb-8">
          <div className="p-3 bg-blue-50 dark:bg-blue-950/20 text-primary rounded-2xl w-fit mx-auto mb-3">
            <UserPlus className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">Create Account</h1>
          <p className="text-xs text-muted-foreground mt-1">
            Join the community to write comments and share ideas.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400 border border-red-100 p-3.5 rounded-xl text-xs font-semibold mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Avatar Upload */}
          <div className="flex flex-col items-center gap-2 mb-2">
            <div className="relative h-20 w-20 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-dashed border-border overflow-hidden flex items-center justify-center">
              {preview ? (
                <img src={preview} alt="Avatar Preview" className="h-full w-full object-cover" />
              ) : (
                <Upload className="h-6 w-6 text-muted-foreground" />
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>
            <span className="text-[10px] text-muted-foreground font-semibold">Upload Avatar</span>
          </div>

          <Input
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="John Doe"
          />

          <Input
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="john@example.com"
          />

          <Input
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            placeholder="••••••••"
          />

          <Input
            label="Short Bio"
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            placeholder="Tell us a bit about yourself..."
          />

          <Button type="submit" loading={loading} className="w-full mt-4">
            Sign Up
          </Button>
        </form>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-primary hover:underline font-semibold">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
