import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Signup() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (password !== confirmPassword) {
            toast.error("Passwords do not match!");
            return;
        }
        
        setLoading(true);
        
        // Simulate signup process
        setTimeout(() => {
            if (email && password) {
                toast.success("Account created successfully!");
                navigate("/login");
            } else {
                toast.error("Please fill in all fields");
            }
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="flex h-[700px] w-full">
            <div className="w-full hidden md:inline-block">
                <img className="h-full object-cover" src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80" alt="Store Image" />
            </div>
        
            <div className="w-full flex flex-col items-center justify-center bg-gray-50">
        
                <form onSubmit={handleSubmit} className="md:w-96 w-80 flex flex-col items-center justify-center">
                    <h2 className="text-4xl text-gray-900 font-medium">Create Account</h2>
                    <p className="text-sm text-gray-500/90 mt-3">Join us today! Create your account to get started</p>
        
                    <div className="flex items-center w-full bg-white border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2 mt-8">
                        <svg width="16" height="11" viewBox="0 0 16 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M0 .55.571 0H15.43l.57.55v9.9l-.571.55H.57L0 10.45zm1.143 1.138V9.9h13.714V1.69l-6.503 4.8h-.697zM13.749 1.1H2.25L8 5.356z" fill="#6B7280"/>
                        </svg>
                        <input 
                            type="email" 
                            placeholder="Email address" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="bg-transparent text-gray-900 placeholder-gray-500/80 outline-none text-sm w-full h-full" 
                            required 
                        />                 
                    </div>
        
                    <div className="flex items-center mt-4 w-full bg-white border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                        <svg width="13" height="17" viewBox="0 0 13 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13 8.5c0-.938-.729-1.7-1.625-1.7h-.812V4.25C10.563 1.907 8.74 0 6.5 0S2.438 1.907 2.438 4.25V6.8h-.813C.729 6.8 0 7.562 0 8.5v6.8c0 .938.729 1.7 1.625 1.7h9.75c.896 0 1.625-.762 1.625-1.7zM4.063 4.25c0-1.406 1.093-2.55 2.437-2.55s2.438 1.144 2.438 2.55V6.8H4.061z" fill="#6B7280"/>
                        </svg>
                        <input 
                            type="password" 
                            placeholder="Password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="bg-transparent text-gray-900 placeholder-gray-500/80 outline-none text-sm w-full h-full" 
                            required 
                        />
                    </div>

                    <div className="flex items-center mt-4 w-full bg-white border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                        <svg width="13" height="17" viewBox="0 0 13 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13 8.5c0-.938-.729-1.7-1.625-1.7h-.812V4.25C10.563 1.907 8.74 0 6.5 0S2.438 1.907 2.438 4.25V6.8h-.813C.729 6.8 0 7.562 0 8.5v6.8c0 .938.729 1.7 1.625 1.7h9.75c.896 0 1.625-.762 1.625-1.7zM4.063 4.25c0-1.406 1.093-2.55 2.437-2.55s2.438 1.144 2.438 2.55V6.8H4.061z" fill="#6B7280"/>
                        </svg>
                        <input 
                            type="password" 
                            placeholder="Confirm Password" 
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="bg-transparent text-gray-900 placeholder-gray-500/80 outline-none text-sm w-full h-full" 
                            required 
                        />
                    </div>
        
                    <div className="w-full flex items-center gap-2 mt-6 text-gray-500/80">
                        <input className="h-4 w-4" type="checkbox" id="terms" required />
                        <label className="text-sm" htmlFor="terms">
                            I agree to the <a href="#" className="text-indigo-500 hover:underline">Terms and Conditions</a>
                        </label>
                    </div>
        
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="mt-6 w-full h-11 rounded-full text-white bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                    >
                        {loading ? "Creating account..." : "Create Account"}
                    </button>
                    <p className="text-gray-500/90 text-sm mt-4">
                        Already have an account? 
                        <button 
                            onClick={() => navigate("/login")}
                            className="text-indigo-500 hover:underline ml-1 font-medium"
                        >
                            Sign in
                        </button>
                    </p>
                </form>
            </div>
        </div>
    );
};
