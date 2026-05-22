import React from 'react';
import ReactDOM from 'react-dom';

//import Redux methods
import { Provider } from 'react-redux';
import Store from './store';
//import 'bootstrap/dist/css/bootstrap.min.css';
import './css/index.less';
import './css/ant-modified.less';
import App from './components/App';
import registerServiceWorker from './registerServiceWorker';

//Set domain path into browser variable
if(process.env.NODE_ENV !== 'production'){
    window.domainPath = process.env.REACT_APP_DOMAIN_DEV;
}else{
    window.domainPath = process.env.REACT_APP_DOMAIN_PRO;
}//End if condition



ReactDOM.render(<Provider store={Store}><App /></Provider>, document.getElementById('root'));
registerServiceWorker();
