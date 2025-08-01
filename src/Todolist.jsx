import React, { useRef, useState } from 'react'
import Comp from './Comp.jsx'

const [listOfTasks, setTask] = useState([
  {
    taskName: "Home",
    status: true
  },
  {
    taskName: "JavaScript",
    status: false
  },
]);

const inputRef = useRef();

function addTask() {
  const taskName = inputRef.current.value;
  setTask([...listOfTasks, {
    taskName,
    status: false
  }]);
  inputRef.current.value = '';
}
function checkValueChanger(index) {
  setTask(li =>
    li.map((task, ind) =>
      ind == index ? { ...task, status: !task.status } : task
    )
  );

}


return (
  <div className='bg-amber-200 h-screen w-full p-3'>
    <div className='bg-cyan-600 h-[10%] w-[70%] ml-52 border-1'>
      <p className='text-5xl ml-[40%] p-3'>TO-DO-LIST</p>
    </div>
    <div>
      <input ref={ele} className='h-[50px] w-[50%] bg-blue-50  ml-60 mt-5 border-2' />
      <button onClick={addTask} className='border-2 ml-6 px-5 py-2 text-3xl hover:bg-cyan-100'>+</button>
    </div>
    <div className='w-full ml-10 mt-3'>
      {listOfTasks.map((task, index) => (
        <Comp name={task.taskName} indexProp={index} signal={task.status} functionName={checkValueChanger} />
      ))}
    </div>



  </div>
)


export default Todolist
