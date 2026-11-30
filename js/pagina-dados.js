import { SOLUCOES } from './solucoes.js';

const div = document.getElementById('mapa');
if (!window.L) {
  div.innerHTML = '<p style="padding:1rem">Não foi possível carregar o mapa (sem conexão com a biblioteca Leaflet).</p>';
} else {
  const mapa = L.map(div).setView([-14, -52], 4);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '&copy; colaboradores do OpenStreetMap',
  }).addTo(mapa);
  const pontos = SOLUCOES.map((s) =>
    L.marker(s.coord)
      .addTo(mapa)
      .bindPopup(`<b>${s.icone} ${s.nome}</b><br>${s.titulo}<br><small>${s.regiao}</small><br><a href="solucoes.html#s${s.id}">Ver ficha</a>`)
  );
  mapa.fitBounds(L.featureGroup(pontos).getBounds().pad(0.1));
}
