import { useState } from "react";
import './CommentsForm.css';


export default function CommentsForm() {
    const [formData, setFormData] = useState({
        username: "",
        remarks: "",
        rating: 5,
    });

    const [comments, setComments] = useState([]); // State to store comments

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setFormData((currData) => ({
            ...currData,
            [name]: name === "rating" ? parseInt(value) : value, // Parse rating as a number
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setComments((prevComments) => [...prevComments, formData]); // Add the new comment
        setFormData({
            username: "",
            remarks: "",
            rating: 5,
        }); 
    };

    return (
        <div>
            <h4>Give a comment!</h4>
            <form onSubmit={handleSubmit}>
                <label htmlFor="username">Username</label>
                <input
                    placeholder="Username"
                    type="text"
                    value={formData.username}
                    onChange={handleInputChange}
                    id="username"
                    name="username"
                />

                <br />
                <br />

                <label htmlFor="remarks">Remarks</label>
                <textarea
                    placeholder="Add a few remarks"
                    value={formData.remarks}
                    onChange={handleInputChange}
                    id="remarks"
                    name="remarks"
                />

                <br />
                <br />

                <label htmlFor="rating">Rating</label>
                <input
                    placeholder="Rating (1 to 5)"
                    type="number"
                    min={1}
                    max={5}
                    value={formData.rating}
                    onChange={handleInputChange}
                    id="rating"
                    name="rating"
                />
 
                <br />
                <br />

                <button type="submit">Add Comment</button>
            </form>

            <h4>Comments:</h4>
            {comments.length === 0 ? (
                <p>No comments yet!</p>
            ) : (
                <ul>
                    {comments.map((comment, index) => (
                        <li key={index}>
                            <strong>{comment.username}</strong> (Rating: {comment.rating}) <br />
                            {comment.remarks}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
