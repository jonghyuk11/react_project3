import React from 'react'

const Box = (props) => {
  console.log(props)
  let result;
  //타이틀이 컴퓨터일 때 tie가 아니고 null이 아니면 결과가 바껴야 함
  if(props.title === "Computer" && props.result !== "tie" && props.result !== "") {
    result = props.result === "win" ? "lost" : "win"
  } else {
    result = props.result
  }
  return (
    <div className={`box p-5 border border-secondary border-2 text-center position-relative ${result}`}>
        <h2>{props.title}</h2>
        <img src={props.item ? props.item.img : "/images/scissors.png"} alt='가위' width={150}></img>
        <div className={`text-white bg-secondary py-1 px-5 result ${result}div`}>{props.item ? props.item.name+"," : "게임결과"} {props.item &&result}</div>
    </div>
  )
}

export default Box