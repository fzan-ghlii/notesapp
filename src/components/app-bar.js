class AppBar extends HTMLElement {
    connectedCallback() {
        this.render();
    }

    render() {
        this.innerHTML = `
            <header style="
                background-color: #FABC3F;
                color: white;
                padding: 1px;
                text-align: center;
                box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            ">
                <h1>Notes App</h1>
            </header>
        `;
    }
}

if (!customElements.get('app-bar')) {
    customElements.define('app-bar', AppBar);
  }