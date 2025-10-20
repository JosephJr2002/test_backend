//appel de la fonction ResizeObserver qui est une API native de Javascript
const divA = document.querySelector('.A');

const resizeObserver = new ResizeObserver(() => {
  resized();
});

resizeObserver.observe(divA);

//implémentation
function resized() {
  const div = document.querySelector('.A');
  const img = document.getElementById('imgA');

  const width = div.offsetWidth;
  const height = div.offsetHeight;
  const ratio = width / height;

  // Choix de l'image selon le ratio
  if (ratio > 1) {
    img.src = 'paysage.png'; // format paysage
  } else {
    img.src = 'portrait.png'; // format portrait
  }
}