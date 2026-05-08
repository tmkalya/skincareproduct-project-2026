const React = require('react');

exports.BrowserRouter = ({ children }) => children;
exports.Routes = ({ children }) => children;
exports.Route = () => null;
exports.Link = ({ children }) => React.createElement('span', null, children);
