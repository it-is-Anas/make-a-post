import MainHeader from "@/components/main-header";
import PostCard from "@/components/post-card";
import { getPost, Post } from "@/db/posts";
import { Suspense } from "react";





function Loading(){
    return <h1>Loading ...</h1>;
}


async function Posts(){
  const posts = await getPost();
  console.log(posts);
  return posts.map(post => <PostCard key={post.id} title={post.title} content={post.content} date={post.date} img={post.image} />);
}


export default async function LandingPage(){

  

  return (
    <>
      <MainHeader />
      <main className="">
        <h1 className="text-[1.5em] font-[600] py-[10px]">Welcome to <span className="font-[700]">Post Here</span></h1>
        <p className="py-[10px] font-[500] text-[1.2em]">Here maybe missin</p>

        <p className="py-[10px] font-[500] text-[1.2em]">There is no post yet . maybe start share some ?</p>
        
        <Suspense fallback={<h1 className="">Loading ...</h1>} >
          <Posts />
        </Suspense>


      </main>
    </>
  );
}