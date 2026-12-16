import { render } from 'preact';
import { App } from './app.jsx';
import { loadStore } from './lib/store.js';
import './styles.css';

loadStore();
render(<App />, document.getElementById('app'));
