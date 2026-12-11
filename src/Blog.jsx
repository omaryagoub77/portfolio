import { useEffect, useState } from 'react';
import { SiteHeader, Wordmark } from './SiteHeader.jsx';

function usePosts(home = false) {
  const [state, setState] = useState({ kind: 'loading', selected: false });
  useEffect(() => {
    let active = true;
    const postId = home ? null : new URLSearchParams(window.location.search).get('post');
    const selected = Boolean(postId);
    const update = next => { if (active) setState({ ...next, selected }); };

    async function load() {
      if (selected) update({ kind: 'loading' });
      let api;
      try {
        api = await import('./runtime/blog-posts.js');
      } catch (error) {
        console.error('Could not load the blog service.', error);
        update({ kind: 'unavailable' });
        return;
      }
      try {
        if (selected) {
          const post = await api.getPublishedPost(postId);
          if (post) update({ kind: 'detail', post });
          else update({ kind: 'missing' });
        } else {
          const posts = await api.getPublishedPosts();
          update({ kind: 'list', posts: home ? posts.slice(0, 3) : posts });
        }
      } catch (error) {
        console.error('Could not load blog posts.', error);
        update({ kind: 'error' });
      }
    }

    void load();
    return () => { active = false; };
  }, [home]);
  return state;
}

function PostDate({ date, short = false }) {
  const value = date?.toDate?.();
  const formatter = new Intl.DateTimeFormat('en', { year: 'numeric', month: short ? 'short' : 'long', ...(short ? {} : { day: 'numeric' }) });
  return <time className={short ? undefined : 'blog-article-date'} dateTime={value?.toISOString() ?? ''}>{value ? formatter.format(value) : ''}</time>;
}

function PostCard({ post, heading: Heading }) {
  return (
    <a className="article-card" href={`blog.html?post=${encodeURIComponent(post.id)}`}>
      <div className="article-meta"><span>{post.category}</span><PostDate date={post.publishedAt} short /></div>
      <Heading>{post.title}</Heading>
      <p>{post.excerpt}</p>
      <span className="article-link">Read article <span aria-hidden="true">→</span></span>
    </a>
  );
}

function PostContent({ state, home = false }) {
  switch (state.kind) {
    case 'detail': {
      const { post } = state;
      return (
        <article className="blog-article">
          <h1>{post.title}</h1>
          <p className="blog-article-category">{post.category}</p>
          <PostDate date={post.publishedAt} />
          <div className="blog-article-body">{post.content}</div>
        </article>
      );
    }
    case 'list':
      return state.posts.length ? state.posts.map(post => <PostCard key={post.id} post={post} heading={home ? 'h3' : 'h2'} />) : <p className="blog-message">No posts published yet. Check back soon.</p>;
    case 'unavailable':
      return <p className="blog-message">Writing is temporarily unavailable. Check your connection and reload to try again.</p>;
    case 'error':
      return home ? <p className="blog-message">We couldn’t load the latest posts right now. Visit the blog to try again.</p> : <p className="blog-message">The blog couldn’t load. Check your connection and try again.<br /><a className="text-link" href={window.location.href}>Try again</a></p>;
    case 'missing':
      return <p className="blog-message">That post could not be found.</p>;
    default:
      return <p className="blog-message">Loading posts…</p>;
  }
}

export function HomePosts() {
  const state = usePosts(true);
  return (
    <div className="article-grid" id="home-blog-posts" data-reveal="right" aria-live="polite">
      <PostContent state={state} home />
      <noscript><p>Enable JavaScript to load the latest posts.</p></noscript>
    </div>
  );
}

export function Blog() {
  const state = usePosts();
  const detail = state.kind === 'detail';
  useEffect(() => {
    if (!detail) return;
    const initialTitle = document.title;
    document.title = `${state.post.title} — Omar Yagoub`;
    return () => { document.title = initialTitle; };
  }, [detail, state.post]);

  return (
    <>
      <SiteHeader blog />
      <main className="blog-page" id="main-content" tabIndex={-1}>
        <section className="blog-intro section-wrap" hidden={detail}>
          <h1 id="blog-heading">The blog<span>.</span></h1>
          <p className="blog-description">Notes on frontend development, thoughtful design, and the things I’m learning along the way.</p>
        </section>
        <div className="section-wrap blog-content">
          <a className="blog-back" id="blog-back" href="blog.html" hidden={!state.selected}>← All posts</a>
          <div className={`article-grid blog-grid${detail ? ' blog-detail' : ''}`} id="blog-posts" aria-live="polite"><PostContent state={state} /></div>
          <noscript><p>Enable JavaScript to load posts.</p></noscript>
        </div>
      </main>
      <footer className="blog-footer section-wrap">
        <Wordmark />
        <p className="copyright">© 2026 Omar Yagoub — Kigali, Rwanda</p>
      </footer>
    </>
  );
}
