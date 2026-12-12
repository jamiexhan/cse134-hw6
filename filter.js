const API_URL = 'https://api.oq-134b.site/validate-inputs';
const form = document.getElementById('filter-form');
const statusEl = document.getElementById('filter-status');
const retryBtn = document.getElementById('filter-retry');
const cards = document.querySelectorAll('project-card[data-topic]');
let lastTopic = '';

//show only cards that match
function showTopic(topic) {
  let count = 0;
  cards.forEach((card) => {
    const match = !topic || card.dataset.topic === topic;
    card.hidden = !match;
    if (match) count++;
  });
  if (!topic) {
    statusEl.textContent = 'Showing all case studies.';
  } else if (count === 0) {
    statusEl.textContent = 'No case studies match "' + topic + '".';
  } else {
    statusEl.textContent = 'Showing ' + count + ' case study(ies) for "' + topic + '".';
  }
}


async function loadTopic(topic, push) {
  lastTopic = topic;
  retryBtn.hidden = true;

  if (!topic) {                       
    showTopic('');
    if (push) history.pushState({}, '', location.pathname);
    return;
  }

  statusEl.textContent = 'Loading...';
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ inputs: { topic: topic } })
    });
    if (!response.ok) {
      throw new Error('Request failed with status ' + response.status);
    }
    const data = await response.json();
    showTopic(data.inputs.topic);     //use the value the endpoint returned
    if (push) history.pushState({}, '', '?topic=' + encodeURIComponent(data.inputs.topic));
  } catch (error) {
    statusEl.textContent = 'Could not filter right now. Check your connection and try again.';
    retryBtn.hidden = false;
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();             //stop the page from reloading
  loadTopic(new FormData(form).get('topic'), true);
});

retryBtn.addEventListener('click', () => loadTopic(lastTopic, true));

//back & forward buttons
window.addEventListener('popstate', () => {
  const topic = new URLSearchParams(location.search).get('topic') || '';
  form.elements.topic.value = topic;
  showTopic(topic);
});

const startTopic = new URLSearchParams(location.search).get('topic') || '';
form.elements.topic.value = startTopic;
form.hidden = false;
loadTopic(startTopic, false);