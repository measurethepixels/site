(() => {
  let viewer;
  let current;
  const destroy = () => {
    if (!current) return;
    if (document.fullscreenElement === current.querySelector('[data-zoom-panel]')) {
      document.exitFullscreen().catch(() => {});
    }
    viewer?.destroy();
    current.querySelector('[data-zoom-panel]').hidden = true;
    current.querySelector('[data-zoom-open]').hidden = false;
    viewer = null;
    current = null;
  };
  document.querySelectorAll('[data-zoom]').forEach(section => {
    const panel = section.querySelector('[data-zoom-panel]');
    const viewport = section.querySelector('[data-zoom-viewport]');
    const open = section.querySelector('[data-zoom-open]');
    open.hidden = false;
    open.addEventListener('click', () => {
      destroy();
      current = section;
      panel.hidden = false;
      open.hidden = true;
      viewer = OpenSeadragon({
        element: viewport,
        tileSources: section.dataset.zoom,
        showNavigator: true,
        showNavigationControl: false,
        maxZoomPixelRatio: 2,
        drawer: 'canvas'
      });
      viewport.focus();
    });
    section.querySelector('[data-zoom-reset]').addEventListener('click', () => viewer?.viewport.goHome());
    section.querySelector('[data-zoom-native]').addEventListener('click', () => {
      const item = viewer?.world.getItemAt(0);
      if (item) viewer.viewport.zoomTo(item.imageToViewportZoom(window.devicePixelRatio ** -1));
    });
    const fullscreen = section.querySelector('[data-zoom-full]');
    fullscreen.hidden = !document.fullscreenEnabled;
    fullscreen.addEventListener('click', () => {
      const operation = document.fullscreenElement === panel
        ? document.exitFullscreen() : panel.requestFullscreen();
      operation.catch(() => {});
    });
    section.querySelector('[data-zoom-close]').addEventListener('click', () => {
      destroy();
      open.focus();
    });
  });
  const timeline = document.querySelector('[data-campaign]');
  new MutationObserver(() => {
    if (current?.closest('.campaign-entry').hidden) destroy();
  }).observe(timeline, {subtree: true, attributes: true, attributeFilter: ['hidden']});
})();
