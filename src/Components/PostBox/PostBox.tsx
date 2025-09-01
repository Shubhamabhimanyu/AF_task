import React from 'react'
import Heart from '../../images/heart.png'
import send from '../../images/send.png'
import comment from '../../images/comment.png'
import P1 from '../../images/user-profile/P1.png'
export default function PostBox({ name, content }: { name: string; content: string }) {
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;

    if (target.tagName === "IMG") {
      alert("function not implemented");
    }
  };
  return (
    <div className="bg-[rgba(0,0,0,0.03)] w-full rounded-[20px] p-2 my-6">
      <div className="p-4 bg-white rounded-[18px] border border-[rgba(0,0,0,0.1)] shadow-[0px_4px_10px_rgba(0,0,0,0.1)]">
        <div className="flex">
          <img src={P1} width={36} height={36} alt="profile" />
          <div className="ml-3">
            <div className="text-[13px] font-semibold">{name}</div>
            <div className="text-[12px] font-normal text-[#0000005E]">5 min ago</div>
          </div>
        </div>
        <div className="flex mt-2">
          <div className="w-9 h-9 rounded-[50%] bg-[#F2F2F2] flex justify-center items-center flex-shrink-0">😊</div>
          <div className="sm:text-[14px] text-[12px] font-normal ml-3 ">{content}</div>
        </div>
      </div>
      <div onClick={handleClick} className="flex justify-between w-1/4 mx-2 mt-2 [&_img]:cursor-pointer">
        <img src={Heart} alt="like" width={18} height={18} />
        <img src={comment} alt="comment" width={18} height={18} />
        <img src={send} alt="share" width={18} height={18} />
      </div>

    </div>
  )
}
