import {useState} from 'react'
import PostBox from "../../Components/PostBox/PostBox";
import DropDown from '../../images/chevron-down.png'
import LiUo from '../../images/list-unordered.png'
import LiO from '../../images/list-ordered.png'
import Quotes from '../../images/quotes.png'
import Script from "../../images/script.png";
import Trash from '../../images/trash.png'
import Plus from '../../images/plus.png'
import Mic from '../../images/mic.png'
import Vc from '../../images/video-camera.png'
import SendB from '../../images/sendB.png'
import Smile from '../../images/emotion-smile.png'
import { SignINBox } from '../SignIn/SignIn';
import { SignUpBox } from '../SignUp/SignUp';
import { useUser } from '../UserContext/UserContext';

export default function InputBox() {
  const { user, setUser } = useUser(); 
  const [inputText, setInputText] = useState('');
  const [feed, setFeed] = useState<{ name: string; content: string }[]>([
    {
      name: "Theresa Webb",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    {
      name: "John Doe",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    {
      name: "John Doe",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    }
  ]);

  const [showModal, setShowModal] = useState(false);


  const handlePost = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!user) {
      setShowModal(true);
      return;
    }
    if (inputText.length === 0) return;
    e.preventDefault();

    setFeed((prevFeed) => [{ name: user.name, content: inputText }, ...prevFeed]);
    setInputText('');
  };


  const handleFocus = () => {
    if (!user) {
      setShowModal(true);
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement;
  
      if (target.tagName === "IMG") {
        alert("function not implemented");
      }
    };
  return (
    <div className="max-w-[600px] m-auto w-full sm:mt-24 mt-14">
      <div >
        <div className="bg-[rgba(0,0,0,0.03)] w-full rounded-[20px] p-2 my-6">
          <div className="bg-white rounded-[18px] border border-[rgba(0,0,0,0.13)] p-2">
            {/* toolbar */}
            <div className="flex justify-between [&_img]:cursor-pointer" onClick={handleClick}>
              <div className="bg-[rgba(0,0,0,0.03)] p-1 rounded-[10px] flex">
                <div className="bg-white sm:p-2 p-1 flex items-center justify-center gap-1 cursor-pointer" onClick={()=>alert("function not implemented")}>
                  <div className="sm:text-[12px] text-[8px] font-normal rounded-[7px]">Paragraph </div>
                  <img className="flex-shrink-0 ml-1" src={DropDown} width={10} height={5} alt="dropDown" />
                </div>
                <div className="flex sm:mx-3 mx-1 [&_div]:cursor-pointer" onClick={()=>alert("function not implemented")}>
                  <div className="bg-white sm:w-9 w-5 sm:p-2 p-0 flex items-center justify-center  rounded-[7px]">&#x1D401; </div>
                  <div className=" sm:w-9 w-5 sm:p-2 p-0 flex items-center justify-center text-[rgba(0,0,0,0.54)]">&#x1D43C;</div>
                  <div className="sm:w-9 w-5 sm:p-2 p-0 flex items-center justify-center underline text-[rgba(0,0,0,0.54)]">U</div>
                </div>

                <div className="sm:px-3 px-1 sm:py-3 py-1 flex border-l border-r border-[rgba(0,0,0,0.13)]">
                  <img className="sm:mx-3 mx-1" src={LiUo} width={12} height={12} alt="" />
                  <img className="sm:mx-3 mx-1" src={LiO} width={12} height={12} alt="" />
                </div>

                <div className=" sm:py-3 py-1 flex sm:mx-3 mx-1">
                  <img className="sm:mx-3 mx-1" src={Quotes} width={12} height={12} alt="" />
                  <img className="sm:mx-3 mx-1" src={Script} width={12} height={12} alt="" />
                </div>
              </div>
              <div className="bg-[rgba(255,0,0,0.15)] p-1 rounded-[10px]">
                <img className="sm:m-3 m-1" src={Trash} width={16} height={16} alt="" />
              </div>
            </div>

            {/* textarea */}
            <div className="flex py-2">
              <div className="py-3">
                <img src={Smile} width={18} height={18} alt="" />
              </div>
              <textarea
                className="w-full h-[120px] focus:outline-none focus:border-none border-none focus:ring-0 p-2 resize-none"
                placeholder="How are you feeling today?"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onFocus={handleFocus} 
              />
            </div>

            {/* actions */}
            <div className="flex justify-between border-t border-[rgba(0,0,0,0.13)] pt-2">
              <div className=" flex [&_img]:cursor-pointer" onClick={handleClick}>
                <div className="bg-[rgba(0,0,0,0.06)] rounded-[10px] flex justify-center items-center">
                  <img className="m-2" src={Plus} width={18} height={18} alt="" />
                </div>
                <div className="flex">
                  <img className="m-2" src={Mic} width={18} height={18} alt="" />
                  <img className="m-2" src={Vc} width={18} height={18} alt="" />
                </div>
              </div>
              <div
                onClick={handlePost}
                className={`flex justify-center items-center px-3 ${inputText.length === 0 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}`}
              >
                <img className="" src={SendB} width={24} height={24} alt="" />
              </div>
            </div>
          </div>
        </div>

        {/* feed */}
        {feed.map((item, index) => (
          <PostBox key={index} name={item.name} content={item.content} />
        ))}
      </div>

      {/* sign in modal */}
      {showModal && (
        <SignInModal
          onClose={() => setShowModal(false)}
          onLoginSuccess={(loggedInUser) => {
            setUser(loggedInUser); 
            setShowModal(false); 
          }}
        />
      )}
    </div>
  );
}

const SignInModal = ({
  onClose,
  onLoginSuccess,
}: {
  onClose: () => void;
  onLoginSuccess: (user: { email: string; name: string }) => void;
}) => {
  const [showSignUp, setShowSignUp] = useState(false);
  return (
    <div className=" w-full fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="relative w-full">
        {showSignUp ? (
          <SignUpBox isModal onSwitchToSignIn={() => setShowSignUp(false)} />
        ) : (
          <SignINBox isModal onSwitchToSignUp={() => setShowSignUp(true)} onSuccess={onLoginSuccess} />
        )}
        <button
          onClick={onClose}
          className="absolute -top-10 right-1/2 translate-x-1/2 bg-white w-9 aspect-square rounded-full shadow-md text-gray-600 hover:text-black"
        >
          ✕
        </button>
      </div>
    </div>
  );
};
