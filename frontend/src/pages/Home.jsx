
import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../services/api';

const BACKEND_URL = 'http://localhost:5000';

function Home() {
  const { user, token, logout } = useAuth();

  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedFile, setSelectedFile] = useState(null);
  const [caption, setCaption] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [uploadMessage, setUploadMessage] = useState('');
  const [fileInputKey, setFileInputKey] = useState(0);

  const [likes, setLikes] = useState({});
  const [likingPhoto, setLikingPhoto] = useState({});

  const [comments, setComments] = useState({});
  const [commentInputs, setCommentInputs] = useState({});
  const [commentLoading, setCommentLoading] = useState({});
  const [commentErrors, setCommentErrors] = useState({});

  const fetchComments = useCallback(async (photoId) => {
    try {
      const data = await apiRequest(`/comments/${photoId}`);

      setComments((previous) => ({
        ...previous,
        [photoId]: data.comments
      }));
    } catch (error) {
      setCommentErrors((previous) => ({
        ...previous,
        [photoId]: error.message
      }));
    }
  }, []);

  const fetchPhotos = useCallback(async () => {
    try {
      setError('');

      const data = await apiRequest('/photos');
      setPhotos(data.photos);

      const likeResults = await Promise.all(
        data.photos.map((photo) =>
          apiRequest(`/likes/${photo._id}`, {
            headers: {
              Authorization: `Bearer ${token}`
            }
          })
        )
      );

      const likesData = {};

      likeResults.forEach((result) => {
        likesData[result.photoId] = {
          likeCount: result.likeCount,
          liked: result.liked
        };
      });

      setLikes(likesData);

      await Promise.all(
        data.photos.map((photo) => fetchComments(photo._id))
      );
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, [token, fetchComments]);

  useEffect(() => {
    fetchPhotos();
  }, [fetchPhotos]);

  async function handleUpload(event) {
    event.preventDefault();

    setUploadError('');
    setUploadMessage('');

    if (!selectedFile) {
      setUploadError('Please select a photo.');
      return;
    }

    const formData = new FormData();
    formData.append('photo', selectedFile);
    formData.append('caption', caption);

    setUploading(true);

    try {
      await apiRequest('/photos/upload', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData
      });

      setCaption('');
      setSelectedFile(null);
      setFileInputKey((previousKey) => previousKey + 1);
      setUploadMessage('Photo uploaded successfully!');

      await fetchPhotos();
    } catch (error) {
      setUploadError(error.message);
    } finally {
      setUploading(false);
    }
  }

  async function handleLike(photoId) {
    if (likingPhoto[photoId]) {
      return;
    }

    setLikingPhoto((previous) => ({
      ...previous,
      [photoId]: true
    }));

    try {
      const currentLike = likes[photoId];
      const method = currentLike?.liked ? 'DELETE' : 'POST';

      const result = await apiRequest(`/likes/${photoId}`, {
        method,
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setLikes((previous) => ({
        ...previous,
        [photoId]: {
          likeCount: result.likeCount,
          liked: result.liked
        }
      }));
    } catch (error) {
      setError(error.message);
    } finally {
      setLikingPhoto((previous) => ({
        ...previous,
        [photoId]: false
      }));
    }
  }

  async function handleAddComment(event, photoId) {
    event.preventDefault();

    const text = commentInputs[photoId]?.trim();

    if (!text || commentLoading[photoId]) {
      return;
    }

    setCommentLoading((previous) => ({
      ...previous,
      [photoId]: true
    }));

    setCommentErrors((previous) => ({
      ...previous,
      [photoId]: ''
    }));

    try {
      await apiRequest(`/comments/${photoId}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ text })
      });

      setCommentInputs((previous) => ({
        ...previous,
        [photoId]: ''
      }));

      await fetchComments(photoId);
    } catch (error) {
      setCommentErrors((previous) => ({
        ...previous,
        [photoId]: error.message
      }));
    } finally {
      setCommentLoading((previous) => ({
        ...previous,
        [photoId]: false
      }));
    }
  }

  async function handleDeleteComment(commentId, photoId) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this comment?'
    );

    if (!confirmed) {
      return;
    }

    setCommentErrors((previous) => ({
      ...previous,
      [photoId]: ''
    }));

    try {
      await apiRequest(`/comments/${commentId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      await fetchComments(photoId);
    } catch (error) {
      setCommentErrors((previous) => ({
        ...previous,
        [photoId]: error.message
      }));
    }
  }

  return (
    <div>
      <header>
        <h1>Photo Sharing App</h1>
        <p>Welcome, {user?.name}!</p>
        <button onClick={logout}>Logout</button>
      </header>

      <main>
        <section>
          <h2>Upload a Photo</h2>

          <form onSubmit={handleUpload}>
            <div>
              <label htmlFor="photo">Choose photo:</label>
              <input
                key={fileInputKey}
                id="photo"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => {
                  setSelectedFile(event.target.files[0] || null);
                  setUploadError('');
                  setUploadMessage('');
                }}
                required
              />
            </div>

            <div>
              <label htmlFor="caption">Caption:</label>
              <input
                id="caption"
                type="text"
                value={caption}
                onChange={(event) => setCaption(event.target.value)}
                maxLength={300}
                placeholder="Write a caption..."
              />
            </div>

            {uploadError && <p>{uploadError}</p>}
            {uploadMessage && <p>{uploadMessage}</p>}

            <button type="submit" disabled={uploading}>
              {uploading ? 'Uploading...' : 'Upload Photo'}
            </button>
          </form>
        </section>

        <section>
          <h2>Latest Photos</h2>

          {loading && <p>Loading photos...</p>}
          {error && <p>{error}</p>}

          {!loading && !error && photos.length === 0 && (
            <p>No photos uploaded yet.</p>
          )}

          <div>
            {photos.map((photo) => {
              const photoLike = likes[photo._id];
              const photoComments = comments[photo._id] || [];

              return (
                <article key={photo._id}>
                  <img
                    src={`${BACKEND_URL}${photo.imageUrl}`}
                    alt={photo.caption || 'Shared photo'}
                    style={{
                      width: '100%',
                      maxWidth: '500px',
                      height: 'auto'
                    }}
                  />

                  <h3>{photo.user?.name || 'Unknown user'}</h3>
                  <p>{photo.caption}</p>

                  <small>
                    {new Date(photo.createdAt).toLocaleString()}
                  </small>

                  <div>
                    <button
                      onClick={() => handleLike(photo._id)}
                      disabled={!photoLike || likingPhoto[photo._id]}
                    >
                      {likingPhoto[photo._id]
                        ? 'Please wait...'
                        : photoLike?.liked
                          ? 'Unlike'
                          : 'Like'}
                    </button>

                    <span>
                      {photoLike?.likeCount ?? '...'} likes
                    </span>
                  </div>

                  <section>
                    <h4>Comments ({photoComments.length})</h4>

                    {commentErrors[photo._id] && (
                      <p>{commentErrors[photo._id]}</p>
                    )}

                    {photoComments.length === 0 && (
                      <p>No comments yet.</p>
                    )}

                    {photoComments.map((comment) => {
                      const commentUserId =
                        typeof comment.user === 'object'
                          ? comment.user?._id
                          : comment.user;

                      const isOwnComment =
                        String(commentUserId) === String(user?.id);

                      return (
                        <div key={comment._id}>
                          <strong>
                            {comment.user?.name || 'Unknown user'}
                          </strong>

                          <p>{comment.text}</p>

                          <small>
                            {new Date(comment.createdAt).toLocaleString()}
                          </small>

                          {isOwnComment && (
                            <button
                              onClick={() =>
                                handleDeleteComment(
                                  comment._id,
                                  photo._id
                                )
                              }
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      );
                    })}

                    <form
                      onSubmit={(event) =>
                        handleAddComment(event, photo._id)
                      }
                    >
                      <input
                        type="text"
                        value={commentInputs[photo._id] || ''}
                        onChange={(event) =>
                          setCommentInputs((previous) => ({
                            ...previous,
                            [photo._id]: event.target.value
                          }))
                        }
                        placeholder="Write a comment..."
                        maxLength={1000}
                        required
                      />

                      <button
                        type="submit"
                        disabled={commentLoading[photo._id]}
                      >
                        {commentLoading[photo._id]
                          ? 'Posting...'
                          : 'Add Comment'}
                      </button>
                    </form>
                  </section>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
