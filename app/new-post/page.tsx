import CreatePostBtns from "@/components/create-post-btns";
import MainHeader from "@/components/main-header";
import { createPost } from "@/db/posts";
import { redirect } from "next/navigation";


export default function CreatePost(){


    const formAction = async (formData: FormData)=>{
        'use server';
        const title = formData.get('title') as string;        
        const image = formData.get('image');        
        const content = formData.get('content') as string;        

        await createPost(title ,content,'');
        redirect('/');
    };


    return (
        <>
            <MainHeader />
            <main className="">
                <h1 className="text-[1.5em] font-[600] py-[10px]">Create New Post </h1>
                <form action={formAction} className="">
                    <div className="flex flex-col">
                        <label htmlFor="title-inp" className="font-[600] text-[1.2em]">Title</label>
                        <input type="text" className="bg-[#eee] p-[10px] rounded-[5px] my-[10px]" id='title-inp' placeholder="New Post" name='title' />
                    </div>
                    <div className="flex flex-col">
                        <label htmlFor="file-inp" className="font-[600] text-[1.2em]">Image</label>
                        <input type="file" className="bg-[#eee] p-[10px] rounded-[5px] my-[10px]" id='file-inp' name='image' />
                    </div>
                    <div className="flex flex-col">
                        <label htmlFor="content-inp" className="font-[600] text-[1.2em]">Content</label>
                        <textarea className="bg-[#eee] p-[10px] rounded-[5px] my-[10px] h-[7em]" placeholder="This post is about ...!" id='content-inp' name='content' ></textarea>
                    </div>
                        <div className="flex justify-end items-center">
                            <CreatePostBtns />
                        </div>

                </form>
            </main>
        </>
    );
}