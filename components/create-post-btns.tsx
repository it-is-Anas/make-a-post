'use client';
import { useFormStatus } from "react-dom";


export default function CreatePostBtns(){
    const status = useFormStatus();

    if(status.pending){
        return <p className="">Loading ...</p>
    }

    return (
            <>
                <button  className="px-[15px] py-[5px] m-[5px] rounded-[5px] font-[500] cursor-[pointer] bg-[#eee]">Reset</button>
                <button  className="bg-[tomato] text-[white] px-[15px] py-[5px] m-[5px] rounded-[5px] cursor-[pointer] font-[500]">Create</button>
            </>
    );
}