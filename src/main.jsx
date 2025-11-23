import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Homepage from "./components/Homepage"
import{createBrowserRouter,RouterProvider} from "react-router-dom"
import Errorpage from './components/Errorpage.jsx'
import BrowseBooks from './components/BrowseBooks.jsx'
import ViewDetailSafe from './components/ViewDetailSafe.jsx'
import AddBooks from './components/Addbooks.jsx'
import { Provider } from 'react-redux'
import { store } from './store/store'

const router=createBrowserRouter([
  { 
    path:"/",
    element:<Homepage/>,
    errorElement:<Errorpage/>,
  },
  {
    path:"/browsebooks",
    element:<BrowseBooks/>,
    errorElement:<Errorpage/>,
  },
  {
    path:"/books/:category",
    element:<BrowseBooks/>,
    errorElement:<Errorpage/>,
  },
  {
    path:"/book/details/:id",
    element:<ViewDetailSafe/>,
    errorElement:<Errorpage/>,
  },
  {
    path:"/add",
    element:<AddBooks/>,
    errorElement:<Errorpage/>,
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router}/>
    </Provider>
  </StrictMode>,
)
