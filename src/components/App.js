import React, { Component } from 'react';
import {HashRouter, Route,  Switch} from 'react-router-dom';

//Importing Components
import ComplaintForm from './complaint-form/';
import ComplaintWebForm from './complaint-form/web-form';
import ComplaintTracker from './complaint-tracker/';
import ComplaintWebTracker from './complaint-tracker/web-track';

import _404 from './404';

class App extends Component{
  render(){
    return (
      <HashRouter>
        <div>
          <Switch>
            <Route exact path={`${process.env.PUBLIC_URL}/`} component={ComplaintForm}></Route>
            <Route exact path={`${process.env.PUBLIC_URL}/request`} component={ComplaintForm}></Route>
            <Route exact path={`${process.env.PUBLIC_URL}/request-web-form`} component={ComplaintWebForm}></Route>
            <Route exact path={`${process.env.PUBLIC_URL}/request-tracker`} component={ComplaintTracker}></Route>
            <Route exact path={`${process.env.PUBLIC_URL}/request-web-tracker`} component={ComplaintWebTracker}></Route>
            <Route path={`${process.env.PUBLIC_URL}/*`} component={_404}></Route>
          </Switch>
        </div>
      </HashRouter>
    )//end Return
  }//end render
}//End class
export default App;