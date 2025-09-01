import { useState } from "react";
import Log from '../../images/log-in.png'
import { useNavigate } from 'react-router-dom';
import { useUser } from "../UserContext/UserContext";
export default function SignUp() {
    return (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full">
            <SignUpBox />
        </div>
    )
}

interface SignInProps {
    isModal?: boolean;
    onSwitchToSignIn?: () => void;
}

export function SignUpBox({ isModal = false, onSwitchToSignIn }: SignInProps) {
  const navigate = useNavigate();
  const { addUser } = useUser();

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");

  const handleSignUp = () => {
    if (!email || !name || !password) return alert("Fill all fields");
    if (password !== repeatPassword) return alert("Passwords do not match");

    addUser({ email, password, name }); 
    if (isModal && onSwitchToSignIn) {
    //   onSwitchToSignIn();
    navigate("/");
    } else {
      navigate("/"); 
    }
  };

  return (
    <div className="sm:w-[30%] w-[95%] m-auto bg-[#EBEBEB] rounded-[30px] p-2">
      <div className="bg-white rounded-[20px] flex-col justify-center items-center pt-5 pb-3 px-2">
        <div className='bg-[#F8F8F8] w-fit m-auto rounded-[50%] p-2 flex justify-center items-center'>
          <img src={Log} width={20} height={20} alt='' />
        </div>
        <div className="sm:text-[20px] text-[16px] font-bold text-center">Create an account to continue</div>
        <div className="text-[rgba(0,0,0,0.48)] sm:text-[14px] text-[12px] text-center">Create an account to access all the features on this app</div>
        <div className='sm:w-[90%] w-[95%] m-auto my-10'>
          <div className='sm:text-[14px] text-[12px] font-semibold'>Name</div>
          <input className='w-full mb-4 bg-[#F4F4F4] rounded-[10px] sm:h-[46px] h-[36px] p-1 pl-2'
            type='text' placeholder='Enter your name'
            value={name} onChange={(e) => setName(e.target.value)} />

          <div className='sm:text-[14px] text-[12px] font-semibold'>Email</div>
          <input className='w-full mb-4 bg-[#F4F4F4] rounded-[10px]sm:h-[46px] h-[36px] p-1 pl-2'
            type='email' placeholder='Enter your email'
            value={email} onChange={(e) => setEmail(e.target.value)} />

          <div className='sm:text-[14px] text-[12px] font-semibold'>Password</div>
          <input className='w-full mb-4 bg-[#F4F4F4] rounded-[10px] sm:h-[46px] h-[36px] p-1 pl-2'
            type='password' placeholder='Enter your password'
            value={password} onChange={(e) => setPassword(e.target.value)} />

          <div className='sm:text-[14px] text-[12px] font-semibold'>Repeat password</div>
          <input className='w-full mb-4 bg-[#F4F4F4] rounded-[10px] sm:h-[46px] h-[36px] p-1 pl-2'
            type='password' placeholder='Repeat your password'
            value={repeatPassword} onChange={(e) => setRepeatPassword(e.target.value)} />

          <button
            onClick={handleSignUp}
            className="bg-[#5057EA] w-full flex justify-center items-center sm:py-3 py-2 text-white text-[14px] font-semibold rounded-[10px]">
            Sign Up
          </button>
        </div>
      </div>
      <div className='flex justify-center'>
        <div className='text-[14px] text-[rgba(0,0,0,0.60)] py-1'>Already have an account?</div>
        <button
          onClick={() => {
            if (isModal && onSwitchToSignIn) onSwitchToSignIn();
            else navigate("/signin");
          }}
          className="text-[14px] text-[#5057EA] font-semibold hover:underline pl-2"
        >
          Sign In
        </button>
      </div>
    </div>
  );
}
