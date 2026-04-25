import React from 'react';
import { NavLink } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>记账本</h1>
        </div>
      </header>
      
      <nav className="app-nav">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <span className="nav-text">首页</span>
        </NavLink>
        <NavLink to="/add" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <span className="nav-text">记账</span>
        </NavLink>
        <NavLink to="/list" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <span className="nav-text">账单</span>
        </NavLink>
        <NavLink to="/stats" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <span className="nav-text">统计</span>
        </NavLink>
      </nav>
      
      <main className="app-main">
        {children}
      </main>
    </div>
  );
};

export default Layout;