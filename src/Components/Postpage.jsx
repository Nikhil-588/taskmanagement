
import { useEffect, useState } from "react";
import { deletepost, getPost } from "../Api/Post";
import Form from "./Form";
import { CiEdit } from "react-icons/ci";
import Dialog from "./Dialog";
import { RiDeleteBin6Line } from "react-icons/ri";


export const Postpage = () => {

    const [data, setdata] = useState([]);
    const [update, setupdate] = useState({});
    const [showAddModal, setShowAddModal] = useState(false);
    //const [image,setImage]=useState("");

    // GET Posts
    const getPostdata = async () => {
        try {
            const res = await getPost();
            setdata(res.data);
        } catch (error) {
            console.log(error);
        }
    };



    useEffect(() => {
        getPostdata();
    }, []);

    // Edit Post
    const handleupdate = (post) => {
        setupdate(post);
    };

    // Delete Post
    const handledelete = async (id) => {
        try {
            await deletepost(id);

            setdata((prev) =>
                prev.filter(
                    (post) => String(post.id) !== String(id)
                )
            );
        } catch (error) {
            console.log("DELETE Error:", error);
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 p-6 md:p-10">

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">

                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">
                            Post Management
                        </h1>

                        <p className="text-slate-500 mt-2">
                            Manage, create and update your posts
                        </p>
                    </div>

                    {/* Add Button */}
                    <button
                        onClick={() => {
                            setupdate({});
                            setShowAddModal(true);
                        }}
                        className="cursor-pointer bg-gradient-to-r from-blue-300 bg-violet-800  px-6 py-3 rounded-xl hover:scale-102 shadow-lg hover:shadow-xl transition duration-300"
                    >
                        + Add Post
                    </button>

                </div>

                {/* Add / Edit Form Modal */}
                {showAddModal && (
                    <Dialog onClose={() => setShowAddModal(false)}>
                        <Form
                            data={data}
                            setdata={setdata}
                            update={update}
                            setupdate={setupdate}
                            showAddModal={showAddModal}
                            setShowAddModal={setShowAddModal}
                        />
                    </Dialog>
                )}

                {/* Posts Heading */}
                <div className="flex justify-between items-center mb-6">

                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                            All Posts
                        </h2>

                        <p className="text-sm text-slate-500 mt-1">
                            View and manage all your posts
                        </p>
                    </div>

                    <span className="text-sm font-semibold text-blue-600 bg-blue-100 px-4 py-2 rounded-full">
                        {data.length} Posts
                    </span>

                </div>

                {/* Posts Grid */}
                {data.length === 0 ? (

                    <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-slate-200">

                        <div className="text-5xl mb-4">
                            📝
                        </div>

                        <h3 className="text-xl font-semibold text-slate-700">
                            No Posts Available
                        </h3>

                        <p className="text-slate-400 mt-2">
                            Create your first post using the Add Post button.
                        </p>

                    </div>

                ) : (

                    <div className="grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3 gap-7">

                        {data.map((post) => (

                            <div className="bg-white p-3 w-full shadow-2xl hover:shadow-amber-100">
                                <div
                                    key={post.id}
                                    className="relative bg-gray-100 p-2 rounded-2xl shadow-lg overflow-hidden group hover:-translate-y-2 transition-all duration-300"
                                >
                                    {/* Gradient Header */}
                                    <div className="relative h-40 bg-gradient-to-r from-blue-600  to-green-500 mb-2 p-6 shadow-xl shadow-blue-100 rounded-2xl">

                                        <div className="flex  justify-between">


                                        </div>

                                    </div>
                                    <div className="border border-1 border-white bg-white rounded-2xl shadow-2xl shadow-gray-500">
                                        <div className="flex justify-between">
                                            {/* Profile Image */}
                                            {post.image && (
                                                <img
                                                    src={post.image}
                                                    alt={post.title}
                                                    className="absolute top-25 left-25 -translate-x-1/2   w-35 h-35 object-cover rounded-full border-4 border-white shadow-xl z-20"
                                                />
                                            )}

                                            {/* White Content */}


                                            {/* Edit Button Below Image */}
                                            <div className="flex justify-end w-full mt-2 mb-2 px-2">
                                                <button
                                                    onClick={() => {
                                                        handleupdate(post)
                                                        setShowAddModal(true);
                                                    }}
                                                    className="bg-blue-50 flex justify-center border border-slate-400 text-xs cursor-pointer mt-2 text-black hover:bg-blue-600 hover:text-white
                                                        sm:px-3 py-2 rounded-xl font-semibold transition duration-300 w-full sm:w-auto"
                                                >
                                                    <CiEdit size={18} className="mr-1" /> Edit profile
                                                </button>
                                            </div>
                                        </div>
                                        <div>

                                            <div className="flex justify-between">
                                                <div>
                                                    <h3 className="text-xl ml-5 font-bold mt-3 mb-3">
                                                        {post.title}
                                                    </h3>
                                                </div>
                                                <div className="flex justify-between gap-2 mt-1">
                                                    <button className="cursor-pointer bg-black px-3 text-white text-xs h-8 rounded-lg shadow-md shadow-gray-400 hover:shadow-lg hover:shadow-gray-500 transition-all duration-300">
                                                        + Follow
                                                    </button>
                                                    <button
                                                        onClick={() => handledelete(post.id)}
                                                        className="border border-slate-500 p-2 cursor-pointer w-8 h-8 mr-3 rounded-lg flex items-center justify-center"
                                                    >
                                                        <RiDeleteBin6Line size={17} className="hover:text-red-700" />
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Description */}
                                            <p className="text-slate-600 ml-5 text-sm leading-7 line-clamp-4 min-h-28">
                                                {post.body}
                                            </p>

                                            {/* Statistics */}
                                            <div className="flex justify-between text-center   mt-4">

                                                <div>
                                                    <p className="font-bold text-3xl ml-4">{post.Posts}</p>
                                                    <span className="text-sm ml-1 text-slate-500">Posts</span>
                                                </div>

                                                <div>
                                                    <p className="font-bold text-3xl">{post.follow}</p>
                                                    <span className="text-sm text-slate-500 ">Following</span>
                                                </div>

                                                <div>
                                                    <p className="font-bold text-3xl mr-4">{post.follower}</p>
                                                    <span className="text-sm text-slate-500 mr-3">Followers</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="border-t border-slate-200 my-5"></div>

                                        {/* Footer Buttons */}


                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>

                )}

            </div>

        </div >
    );
};

export default Postpage;