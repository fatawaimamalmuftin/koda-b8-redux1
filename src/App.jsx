import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HimpunSurvei from './pages/HimpunSurvei';
import FormSurvei from './pages/FormSurvei';
import { Provider, useDispatch, useSelector } from 'react-redux'
import store from './redux/store';
import { add, redus } from './redux/reducer/counter.js'

const router = createBrowserRouter([
  {
    path: "/",
    element: <FormSurvei />
  },
  {
    path: "/himpunSurvei",
    element: <HimpunSurvei />
  },
])

export function Num() {
  const num = useSelector(state => state.counter.num)
  const dispatch = useDispatch()
  return (
    <div className='flex justify-center items-center w-screen h-screen font-bold font-sans text-5xl'>
      <button
        className='border-2 bg-black text-white '
        onClick={() => dispatch(add())}
      >+</button>
      {num}
      <button
        className='border-2 bg-black text-white '
        onClick={() => dispatch(redus())}
      >-</button>
    </div>
  )
}

export default function App() {
  return (
    <Provider store={store}>
      < RouterProvider router={router} />
    </Provider>

  )
}


