import { useRef } from 'react';
import { useController } from './useController.js';

const loadAdmin = () => import('./runtime/admin.js').then(module => module.mountAdmin);

function showFailure(container) {
  container.querySelector('#admin-gate-title').textContent = 'Dashboard unavailable';
  container.querySelector('#admin-gate-message').textContent = 'Check your connection and reload to try again.';
}

export function Admin() {
  const container = useRef(null);
  useController(container, loadAdmin, showFailure);
  return (
    <div className="page-controller" ref={container}>
      <main>
        <section className="admin-gate" id="admin-gate" aria-labelledby="admin-gate-title" aria-live="polite">
          <a className="wordmark" href="index.html">OMAR<span>.</span></a>

          <h1 id="admin-gate-title">Checking access…</h1>
          <p id="admin-gate-message">Please wait while we verify your account.</p>
          <a className="button button-dark" id="admin-login" href="signin.html?next=admin.html" hidden>Sign in to continue <span aria-hidden="true">→</span></a>
          <button className="button button-outline" id="admin-gate-signout" type="button" hidden>Sign out</button>
          <a className="button button-outline" href="index.html">Back to portfolio</a>
          <noscript><p>Enable JavaScript to open the dashboard.</p></noscript>
        </section>

        <div className="admin-shell" id="admin-shell" hidden>
          <aside className="admin-sidebar">
            <a className="wordmark" href="index.html">OMAR<span>.</span></a>
            <p className="admin-sidebar-label">Workspace</p>
            <nav className="admin-nav" aria-label="Admin navigation">
              <a className="admin-nav-link is-active" href="#dashboard" data-admin-tab="dashboard" aria-current="page">Overview</a>
              <a className="admin-nav-link" href="#posts" data-admin-tab="posts">All posts</a>
              <button className="admin-nav-link" type="button" data-admin-tab="messages">Contact inbox <span className="admin-unread-count" id="contact-unread-count" hidden></span></button>
              <button className="admin-nav-link" id="new-post-link" type="button">Write a post <span aria-hidden="true">＋</span></button>
            </nav>
            <a className="admin-public-link" href="blog.html">View public blog <span aria-hidden="true">↗</span></a>
            <button className="admin-signout" id="admin-signout" type="button">Sign out</button>
          </aside>

          <div className="admin-main">
            <header className="admin-topbar">
              <div><p className="admin-user" id="admin-user"></p></div>
            </header>
            <p className="admin-message" id="admin-message" role="status" aria-live="polite" hidden></p>

            <section className="admin-panel" id="dashboard-panel" aria-labelledby="dashboard-title">
              <div className="admin-heading">
                <div><h1 id="dashboard-title">Blog overview</h1></div>
                <button className="button button-dark" type="button" data-open-editor="">Write a post <span aria-hidden="true">＋</span></button>
              </div>
              <div className="admin-stats" role="group" aria-label="Post summary">
                <article className="admin-stat"><span>All posts</span><strong id="stat-total">—</strong></article>
                <article className="admin-stat"><span>Published</span><strong id="stat-published">—</strong></article>
                <article className="admin-stat"><span>Drafts</span><strong id="stat-drafts">—</strong></article>
                <article className="admin-stat"><span>Messages received</span><strong id="stat-messages">—</strong></article>
              </div>
              <div className="admin-list-heading"><div><h2>Your posts</h2></div><button className="text-button" type="button" data-admin-tab="posts">See all posts →</button></div>
              <div className="admin-post-list" id="recent-posts"></div>
            </section>

            <section className="admin-panel" id="posts-panel" aria-labelledby="posts-title" hidden>
              <div className="admin-heading"><div><h1 id="posts-title">All posts</h1><p>Draft, edit, publish, or remove your writing.</p></div><button className="button button-dark" type="button" data-open-editor="">Write a post <span aria-hidden="true">＋</span></button></div>
              <div className="admin-post-list" id="all-posts"></div>
            </section>

            <section className="admin-panel" id="messages-panel" aria-labelledby="messages-title" hidden>
              <div className="admin-heading"><div><h1 id="messages-title">Contact inbox</h1><p>Messages submitted through your portfolio contact form.</p></div></div>
              <div className="admin-message-list" id="contact-messages"></div>
            </section>

            <section className="admin-panel" id="editor-panel" aria-labelledby="editor-title" hidden>
              <div className="admin-heading"><div><h1 id="editor-title">New post</h1><p>Save a draft now, or publish it for everyone to read.</p></div></div>
              <form className="post-editor" id="post-form" noValidate>
                <input id="post-id" name="postId" type="hidden" />
                <div className="contact-field"><label htmlFor="post-title">Title</label><input id="post-title" name="title" type="text" maxLength={120} placeholder="Give your post a title" required /></div>
                <div className="contact-field"><label htmlFor="post-category">Category</label><input id="post-category" name="category" type="text" maxLength={50} placeholder="e.g. Frontend development" required /></div>
                <div className="contact-field"><label htmlFor="post-excerpt">Short description</label><textarea id="post-excerpt" name="excerpt" rows={3} maxLength={240} placeholder="A short preview for the blog listing" required></textarea></div>
                <div className="contact-field"><label htmlFor="post-content">Your post</label><textarea className="post-body-input" id="post-content" name="content" rows={16} maxLength={30000} placeholder="Start writing…" required></textarea></div>
                <div className="editor-actions">
                  <button className="button button-outline" type="button" id="cancel-editor">Cancel</button>
                  <button className="button button-outline" type="submit" name="post-action" value="draft">Save draft</button>
                  <button className="button button-dark" type="submit" name="post-action" value="publish">Publish post <span aria-hidden="true">→</span></button>
                </div>
              </form>
            </section>
          </div>
        </div>
      </main>
      <dialog className="admin-confirm-dialog" id="admin-confirm-dialog" aria-labelledby="admin-confirm-title" aria-describedby="admin-confirm-message">

        <h2 id="admin-confirm-title">Remove this item?</h2>
        <p id="admin-confirm-message"></p>
        <div className="admin-confirm-actions">
          <button className="button button-outline" id="admin-confirm-cancel" type="button" autoFocus>Cancel</button>
          <button className="button button-dark admin-confirm-delete" id="admin-confirm-delete" type="button">Yes, delete</button>
        </div>
      </dialog>
    </div>
  );
}
