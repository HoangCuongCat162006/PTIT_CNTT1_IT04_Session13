
import './App.css'
import Exercise02 from './Component/Exercise02'
import Exercise03 from './Component/Exercise03'
import Exercises01 from './Component/Exercises01'
import { LanguageAndMode } from './Component/LanguageAndMode'
import ListPost from './Component/ListPost'
import Parent_Comp from './Component/Parent_Comp'
import ParentComponent from './Component/ParentComponent'

function App() {

  return (
    <>
    <Exercises01></Exercises01>
    <Exercise02></Exercise02>
    <Exercise03></Exercise03> 

    <Parent_Comp></Parent_Comp>

    <ParentComponent></ParentComponent>

    <ListPost></ListPost>

    <LanguageAndMode></LanguageAndMode>

    </>
  )
}

export default App
