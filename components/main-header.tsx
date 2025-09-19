import Image from "next/image";
import appLogo from '@/public/images/app-logo.png';
import Link from "next/link";


export default function MainHeader(){
    return (
        <header className="w-[100%] h-[5em]  flex items-center justify-start">
            <Link href='/' >
                <Image className="w-[5em] h-[5em]" src={appLogo} alt='post-here-log' ></Image>
            </Link>
            <div className="ml-[auto]">
                <Link href='/feed' className="px-[10px] py-[5px] m-[5px] rounded-[5px] font-[500] cursor-[pointer] bg-[#eee]">Feed</Link>
                <Link href='/new-post' className="bg-[tomato] text-[white] px-[10px] py-[5px] m-[5px] rounded-[5px] cursor-[pointer]b font-[500]">New Post</Link>
            </div>
        </header>
    );
}