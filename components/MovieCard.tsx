import { Rate } from "antd"
export default function MovieCard() {
  return (
    <div className="flex flex-row w-[451px] h-[279px] shadow-md overflow-hidden relative bg-[#FFFFFF]">
      <div className="absolute top-4 right-4 flex items-center justify-center  ">
        <img className="h-[30px] w-[30px]" src="/ellipse.png" />
        <span className="absolute inset-2 flex item-center justify-center text-[10px] font-bold">
          6.6
        </span>
      </div>
      <div className="w-[183px] flex-shrink-0">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/500px-Cat_November_2010-1a.jpg"
          alt="Movie poster"
        />
      </div>
      {/*right part */}
      <div className="flex flex-col px-[20px] gap-1.5">
        <div className="flex flex-col">
          <span className="font-normal text-xl leading-[28px] tracking-normal pb-[7px]">
            The way back
          </span>
          <span className="text-[#827E7E] pb-[4px]">March 5, 2020</span>
        </div>

        <div className="flex flex-row gap-2">
          <button className="text-[#000000A6] bg-[#FAFAFA] flex items-center border border-[#D9D9D9] w-auto h-[20px] px-2 rounded">
            Action
          </button>
          <button className="text-[#000000A6] bg-[#FAFAFA] flex items-center border  border-[#D9D9D9] w-auto h-[20px] px-2 rounded">
            Drama
          </button>
        </div>
        <div className="line-clamp-6 text-[#000000] font-normal text-[12px] pb-[5px]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex a illum,
          eveniet cum sint minima dolorum molestias illo architecto vero
          consectetur nemo sed eos autem quo expedita aperiam ipsa nihil.
        </div>
        <div>
          <Rate count={10} size="small" />
        </div>
      </div>
    </div>
  )
}
