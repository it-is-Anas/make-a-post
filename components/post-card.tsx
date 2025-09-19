import Image from "next/image";
import HeartIcon from '@/public/images/heart-icon.png';



export default function PostCard({title,content,img,date}:{
    title: string,
    date: string,
    content: string,
    img: string,
}){
    return (
        <div className="w-[100%] h-[10em] bg-[gray] py-[10px] px-[10px] rounded-[10px] my-[10px] flex  relative">
            <div className="w-[9em] h-[9em]  relative" >
                { img ?? <Image src={img} alt={title} fill />}
            </div>
            <div className="">
                <h1 className="font-[600] text-[1.5em]">{ title }</h1>
                <p className="font-[400] text-[.7em]">{ date }</p>
                <p className="font-[600] text-[1em]">{ content }</p>
            </div>
            <Image className="absolute right-0 top-0 w-[3em] p-[10px]" src={HeartIcon} alt='yammi' />
        </div>
    );
}