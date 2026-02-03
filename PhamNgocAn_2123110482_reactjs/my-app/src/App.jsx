import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import LayoutSite from './Layouts/site/index';
import RouterSite from './routes/RouterSite';
import LayoutAdmin from './Layouts/admin';
import RouterAdmin from './routes/RowterAdmin';
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<LayoutSite />}>{
          RouterSite.map((route,index)=>{
            const Page= route.component;
            return <Route key={index} path={route.path}element={<Page/>}/>
          })
        }
        </Route>
        <Route element={<LayoutAdmin/>}>{
          RouterAdmin.map((route,index)=>{
            const Page=route.component;
            return <Route key={index}path={route.path}element={<Page/>}/>
            
          })
        }
        </Route>
      </Routes>   
    </BrowserRouter>
  );
};

export default App;
