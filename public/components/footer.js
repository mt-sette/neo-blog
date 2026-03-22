class Footer extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
            <footer>
                <div class="container">
                    <div class="footer-section">
                        <p class="footer-text">© 2024 neo-blog. All rights reserved.</p>
                    </div>
                    <nav class="grid">
                        <a href="#about">About</a>
                        <a href="#contact">Contact</a>
                        <a href="#rss">RSS</a>
                    </nav>
                </div>
            </footer>
        `;
    }
}

customElements.define('x-footer', Footer);