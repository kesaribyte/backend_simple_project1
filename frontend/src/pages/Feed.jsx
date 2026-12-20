
import React, { useState, useEffect } from 'react'
import axios from 'axios'

const Feed = () => {

    const [posts, setPosts] = useState([])

    useEffect(() => {
        axios.get('http://localhost:3000/posts')
            .then((res) => {
                setPosts(res.data.posts)
            })
            .catch((error) => {
                console.error('Error fetching posts:', error)
            })
    }, [])

    return (
        <section className="feed">

            {posts.length > 0 ? (
                posts.map((post) => (
                    <div key={post._id || post.id} className="post">
                        <img src={post.image} alt={post.caption} />
                        <p>{post.caption}</p>
                    </div>
                ))
            ) : (
                <p>No posts available.</p>
            )}

        </section>
    )
}

export default Feed
