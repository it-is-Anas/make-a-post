
export interface Post {
    id: number,
    title: string,
    image: string,
    content: string,
    date: string,
};

const posts:Post[] = [];

export const createPost = async (title: string,content: string,image: any) =>{
    const newPost:Post = {
        id: posts.length > 0 ?posts[posts.length-1].id + 1: 1,
        title,
        content,
        image,
        date: String(Date.now()),
    };
    posts.push(newPost);
    await new Promise((resolve)=>{setTimeout(resolve, 2000);});
    return null;
};


export const getPost = async () =>{
    await new Promise((resolve)=>{setTimeout(resolve, 2000);});
    return posts;
};


