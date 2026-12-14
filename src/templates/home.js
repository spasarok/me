const { layout, escapeHtml, kbd } = require('./layout');

function renderHome({ site, nav, data }) {
  const root = '';
  const { avatar, avatarLink, intro, tags, links } = data.home;
  const avatarImg = avatar ? `<img class="avatar" src="${escapeHtml(root + avatar)}" alt="${escapeHtml(site.title)}">` : '';
  const avatarHtml = avatarImg && avatarLink
    ? `<a href="${escapeHtml(avatarLink)}" target="_blank" rel="noopener noreferrer">${avatarImg}</a>`
    : avatarImg;
  const linkItems = (links || [])
    .map(({ text, icon, link }) => `<li class="link-item"><a href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer">${icon ? `<img class="icon" src="${escapeHtml(root + icon)}" alt="">` : ''}<span>${escapeHtml(text)}</span></a></li>`)
    .join('\n                        ');
  const content = `<main class="page">
    <div class="container">
        <h1>${escapeHtml(site.title)}</h1>
        <div class="container">
            <div class="row home-intro">
                <div class="col-sm-6">
                    <section>
                        <p>
                            ${kbd(tags)}
                        </p>
                    </section>
                </div>
                <div class="col-sm-6 avatar-wrapper">
                    ${avatarHtml}
                </div>
            </div>
            ${linkItems ? `<div class="row">
                <div class="col-sm-12">
                    <section class="home-links">
                        <ul class="list-unstyled">
                        ${linkItems}
                        </ul>
                    </section>
                </div>
            </div>` : ''}
        </div>
    </div>
</main>`;

  return layout({
    site,
    nav,
    title: site.title,
    socials: data.socials,
    bodyClass: 'home',
    root,
    content,
  });
}

module.exports = { renderHome };
