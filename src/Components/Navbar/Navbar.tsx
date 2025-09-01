import Log from '../../images/log-in.png'
import Mouse from '../../images/mouse.png'
import { Link, useLocation } from 'react-router-dom'
import { useUser } from '../UserContext/UserContext';

export default function Navbar() {
    const location = useLocation();
    const { user, setUser } = useUser();
    return (
        <div className="w-full flex justify-between sm:px-8 px-2 sm:py-4 py-2 fixed top-0 bg-white z-10">
            <div className="flex gap-1 justify-center items-center">
                <img src={Mouse} width={34} height={34} alt="" />
                <div className="text-[16px] font-bold text-[rgba(0,0,0,0.81)]">
                    <Link to='/'>foo-rum</Link>
                    </div>
            </div>

            {location.pathname === '/signin' || location.pathname === '/signup'
                ?
                (
                    <div className="flex items-center gap-1">
                        <Link to="/" className="text-[14px] font-medium">Back to home</Link>
                    </div>
                )
                : user ?
                    (
                        <div className="flex items-center gap-3">
                            <span className="text-[14px] font-medium">Hello, {user.name}</span>
                            <button
                                onClick={() => setUser(null)}
                                className="text-[14px] font-medium text-red-500 hover:underline"
                            >
                                Logout
                            </button>
                        </div>
                    )
                    :
                    (
                        <div className="flex items-center gap-1 cursor-pointer">
                            <Link to="/signin" className="text-[14px] font-medium">Login</Link>
                            <div>
                                <img src={Log} width={16} height={16} alt="" />
                            </div>
                        </div>
                    )
            }

        </div>
    )
}
