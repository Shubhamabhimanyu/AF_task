import Log from '../../images/log-in.png'
import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useUser } from '../UserContext/UserContext';
export default function SignIn() {
    return (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full">
            <SignINBox />
        </div>
    )
}

export interface SignInProps {
    isModal?: boolean;
    onSwitchToSignUp?: () => void;
    onSuccess?: (user: { email: string; name: string }) => void;
}
export function SignINBox({ isModal = false, onSwitchToSignUp, onSuccess }: SignInProps) {
    const navigate = useNavigate();
    const location = useLocation();
    const {users, setUser } = useUser();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSignIn = () => {
        const foundUser = users.find(
            (u) => u.email === email && u.password === password
        );

        if (foundUser) {
            onSuccess?.({ email: foundUser.email, name: foundUser.name });
           setUser(foundUser);
            if (location.pathname === '/signin') {
                navigate("/")
            }

        } else {
            alert("Invalid credentials. Try again.");
        }
    };


    const handleSignUpClick = () => {
        if (isModal && onSwitchToSignUp) {
            onSwitchToSignUp();
        } else {
            navigate("/signup");
        }
    };
    return (
        <div className="sm:w-1/4 w-[95%] m-auto bg-[#EBEBEB] rounded-[30px] p-2">
            <div className="bg-white rounded-[20px] flex-col justify-center items-center py-5 px-2">
                <div className='bg-[#F8F8F8] w-fit m-auto rounded-[50%] p-2 flex justify-center items-center'>
                    <img src={Log} width={20} height={20} alt='' />
                </div>
                <div className="sm:text-[20px] text-[16px] font-bold text-center">Sign in to continue</div>
                <div className="text-[rgba(0,0,0,0.48)] sm:text-[14px] text-center">Sign in to access all the features on this app</div>
                <div className='sm:w-[90%] w-[95%] m-auto my-10'>
                    <div className='sm:text-[14px] text-[12px] font-semibold'>Email or username</div>
                    <input className='w-full mb-4 bg-[#F4F4F4] rounded-[10px] h-[46px] p-1 pl-2' type='email' placeholder='Enter your email or username'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <div className='sm:text-[14px] text-[12px] font-semibold'>Password</div>
                    <input className='w-full mb-4 bg-[#F4F4F4] rounded-[10px] h-[46px] p-1 pl-2' type='password' placeholder='Enter your password'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <div onClick={handleSignIn} className="bg-[#5057EA] w-full flex justify-center items-center py-3 text-white text-[14px] font-semibold rounded-[10px] cursor-pointer">Sign In</div>
                </div>
            </div>
            <div className='flex justify-center'>
                <div className='text-[14px] text-[rgba(0,0,0,0.60)] py-1'>Do not have and account?</div>
                <button
                    onClick={handleSignUpClick}
                    className="text-[14px] text-[#5057EA] font-semibold hover:underline pl-2"
                >
                    Sign Up
                </button>
            </div>
        </div>
    )
}