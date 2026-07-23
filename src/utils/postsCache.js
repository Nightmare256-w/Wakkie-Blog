const CACHE_TTL_MS = 5 * 60 * 1000;

const keys = {
  all: "wakkie_cache_posts_all",
  user: (userId) => `wakkie_cache_posts_user_${userId}`,
};

function read(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;

    const { data, timestamp } = JSON.parse(raw);
    if (Date.now() - timestamp > CACHE_TTL_MS) {
      localStorage.removeItem(key);
      return null;
    }

    return data;
  } catch {
    localStorage.removeItem(key);
    return null;
  }
}

function write(key, data) {
  localStorage.setItem(
    key,
    JSON.stringify({ data, timestamp: Date.now() })
  );
}

export function getCachedAllPosts() {
  return read(keys.all);
}

export function getCachedUserPosts(userId) {
  return read(keys.user(userId));
}

export function setCachedAllPosts(posts) {
  write(keys.all, posts);
}

export function setCachedUserPosts(userId, posts) {
  write(keys.user(userId), posts);
}

export function addPostToCache(post) {
  const allPosts = getCachedAllPosts();
  if (allPosts) {
    setCachedAllPosts([post, ...allPosts]);
  }

  const userId = post.userId ?? 1;
  const userPosts = getCachedUserPosts(userId);
  if (userPosts) {
    setCachedUserPosts(userId, [post, ...userPosts]);
  }
}

export function updatePostInCache(post) {
  const allPosts = getCachedAllPosts();
  if (allPosts) {
    setCachedAllPosts(allPosts.map((p) => (p.id === post.id ? post : p)));
  }

  const userId = post.userId ?? 1;
  const userPosts = getCachedUserPosts(userId);
  if (userPosts) {
    setCachedUserPosts(
      userId,
      userPosts.map((p) => (p.id === post.id ? post : p))
    );
  }
}

export function removePostFromCache(id, userId = 1) {
  const allPosts = getCachedAllPosts();
  if (allPosts) {
    setCachedAllPosts(allPosts.filter((p) => p.id !== id));
  }

  const userPosts = getCachedUserPosts(userId);
  if (userPosts) {
    setCachedUserPosts(userId, userPosts.filter((p) => p.id !== id));
  }
}

export function invalidatePostsCache() {
  Object.keys(localStorage)
    .filter((key) => key.startsWith("wakkie_cache_posts_"))
    .forEach((key) => localStorage.removeItem(key));
}
