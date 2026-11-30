import { useEffect, useState } from "react";
import { postdata, updatedata } from "../Api/Post";
import { RiDeleteBin6Line } from "react-icons/ri";

function Form({
    data,
    setdata,
    update,
    setupdate,
    showAddModal,
    setShowAddModal,
}) {
    const [adddata, setadddata] = useState({
        title: "",
        body: "",
        Posts: "",
        follow: "",
        image: "",
        follower: "",
    });
    //const [image, setImage] = useState("");
    const [offset, setOffset] = useState(0);

    const isempty = !update || Object.keys(update).length === 0;

    const handleMouseMove = (e) => {
        const movement = e.movementY;

        setOffset((prev) =>
            Math.max(-30, Math.min(30, prev + movement * 0.3))
        );
    };

    useEffect(() => {
        setadddata({
            title: update?.title || "",
            body: update?.body || "",
            Posts: update?.Posts || "",
            follow: update?.follow || "",
            image: update?.image || "",
            follower: update?.follower || "",
        });
    }, [update]);

    // Close popup
    const closeModal = () => {
        setShowAddModal(false);
        setupdate({});
        setadddata({
            title: "",
            body: "",
            Posts: "",
            follow: "",
            follower: "",
            image: "",
        });
    };

    // POST - Add Post

    const addpostData = async () => {
        try {
            const newId = data.length > 0
                ? data.length + 1
                : 1;
            console.log("data", data)
            console.log("id", newId);
            const newPost = {
                ...adddata,
                id: newId,
                Posts: Number(adddata.Posts),
                follow: Number(adddata.follow),
                follower: Number(adddata.follower),
            };

            console.log("Sending:", newPost);
            console.log("newpost", newPost);
            const res = await postdata(newPost);

            console.log("Successfully added:", res.data);

            setdata((prev) => [...prev, res.data]);

            closeModal();

        } catch (error) {
            console.log("POST Error:", error.response?.data || error.message);
        }
    };

    const handleWheel = (e) => {
        setOffset((prev) =>
            Math.max(-100, Math.min(100, prev - e.deltaY * 0.88))
        );
    };
    // PUT - Update Post
    const updatepostdata = async () => {
        try {
            const res = await updatedata(update.id, adddata);

            setdata((prev) =>
                prev.map((post) =>
                    String(post.id) === String(update.id)
                        ? res.data
                        : post
                )
            );

            closeModal();
        } catch (error) {
            console.log("PUT Error:", error);
        }
    };

    // Handle Form Submit
    const handleform = (e) => {
        e.preventDefault();

        console.log("Form submitted");

        if (
            !adddata.title.trim() ||
            !adddata.body.trim() ||
            !String(adddata.Posts).trim() ||
            !String(adddata.follow).trim() ||
            !String(adddata.follower).trim()
        ) {
            alert("Please fill in all fields");
            return;
        }

        if (isempty) {
            console.log("Adding new post...");
            addpostData();
        } else {
            console.log("Updating post...");
            updatepostdata();
        }
    };

    // Handle Input
    const handleinput = (e) => {
        const { name, value } = e.target;

        setadddata((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Show popup only when Add or Edit is clicked
    if (isempty && !showAddModal) {
        return null;
    }

    return (
        <div
          
    
        onWheel={handleWheel}
        className="bg-white w-full max-w-md max-h-[90vh] overflow-y-auto p-6 rounded-2xl shadow-2xl transition-transform duration-300 ease-out"
>
                {/* Popup Header */}
                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-2xl font-bold text-slate-800">
                        {isempty ? "Add New Post" : "Edit Post"}
                    </h2>

                    <button
                        type="button"
                        onClick={closeModal}
                        className="text-gray-500 cursor-pointer hover:text-red-500 text-2xl"
                    >
                        &times;
                    </button>

                </div>

                {/* Form */}
                <form onSubmit={handleform}>

                    <label className="block font-medium mb-2">
                        Title
                    </label>

                    <input
                        type="text"
                        name="title"
                        placeholder="Enter title"
                        className="w-full border border-gray-300 rounded-lg p-3 mb-4 outline-none focus:ring-2 focus:ring-blue-500"
                        value={adddata.title}
                        onChange={handleinput}
                    />

                    <label className="block font-medium mb-2">
                        Description
                    </label>
                    <textarea
                        name="body"
                        rows="4"
                        placeholder="Enter description"
                        className="w-full border border-gray-300 rounded-lg p-3 mb-5 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        value={adddata.body}
                        onChange={handleinput}
                    />
                    <label htmlFor="text" className="font-bold">Select image</label><br />
                    <input
                        type="file"
                        accept="image/*"
                        className="border border-2 bg-amber-50 rounded-lg"
                        onChange={(e) => {
                            const file = e.target.files[0];

                            if (file) {
                                const reader = new FileReader();

                                reader.onloadend = () => {
                                    setadddata((prev) => ({
                                        ...prev,
                                        image: reader.result,
                                    }));
                                };

                                reader.readAsDataURL(file);
                            }
                        }}
                    />
                    {adddata.image && (
                        <div className="relative w-20 h-20 mt-4 mb-4">
                        <img
                            src={adddata.image}
                            alt="Preview"
                            className="w-24 h-24 object-cover rounded-lg mt-3 mb-4"
                        />
                                <button
            type="button"
            onClick={() =>
                setadddata((prev) => ({
                    ...prev,
                    image: "",
                }))
            }
            className="absolute -top-2 -right-2 cursor-pointer text-black w-6 h-6 rounded-full flex items-center justify-center shadow-md text-sm font-bold"
        >
            x
        </button>
</div>
                    )}
                    <br />
                    <label htmlFor="text" className="font-bold mb-8">Posts</label>
                    <input type="number"
                        name="Posts" required
                        className="w-full border border-gray-300 rounded-lg p-3 mb-5 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        placeholder="No of Posts"
                        value={adddata.Posts}
                        onChange={handleinput}
                    />
                    <label htmlFor="text" className="font-bold">Following</label>
                    <input type="number"
                        required
                        name="follow"
                        placeholder="following"
                        className="w-full border border-gray-300 rounded-lg p-3 mb-5 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        value={adddata.follow}
                        onChange={handleinput}
                    />
                    <label htmlFor="text" className="font-bold">Followers</label>
                    <input type="number"
                        required
                        name="follower"
                        placeholder="followers"
                        className="w-full border border-gray-300 rounded-lg p-3 mb-5 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        value={adddata.follower}
                        onChange={handleinput}
                    />

                    {/* Buttons */}
                    <div className="flex justify-end gap-3">

                        <button
                            type="button"
                            onClick={closeModal}
                            className="border border-gray-300 px-5 py-2 rounded-lg hover:bg-gray-100"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
                        >
                            {isempty ? "Add" : "Update"}
                        </button>

                    </div>

                </form>

            </div>

        
    );
}

export default Form;
