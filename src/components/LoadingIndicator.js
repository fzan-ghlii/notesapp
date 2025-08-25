class LoadingIndicator extends HTMLElement {
    constructor() {
      super();
  
      // Attach shadow DOM to the element
      const shadow = this.attachShadow({ mode: 'open' });
  
      // Create a div element for loading indicator
      const wrapper = document.createElement('div');
      wrapper.classList.add('loading-indicator');
      wrapper.innerHTML = `<p>Sedang Memuat</p>`;
  
      // Append the wrapper to the shadow DOM
      shadow.appendChild(wrapper);
    }
  }
  
  // Cek apakah 'loading-indicator' sudah terdaftar
  if (!customElements.get('loading-indicator')) {
    customElements.define('loading-indicator', LoadingIndicator);
  }