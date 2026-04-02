import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye, EyeOff, User, Lock, Shield } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useAdminStore } from '../store/adminStore';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdminLogin: () => void;
}

export default function AuthModal({ isOpen, onClose, onAdminLogin }: AuthModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [formData, setFormData] = useState({
    login: '',
    password: '',
  });
  const [error, setError] = useState('');

  const { login } = useAuthStore();
  const { login: adminLogin } = useAdminStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isAdminMode) {
      // Admin login
      const success = adminLogin(formData.login, formData.password);
      if (success) {
        onAdminLogin();
        onClose();
      } else {
        setError('Неверный логин или пароль администратора');
      }
    } else {
      // User login
      const success = login(formData.login, formData.password);
      if (success) {
        onClose();
      } else {
        setError('Неверный email или пароль');
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-[#0D0D0D] border border-[#262626] rounded-lg overflow-hidden"
          >
            {/* Corner decorations */}
            <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-red-600" />
            <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-red-600" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-red-600" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-red-600" />

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors z-10"
            >
              <X size={24} />
            </button>

            {/* Header */}
            <div className="p-6 border-b border-[#262626]">
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setIsAdminMode(false);
                    setError('');
                    setFormData({ login: '', password: '' });
                  }}
                  className={`text-sm uppercase tracking-widest transition-colors ${
                    !isAdminMode ? 'text-red-600' : 'text-gray-500 hover:text-white'
                  }`}
                  style={{ fontFamily: 'Orbitron, sans-serif' }}
                >
                  <User size={14} className="inline mr-2" />
                  Вход
                </button>
                <button
                  onClick={() => {
                    setIsAdminMode(true);
                    setError('');
                    setFormData({ login: '', password: '' });
                  }}
                  className={`text-sm uppercase tracking-widest transition-colors ${
                    isAdminMode ? 'text-red-600' : 'text-gray-500 hover:text-white'
                  }`}
                  style={{ fontFamily: 'Orbitron, sans-serif' }}
                >
                  <Shield size={14} className="inline mr-2" />
                  Админ
                </button>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="text-center mb-6">
                <h2 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  {isAdminMode ? 'Вход для администратора' : 'Вход в систему'}
                </h2>
                <p className="text-gray-500 text-sm">
                  {isAdminMode 
                    ? 'Только для администраторов платформы' 
                    : 'Введите ваши учетные данные'}
                </p>
              </div>

              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input
                  type="text"
                  placeholder={isAdminMode ? 'Логин' : 'Email'}
                  value={formData.login}
                  onChange={(e) => setFormData({ ...formData, login: e.target.value })}
                  className="arasaka-input w-full pl-12"
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Пароль"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="arasaka-input w-full pl-12 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-500 text-sm text-center bg-red-600/10 p-3 rounded-lg border border-red-600/30"
                >
                  {error}
                </motion.div>
              )}

              <button
                type="submit"
                className="arasaka-btn w-full mt-6"
              >
                {isAdminMode ? 'Войти как администратор' : 'Войти'}
              </button>
            </form>

            {/* Footer */}
            <div className="p-4 bg-[#0A0A0A] text-center">
              <p className="text-xs text-gray-600">
                {isAdminMode 
                  ? 'Доступ ограничен' 
                  : 'Нет аккаунта? Обратитесь к администратору'}
              </p>
            </div>

            {/* Decorative line */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600 to-transparent" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
