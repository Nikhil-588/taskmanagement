import axios from "axios";

const api=axios.create({
    baseURL:"http://localhost:3000"
});


//get method
export const getPost=()=>{
    return api.get("/posts");
}


//delete method
export  const deletepost=(id)=>{
    return api.delete(`/posts/${id}`);
}


//post method
export const postdata=(post)=>{
    console.log("post ",post)
    return api.post("/posts",post);
}


export const updatedata=(id,post)=>{
    return  api.put(`/posts/${id}`,post);
}
