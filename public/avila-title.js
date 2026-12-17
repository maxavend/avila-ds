const title = 'Avila DS';
const keepBrandTitle = () => {
  if (document.title !== title) document.title = title;
};

new MutationObserver(keepBrandTitle).observe(document.head, {
  childList: true,
  characterData: true,
  subtree: true,
});
keepBrandTitle();
