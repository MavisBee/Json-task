import { useState, useEffect } from 'react';

// Step 5: Building the Card Component (HTML Structure)
const PostCard = ({ post, user, comments }) => {
  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '24px',
      marginBottom: '24px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      border: '1px solid #e5e7eb'
    }}>

      {/* USER SECTION */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        paddingBottom: '16px',
        borderBottom: '1px solid #e5e7eb'
      }}>
        {/* Avatar Circle */}
        <div style={{
          width: '48px',
          height: '48px',
          backgroundColor: '#3b82f6',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold',
          fontSize: '18px'
        }}>
          {user?.name?.charAt(0) || 'U'}
        </div>

        {/* User Info */}
        <div style={{ marginLeft: '16px' }}>
          <h3 style={{ margin: 0, fontWeight: '600', color: '#111827' }}>{user?.name}</h3>
          <p style={{ margin: '4px 0', fontSize: '14px', color: '#6b7280' }}>
            @{user?.username}
          </p>
          <p style={{ margin: 0, fontSize: '12px', color: '#9ca3af' }}>
            {user?.email}
          </p>
        </div>
      </div>

      {/* POST CONTENT */}
      <div style={{ margin: '16px 0' }}>
        <h2 style={{
          fontSize: '20px',
          fontWeight: 'bold',
          marginBottom: '8px',
          textTransform: 'capitalize',
          color: '#111827'
        }}>
          {post.title}
        </h2>
        <p style={{ color: '#4b5563', lineHeight: '1.6' }}>
          {post.body}
        </p>
      </div>

      {/* COMMENTS SECTION */}
      <div style={{ marginTop: '24px' }}>
        <h4 style={{ fontWeight: '600', marginBottom: '12px', color: '#374151' }}>
          💬 Comments ({comments.length})
        </h4>

        {comments.map((comment) => (
          <div key={comment.id} style={{
            backgroundColor: '#f9fafb',
            borderRadius: '8px',
            padding: '16px',
            marginBottom: '12px',
            borderLeft: '4px solid #60a5fa'
          }}>
            <h5 style={{
              fontSize: '14px',
              fontWeight: '500',
              margin: '0 0 4px 0',
              color: '#111827'
            }}>
              {comment.name}
            </h5>
            <p style={{
              fontSize: '12px',
              color: '#6b7280',
              margin: '0 0 8px 0'
            }}>
              {comment.email}
            </p>
            <p style={{ fontSize: '14px', margin: 0, color: '#4b5563' }}>
              {comment.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

function App() {
  // State for the user's profile
  const [profile, setProfile] = useState({
    name: 'patience',
    username: 'patience',
    email: 'patience@gmail.com'
  });

  // State for the list of posts
  const [posts, setPosts] = useState([]);

  // State for the new post being written
  const [newPost, setNewPost] = useState({
    title: '',
    body: ''
  });

  // Handle adding a new post
  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!newPost.title || !newPost.body) return;

    const postToAdd = {
      id: Date.now(),
      title: newPost.title,
      body: newPost.body,
      user: { ...profile },
      comments: [] // Starting with no comments
    };

    setPosts([postToAdd, ...posts]);
    setNewPost({ title: '', body: '' }); // Reset form
  };

  return (
    <div className="container" style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ margin: '0', fontSize: '2rem', fontWeight: '800', color: '#111827' }}>Create a Post</h1>
        <p style={{ color: '#6b7280', marginTop: '8px' }}>Share what's on your mind</p>
      </header>

      {/* USER PROFILE SECTION */}
      <section style={{
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '12px',
        marginBottom: '30px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        border: '1px solid #e5e7eb'
      }}>
        <h3 style={{ marginTop: 0, marginBottom: '15px', fontSize: '16px', color: '#374151' }}>Your Profile Details</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <input
            type="text"
            placeholder="Name"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            style={inputStyle}
          />
          <input
            type="text"
            placeholder="Username"
            value={profile.username}
            onChange={(e) => setProfile({ ...profile, username: e.target.value })}
            style={inputStyle}
          />
          <input
            type="email"
            placeholder="Email"
            value={profile.email}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            style={{ ...inputStyle, gridColumn: 'span 2' }}
          />
        </div>
      </section>

      {/* CREATE POST FORM */}
      <form onSubmit={handlePostSubmit} style={{
        backgroundColor: 'white',
        padding: '24px',
        borderRadius: '12px',
        marginBottom: '40px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        border: '1px solid #3b82f6'
      }}>
        <input
          type="text"
          placeholder="Post Title..."
          value={newPost.title}
          onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
          style={{ ...inputStyle, fontSize: '18px', fontWeight: 'bold', border: 'none', padding: '0', marginBottom: '15px', color: '#111827' }}
          required
        />
        <textarea
          placeholder="What's on your mind?"
          value={newPost.body}
          onChange={(e) => setNewPost({ ...newPost, body: e.target.value })}
          style={{ ...inputStyle, border: 'none', padding: '0', minHeight: '100px', resize: 'none', color: '#4b5563' }}
          required
        />
        <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid #f3f4f6', paddingTop: '15px' }}>
          <button type="submit" style={{
            backgroundColor: '#3b82f6',
            color: 'white',
            padding: '10px 24px',
            borderRadius: '9999px',
            border: 'none',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}>
            Post
          </button>
        </div>
      </form>

      {/* FEED */}
      <main>
        {posts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#9ca3af' }}>
            <p>No posts yet. Be the first to share something!</p>
          </div>
        ) : (
          posts.map(post => (
            <PostCard
              key={post.id}
              post={post}
              user={post.user}
              comments={post.comments}
            />
          ))
        )}
      </main>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '10px',
  borderRadius: '6px',
  border: '1px solid #e5e7eb',
  outline: 'none',
  fontSize: '14px',
  boxSizing: 'border-box'
};

export default App;
