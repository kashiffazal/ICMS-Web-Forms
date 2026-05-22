import React from 'react';

const _404 = () => {
    return (
      <div className="error-wall load-error">
        <div className="error-container">
          <h1>oh no...</h1>
          <h3>We have had an error</h3>
          <h4>Error 404</h4>
          <p>The page you are looking is not available or might have been removed, <br/>had its name changed or is temporarily unavailable</p>
          <p>Please try <a href="/#/request">this link</a></p>
        </div>
      </div>
    );
}

export default _404;
