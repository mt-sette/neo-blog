class Header extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
        <header class="container">
            <nav>
                <ul>
                    <li><strong>M</strong></li>
                </ul>
                <ul>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">CV</a></li>
                    <li><a href="./pages/about.html">About</a></li>
                    <li><a href="#">Blog</a></li>
                </ul>
            </nav>
        </header>
        `;
    }
}

customElements.define('x-header', Header);