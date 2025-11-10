const API_BASE_URL = 'http://localhost:5000/api/posts';

// DOM Elements
const newPostBtn = document.getElementById('newPostBtn');
const postModal = document.getElementById('postModal');
const postForm = document.getElementById('postForm');
const cancelBtn = document.getElementById('cancelBtn');
const closeBtn = document.querySelector('.close');
const postsList = document.getElementById('postsList');
const loading = document.getElementById('loading');
const emptyState = document.getElementById('emptyState');
const modalTitle = document.getElementById('modalTitle');

// Event Listeners
newPostBtn.addEventListener('click', () => openModal());
closeBtn.addEventListener('click', () => closeModal());
cancelBtn.addEventListener('click', () => closeModal());
postForm.addEventListener('submit', handleFormSubmit);

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === postModal) {
        closeModal();
    }
});

// Load posts on page load
document.addEventListener('DOMContentLoaded', () => {
    loadPosts();
});

// Functions
function openModal(post = null) {
    postModal.style.display = 'block';
    postForm.reset();
    document.getElementById('postId').value = '';
    
    if (post) {
        // Edit mode
        modalTitle.textContent = 'Edit Post';
        document.getElementById('postId').value = post._id;
        document.getElementById('title').value = post.title;
        document.getElementById('author').value = post.author || '';
        document.getElementById('content').value = post.content;
    } else {
        // Create mode
        modalTitle.textContent = 'Create New Post';
    }
}

function closeModal() {
    postModal.style.display = 'none';
    postForm.reset();
    document.getElementById('postId').value = '';
}

async function loadPosts() {
    try {
        loading.style.display = 'block';
        postsList.innerHTML = '';
        emptyState.style.display = 'none';

        const response = await fetch(API_BASE_URL);
        
        if (!response.ok) {
            throw new Error('Failed to fetch posts');
        }

        const posts = await response.json();
        
        loading.style.display = 'none';

        if (posts.length === 0) {
            emptyState.style.display = 'block';
            return;
        }

        posts.forEach(post => {
            const postCard = createPostCard(post);
            postsList.appendChild(postCard);
        });
    } catch (error) {
        loading.style.display = 'none';
        console.error('Error loading posts:', error);
        postsList.innerHTML = `
            <div class="empty-state">
                <p>Error loading posts. Make sure the backend server is running.</p>
                <p style="font-size: 0.9rem; margin-top: 10px;">${error.message}</p>
            </div>
        `;
    }
}

function createPostCard(post) {
    const card = document.createElement('div');
    card.className = 'post-card';
    
    const date = new Date(post.createdAt);
    const formattedDate = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    card.innerHTML = `
        <h3>${escapeHtml(post.title)}</h3>
        <div class="author">By ${escapeHtml(post.author || 'Anonymous')}</div>
        <div class="content">${escapeHtml(post.content)}</div>
        <div class="date">${formattedDate}</div>
        <div class="actions">
            <button class="btn btn-edit" onclick="editPost('${post._id}')">Edit</button>
            <button class="btn btn-delete" onclick="deletePost('${post._id}')">Delete</button>
        </div>
    `;

    return card;
}

async function handleFormSubmit(e) {
    e.preventDefault();

    const postId = document.getElementById('postId').value;
    const title = document.getElementById('title').value.trim();
    const author = document.getElementById('author').value.trim();
    const content = document.getElementById('content').value.trim();

    if (!title || !content) {
        alert('Title and content are required!');
        return;
    }

    const postData = {
        title,
        content,
        author: author || undefined
    };

    try {
        let response;
        
        if (postId) {
            // Update existing post
            response = await fetch(`${API_BASE_URL}/${postId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(postData)
            });
        } else {
            // Create new post
            response = await fetch(API_BASE_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(postData)
            });
        }

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to save post');
        }

        closeModal();
        loadPosts();
    } catch (error) {
        console.error('Error saving post:', error);
        alert(`Error: ${error.message}`);
    }
}

async function editPost(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`);
        
        if (!response.ok) {
            throw new Error('Failed to fetch post');
        }

        const post = await response.json();
        openModal(post);
    } catch (error) {
        console.error('Error fetching post:', error);
        alert(`Error: ${error.message}`);
    }
}

async function deletePost(id) {
    if (!confirm('Are you sure you want to delete this post?')) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Failed to delete post');
        }

        loadPosts();
    } catch (error) {
        console.error('Error deleting post:', error);
        alert(`Error: ${error.message}`);
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

