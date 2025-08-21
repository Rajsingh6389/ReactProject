import React from "react";
import content from "../appwrite/content";
import GetPosts from "../PostList/getPosts";
import CreatePost from "../PostList/CreatePost";
import { useSelector } from "react-redux";
import Loader from "./Loader";

function Hero(){
  const authStatus = useSelector((state) => state.auth.status);
   

    return(
       <>
       {GetPosts?<GetPosts/>:<Loader/>}
       </> 
    )
}

export default Hero