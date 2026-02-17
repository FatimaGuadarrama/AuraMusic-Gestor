import React, { useState, useEffect } from "react";
import Spinner from "../../components/common/Spinner";
import authService from "../../services/authService";
import toast from "react-hot-toast";
import { User, Mail, Lock, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const [loading, setLoading] = useState(true);
  const [passwordLoading, setPasswordLoading] = useState(false);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await authService.getProfile();
        setUsername(data.username);
        setEmail(data.email);
      } catch (error) {
        toast.error("No se pudieron obtener los datos del perfil.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      toast.error("Las nuevas contraseñas no coinciden.");
      return;
    }
    if (newPassword.length < 6) {
      toast.error("La contraseña debe tener al menos 6 caracteres.");
      return;
    }
    setPasswordLoading(true);
    try {
      await authService.changePassword({ currentPassword, newPassword });
      toast.success("¡Contraseña actualizada exitosamente!");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
    } catch (error) {
      toast.error(error.message || "No se pudo cambiar la contraseña.");
    } finally {
      setPasswordLoading(false);
    }
  };

  if (loading) {
    return <Spinner />;
  }

  return (
    <section className="w-full py-8">
      {/* Botón regresar al Home */}
      <div className="text-center mb-8">
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 rounded-[5rem] bg-[#333] text-[#83b9c5] px-10 py-3 text-[1.6rem] hover:bg-accent hover:text-dark transition"
        >
          <Home size={20} /> Regresar al Inicio
        </button>
      </div>

      <div className="space-y-8 max-w-[45rem] mx-auto">
        {/* Información del usuario */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <h3 className="text-[1.8rem] font-semibold text-[#333] mb-4">
            Información del usuario
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-[1.2rem] font-medium text-gray-700 mb-1.5">
                Nombre de usuario
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <p className="w-full h-10 pl-9 pr-3 flex items-center border border-gray-200 rounded-lg bg-gray-50 text-[1.4rem] text-[#333]">
                  {username}
                </p>
              </div>
            </div>
            <div>
              <label className="block text-[1.2rem] font-medium text-gray-700 mb-1.5">
                Correo electrónico
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <p className="w-full h-10 pl-9 pr-3 flex items-center border border-gray-200 rounded-lg bg-gray-50 text-[1.4rem] text-[#333]">
                  {email}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Cambiar contraseña */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <h3 className="text-[1.8rem] font-semibold text-[#333] mb-4">
            Cambiar contraseña
          </h3>
          <form onSubmit={handleChangePassword} className="space-y-4">
            <div>
              <label className="block text-[1.2rem] font-medium text-gray-700 mb-1.5">
                Contraseña actual
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                  className="w-full h-10 pl-9 pr-3 border border-gray-200 rounded-lg bg-white text-[1.4rem] text-[#333] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-[1.2rem] font-medium text-gray-700 mb-1.5">
                Nueva contraseña
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  className="w-full h-10 pl-9 pr-3 border border-gray-200 rounded-lg bg-white text-[1.4rem] text-[#333] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-[1.2rem] font-medium text-gray-700 mb-1.5">
                Confirmar nueva contraseña
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  required
                  className="w-full h-10 pl-9 pr-3 border border-gray-200 rounded-lg bg-white text-[1.4rem] text-[#333] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={passwordLoading}
                className="rounded-[5rem] bg-accent text-white px-8 py-2 text-[1.4rem] hover:bg-[#333] transition"
              >
                {passwordLoading ? "Cambiando..." : "Actualizar contraseña"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ProfilePage;