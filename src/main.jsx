import { render } from 'preact';
import { App } from './app.jsx';
import { loadStore } from './lib/store.js';
import '@fontsource-variable/plus-jakarta-sans/wght.css';
import './styles.css';

loadStore();
render(<App />, document.getElementById('app'));
