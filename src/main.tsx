import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {DevicePreviewWrapper} from './components/DevicePreviewWrapper.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <DevicePreviewWrapper>
    <App />
  </DevicePreviewWrapper>,
);
