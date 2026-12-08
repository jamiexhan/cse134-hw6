class LocalTime extends HTMLElement {
  static get observedAttributes() {
    return ['data-format'];
  }

  constructor() {
    super();
    this.data = null; 
  }

  connectedCallback() {
    this.innerHTML = `
      <div class="local-time-box">
        <p class="local-time-message" role="status"></p>
        <button type="button" class="local-time-retry" hidden>Try again</button>
      </div>`;
    this.messageEl = this.querySelector('.local-time-message');
    this.retryBtn = this.querySelector('.local-time-retry');
    this.retryBtn.addEventListener('click', () => this.loadTime());
    this.loadTime();
  }

  attributeChangedCallback() {
    this.render();
  }

  async loadTime() {
    this.retryBtn.hidden = true;
    this.messageEl.textContent = 'Loading my local time...';
    try {
      const response = await fetch(
        'https://timeapi.io/api/Time/current/zone?timeZone=America/Los_Angeles'
      );
      if (!response.ok) {
        throw new Error('Request failed with status ' + response.status);
      }
      const data = await response.json();
      if (typeof data.hour !== 'number' || typeof data.minute !== 'number') {
        throw new Error('Unexpected response');
      }
      this.data = data;
      this.render();
    } catch (error) {
      this.data = null;
      this.messageEl.textContent =
        'Could not load my local time. Check your connection and try again.';
      this.retryBtn.hidden = false;
    }
  }

  render() {
    if (!this.data || !this.messageEl) return; // nothing to show yet
    const { hour, minute, dayOfWeek } = this.data;
    const mm = String(minute).padStart(2, '0');
    let timeText;
    if (this.getAttribute('data-format') === '24') {
      timeText = String(hour).padStart(2, '0') + ':' + mm;
    } else {
      const suffix = hour >= 12 ? 'PM' : 'AM';
      timeText = (hour % 12 || 12) + ':' + mm + ' ' + suffix;
    }
    this.messageEl.textContent =
      'It is ' + timeText + ' on ' + dayOfWeek + ' in San Diego (Pacific Time).';
  }
}

customElements.define('local-time', LocalTime);