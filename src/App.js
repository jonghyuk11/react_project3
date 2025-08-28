import { useState } from 'react';
import './App.css';
import Box from './component/Box';

//이미지 준비하기
  const choice =  {
    scissors : {
      name : "Scissors",
      img : "/images/scissors.png"
    },
    rock : {
      name : "Rock",
      img : "/images/rock.png"
    },
    paper : {
      name : "Paper",
      img : "/images/paper.png"
    }
  }

function App() {

  const [select, setSelect] = useState('')
  const [computerSelect, setComputerSelect] = useState('')
  const [result, setResult] = useState('')
  
  const randomChoice = () => {
    let itemArray = Object.keys(choice);
    // console.log("내가 선택한 배열 : ", itemArray)
    // console.log("내가 선택한 배열의 길이값 : ", itemArray.length)
    let randomItem = Math.floor(Math.random() * itemArray.length);
    // console.log("랜덤한 값 : ", randomItem)

    let final = itemArray[randomItem] // 'scissors', 'rock', 'paper'
    return choice[final] //choice['scissors']
  }

  const judgement = (user, computer) => {
   console.log("user : ", user, "computer : ", computer)
    // user === computer 비김 tie
    // user === scissors computer === paper user가 win
    // user === scissors computer === rock user가 lost

    if(user.name === computer.name) return "tie"
    else if(user.name === "Scissors") return computer.name === "Paper" ? "win" : "lost"
    else if(user.name === "Rock") return computer.name === "Scissors" ? "win" : "lost"
    else if(user.name === "Paper") return computer.name === "Rock" ? "win" : "lost"
  }

  const play = (userChoice) => {
    let computerChoice = randomChoice();
    setSelect(choice[userChoice])
    setComputerSelect(computerChoice)
    setResult(judgement(choice[userChoice], computerChoice))
  }
  
  return (
    <div className="container">
        <div className='text-center mt-5'>
          <h1>가위 바위 보 게임</h1>
          <p className='text-success fs-3'>가위, 바위, 보 이미지를 클릭하면 게임이 시작됩니다.</p>
        </div>
      <div className='row gx-3'>
        <div className='col'>
          <Box item={select} title="User" result={result} />
        </div>
        <div className='col'>
          <Box item={computerSelect} title="Computer" result={result} />
        </div>
      </div>
      <div className='text-center my-3'>
        <img src='/images/scissors.png' alt='가위' width={30} onClick={() => play("scissors")}></img>
        <img src='/images/rock.png' alt='바위' width={30} className='mx-2' onClick={() => play("rock")}></img>
        <img src='/images/paper.png' alt='보' width={30} onClick={() => play("paper")}></img>
      </div>
      <div className='bg-secondary py-2 mx-auto text-center text-white'>
        이미지를 클릭하면 게임을 시작합니다.
      </div>
    </div>
  );
}

export default App;
