import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import Mui from './components/MuiLearning';
import BoxE from './components/Layout Styling/Box';
import ContainerE from './components/Layout Styling/Container';
import GridE from './components/Layout Styling/Grid';
import Form from './components/Form';
import Navigation from './components/Navigation';
import Theme from './components/Theme';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Mui/>
    <BoxE/>
    <ContainerE/>
    <GridE/>
    <Form/>
    <Navigation/>
    <Theme/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
