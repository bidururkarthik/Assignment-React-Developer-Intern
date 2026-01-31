import { useState } from 'react';
import { Eye, EyeOff, Send, User, Mail, Hash, Lock, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FormApp() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        employeeId: '',
        password: ''
    });

    const [errors, setErrors] = useState({});
    const [submitHistory, setSubmitHistory] = useState([]);
    const [showPassword, setShowPassword] = useState(false);

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.employeeId.trim()) newErrors.employeeId = 'ID is required';
        if (!formData.password) newErrors.password = 'Password is required';

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            setSubmitHistory([formData, ...submitHistory]);
            setFormData({ name: '', email: '', employeeId: '', password: '' });
            setErrors({});
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    return (
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Form Section */}
            <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-xl">
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <User className="text-blue-500" />
                    Registration
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <InputField
                        label="Full Name"
                        name="name"
                        icon={User}
                        value={formData.name}
                        onChange={handleChange}
                        error={errors.name}
                    />

                    <InputField
                        label="Email Address"
                        name="email"
                        type="email"
                        icon={Mail}
                        value={formData.email}
                        onChange={handleChange}
                        error={errors.email}
                    />

                    <InputField
                        label="Employee ID"
                        name="employeeId"
                        icon={Hash}
                        value={formData.employeeId}
                        onChange={handleChange}
                        error={errors.employeeId}
                    />

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-300 block mb-1">Password</label>
                        <div className="relative">
                            <div className="absolute left-3 top-3 text-slate-500">
                                <Lock size={18} />
                            </div>
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className={`w-full bg-slate-900 border rounded-lg py-2.5 pl-10 pr-12 text-slate-200 outline-none transition-all ${errors.password ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
                                    }`}
                                placeholder="Enter password"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-3 text-slate-500 hover:text-slate-300 transition-colors"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                        {errors.password && (
                            <p className="flex items-center gap-1 text-red-400 text-xs mt-1">
                                <AlertCircle size={12} /> {errors.password}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-medium py-3 rounded-lg shadow-lg shadow-blue-500/25 transition-all flex justify-center items-center gap-2 mt-4"
                    >
                        <Send size={18} />
                        Submit Registration
                    </button>
                </form>
            </div>

            {/* Submissions Display Section */}
            <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700/50">
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <Send className="text-green-500" />
                    Recent Submissions
                </h3>

                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                    <AnimatePresence mode="popLayout">
                        {submitHistory.length === 0 ? (
                            <p className="text-slate-500 text-center py-8">No submissions yet.</p>
                        ) : (
                            submitHistory.map((data, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    layout
                                    className="bg-slate-900 p-4 rounded-xl border border-slate-700 hover:border-blue-500/30 transition-colors"
                                >
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <span className="block text-slate-500 text-xs">Name</span>
                                            <span className="text-slate-200">{data.name}</span>
                                        </div>
                                        <div>
                                            <span className="block text-slate-500 text-xs">ID</span>
                                            <span className="font-mono text-blue-400">{data.employeeId}</span>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="block text-slate-500 text-xs">Email</span>
                                            <span className="text-slate-200">{data.email}</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}

function InputField({ label, name, type = "text", icon: Icon, value, onChange, error }) {
    return (
        <div className="space-y-1">
            <label className="text-sm font-medium text-slate-300 block mb-1">{label}</label>
            <div className="relative">
                <div className="absolute left-3 top-3 text-slate-500">
                    <Icon size={18} />
                </div>
                <input
                    type={type}
                    name={name}
                    value={value}
                    onChange={onChange}
                    className={`w-full bg-slate-900 border rounded-lg py-2.5 pl-10 pr-4 text-slate-200 outline-none transition-all ${error
                            ? 'border-red-500 focus:ring-1 focus:ring-red-500'
                            : 'border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
                        }`}
                    placeholder={`Enter ${label.toLowerCase()}`}
                />
            </div>
            {error && (
                <p className="flex items-center gap-1 text-red-400 text-xs mt-1">
                    <AlertCircle size={12} /> {error}
                </p>
            )}
        </div>
    );
}
