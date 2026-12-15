// Lógica de la interfaz. No tiene acceso a Node: usa solo lo expuesto en `window.api`.
const { node, chrome, electron } = window.api.versions;

document.getElementById('versions').textContent =
  `Electron ${electron} · Chrome ${chrome} · Node ${node}`;
