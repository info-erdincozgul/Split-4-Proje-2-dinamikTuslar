const images = document.querySelectorAll('img');
images.forEach((Element) => {
  Element.addEventListener('mouseenter', (event) => {
    event.target.classList.add('grayscale');
  });

  Element.addEventListener('mouseleave', (event) => {
    event.target.classList.remove('grayscale');
  });
});

window.addEventListener('keydown', (event) => {
  if (event.key === '1') {
    document.body.classList.add('theme1');
  } else if (event.key === '2') {
    document.body.classList.add('theme2');
  } else if (event.key === '3') {
    document.body.classList.add('theme3');
  } else if (event.key === 'Escape') {
    document.body.classList.remove('theme1', 'theme2', 'theme3');
  }
});

const inputText = document.querySelector('form input');
inputText.addEventListener('input', (event) => {
  event.target.value = event.target.value.toUpperCase();
  if (event.target.value.length > 5) {
    document.querySelector('form button').disabled = false;
  } else {
    document.querySelector('form button').disabled = true;
  }
});

const formContent = document.querySelector('form');
formContent.addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector(
    '#submitResult'
  ).textContent = `${inputText.value} başarı ile kaydedildi...`;
  inputText.value = '';
  document.querySelector('form button').disabled = true;
});
