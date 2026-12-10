export const header = `
  <header class="doc-header">
    <div class="doc-header-inner">
      <div class="doc-header-bar">
        <a href="/" class="doc-brand" aria-label="funxdata 首页">
          <img src="/assets/logo.png" alt="funxdata" />
          <span class="doc-brand-badge">GUI</span>
        </a>
        <div class="doc-header-right">
          <nav class="nav doc-nav">
            <a class="nav-li" href="/guide" data-nav="guide">guide</a>
            <a class="nav-li" href="/ele" data-nav="ele">ele</a>
            <a class="nav-li" href="/comps" data-nav="comps">comps</a>
            <a class="nav-li" href="/themes" data-nav="themes">themes</a>
            <a class="nav-li" href="/icons" data-nav="icons">icons</a>
          </nav>
          <div class="doc-actions">
            <a href="https://github.com/funxdata/stylesheet" target="_blank" class="doc-icon-link" aria-label="GitHub">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.463 2 11.97c0 4.404 2.865 8.14 6.839 9.458.5.092.682-.216.682-.48 0-.236-.008-.864-.013-1.695-2.782.602-3.369-1.337-3.369-1.337-.454-1.151-1.11-1.458-1.11-1.458-.908-.618.069-.606.069-.606 1.003.07 1.531 1.027 1.531 1.027.892 1.524 2.341 1.084 2.91.828.092-.643.35-1.083.636-1.332-2.22-.251-4.555-1.107-4.555-4.927 0-1.088.39-1.979 1.029-2.675-.103-.252-.446-1.266.098-2.638 0 0 .84-.268 2.75 1.022A9.607 9.607 0 0 1 12 6.82c.85.004 1.705.114 2.504.336 1.909-1.29 2.747-1.022 2.747-1.022.546 1.372.202 2.386.1 2.638.64.696 1.028 1.587 1.028 2.675 0 3.83-2.339 4.673-4.566 4.92.359.307.678.915.678 1.846 0 1.332-.012 2.407-.012 2.734 0 .267.18.577.688.48 3.97-1.32 6.833-5.054 6.833-9.458C22 6.463 17.522 2 12 2Z"></path></svg>
            </a>
            <label class="doc-switch" aria-label="切换主题">
              <input type="checkbox" id="themeToggle" />
              <div class="doc-switch-track"></div>
              <div class="doc-switch-thumb"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  </header>
`;
